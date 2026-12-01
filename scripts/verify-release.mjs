import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'

const origin = process.env.SITE_URL
assert(origin, 'Set SITE_URL to the same origin used at build time')
const host = 'http://127.0.0.1:4175'
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '4175'], { stdio: 'inherit' })
const paths = ['/', '/works', '/about', '/credits', '/contact', ...['good-bad-love', 'cat-on-a-hot-tin-roof', 'latent-for-her', 'mah-cheragh', '24-frames', 'hussein-who-said-no', 'like-someone-in-love'].map(slug => `/works/${slug}`)]
const faPath = p => '/fa' + (p === '/' ? '' : p)

try {
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(host)).ok) break } catch {}
    if (i === 49) throw Error('Production server failed to start')
    await new Promise(resolve => setTimeout(resolve, 200))
  }
  const titles = new Set()
  for (const p of paths) for (const fa of [false, true]) {
    const path = fa ? faPath(p) : p
    const res = await fetch(host + path)
    const html = await res.text()
    assert.equal(res.status, 200, path)
    assert(html.includes(`<html lang="${fa ? 'fa' : 'en'}" dir="${fa ? 'rtl' : 'ltr'}">`), path + ' locale')
    assert(html.includes(`rel="canonical" href="${origin}${path}"`) || (path === '/' && html.includes(`rel="canonical" href="${origin}"`)), path + ' canonical')
    assert(html.toLowerCase().includes(`hreflang="${fa ? 'en' : 'fa'}"`), path + ' language alternate')
    assert(html.includes('<h1'), path + ' server-rendered heading')
    const title = html.match(/<title>(.*?)<\/title>/)?.[1]
    assert(title && !titles.has(title), path + ' unique title')
    titles.add(title)
    assert(!html.includes('The Long Take') && !html.includes('Quiet Inventory'), path + ' no mock data')
    console.log('PASS', path)
  }
  for (const p of ['/works/the-long-take', '/fa/works/invalid']) assert.equal((await fetch(host + p)).status, 404, p)
  const sitemap = await (await fetch(host + '/sitemap.xml')).text()
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, paths.length * 2)
  assert((await (await fetch(host + '/robots.txt')).text()).includes('Sitemap: ' + origin + '/sitemap.xml'))
  const home = await (await fetch(host)).text()
  assert(home.includes('application/ld+json') && home.includes('schema.org'))
  console.log('PASS: 24 localized routes, 404s, sitemap, robots, Person JSON-LD')
} finally {
  server.kill()
}
