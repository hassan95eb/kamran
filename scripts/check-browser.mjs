import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const profile = await mkdtemp(join(tmpdir(), 'kamran-browser-'))
const base = 'http://127.0.0.1:4176'
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '4176'], { stdio: 'ignore' })
const browser = spawn(process.env.KAMRAN_CHROME_PATH ?? 'chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=9336', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
let socket
try {
  let page
  for (let i = 0; i < 50; i++) {
    try { page = (await (await fetch('http://127.0.0.1:9336/json/list')).json()).find(x => x.type === 'page'); if (page && (await fetch(base)).ok) break } catch {}
    await wait(200)
  }
  assert(page, 'Chromium did not start')
  socket = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }) })
  let id = 0
  const pending = new Map(), exceptions = []
  socket.addEventListener('message', event => {
    const m = JSON.parse(event.data)
    if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails.text + ': ' + (m.params.exceptionDetails.exception?.description ?? ''))
    if (m.id && pending.has(m.id)) { const [resolve, reject] = pending.get(m.id); pending.delete(m.id); m.error ? reject(Error(m.error.message)) : resolve(m.result) }
  })
  function send(method, params = {}) { return new Promise((resolve, reject) => { const key = ++id; pending.set(key, [resolve, reject]); socket.send(JSON.stringify({ id: key, method, params })) }) }
  await send('Page.enable'); await send('Runtime.enable')
  for (const [width, height] of [[1440, 1000], [768, 1024], [390, 844]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false, screenWidth: width, screenHeight: height })
    for (const locale of ['', '/fa']) for (const path of ['', '/works', '/works/latent-for-her', '/credits', '/about', '/contact']) {
      const url = base + (locale + path || '/')
      await send('Page.navigate', { url }); await wait(350)
      const result = await send('Runtime.evaluate', { expression: `Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,200))]).then(()=>({heading:document.querySelector('h1')?.textContent, width:document.documentElement.scrollWidth, viewport:innerWidth, dir:document.documentElement.dir, broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)}))`, awaitPromise: true, returnByValue: true })
      const state = result.result.value
      assert(state?.heading, url + ' missing heading')
      assert.equal(state.dir, locale ? 'rtl' : 'ltr', url + ' dir')
      if (state.width > state.viewport + 1) {
        const debug = await send('Runtime.evaluate', { expression: `Array.from(document.querySelectorAll('body, body *')).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'',left:Math.round(e.getBoundingClientRect().left),right:Math.round(e.getBoundingClientRect().right),client:e.clientWidth,scroll:e.scrollWidth,overflow:getComputedStyle(e).overflowX})).filter(e=>e.left < -1 || e.right > innerWidth+1 || e.scroll > e.client+5).slice(0,35)`, returnByValue: true })
        console.log(debug.result.value)
      }
      assert(state.width <= state.viewport + 1, `${url} overflow ${state.width}/${state.viewport} at ${width}`)
      assert.equal(state.broken.length, 0, url + ' broken images ' + state.broken.join(','))
      if (process.env.KAMRAN_SCREENSHOT_DIR && width === 390 && path === '/about') { const shot = await send('Page.captureScreenshot', { format: 'png' }); await writeFile(join(process.env.KAMRAN_SCREENSHOT_DIR, `about-${locale ? 'fa' : 'en'}.png`), Buffer.from(shot.data, 'base64')) }
      console.log('PASS', width, locale + path || '/')
    }
  }
  assert.equal(exceptions.length, 0, exceptions.join('\n'))
  console.log('PASS: 36 responsive page checks, no browser exceptions')
} finally {
  socket?.close(); browser.kill(); server.kill(); await wait(250); await rm(profile, { recursive: true, force: true })
}
