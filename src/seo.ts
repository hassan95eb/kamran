import type { Metadata } from 'next'
import { getProject, projects } from './data/projects'

export type Locale = 'en' | 'fa'
export const staticPaths = [[], ['works'], ['about'], ['credits'], ['contact'], ...projects.map(p => ['works', p.slug])]
export const pathFor = (lang: Locale, path: string[]) => (lang === 'fa' ? '/fa' : '') + (path.length ? '/' + path.join('/') : '') || '/'
export const validPath = (path: string[]) => staticPaths.some(p => p.join('/') === path.join('/'))

export function siteOrigin(): string | undefined {
  const raw = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined)
  if (!raw) return undefined
  try { const url = new URL(raw); return ['https:', 'http:'].includes(url.protocol) ? url.origin : undefined } catch { return undefined }
}
export const canIndex = () => Boolean(siteOrigin()) && process.env.VERCEL_ENV !== 'preview'
const labels = {
  en: { name: 'Kamran Hosseinzadeh', home: 'Filmmaker, director, writer, producer and actor', works: 'Selected works', about: 'About', credits: 'Filmography and credits', contact: 'Contact', description: 'Explore the work and professional credits of Iranian filmmaker Kamran Hosseinzadeh across cinema, theatre and television.' },
  fa: { name: 'کامران حسین‌زاده', home: 'فیلم‌ساز، کارگردان، نویسنده، تهیه‌کننده و بازیگر', works: 'آثار منتخب', about: 'درباره', credits: 'فیلم‌شناسی و سوابق', contact: 'تماس', description: 'آثار و سوابق حرفه‌ای کامران حسین‌زاده، فیلم‌ساز ایرانی در سینما، تئاتر و تلویزیون.' },
}
export function pageMetadata(lang: Locale, path: string[]): Metadata {
  const copy = labels[lang]
  const project = path.length === 2 ? getProject(path[1]) : undefined
  const section = path[0] as 'works' | 'about' | 'credits' | 'contact' | undefined
  const heading = project ? (lang === 'fa' ? project.titleFa : project.title) : section ? copy[section] : copy.home
  const title = section ? heading + ' | ' + copy.name : copy.name + ' | ' + heading
  const description = project ? (lang === 'fa' ? project.fa.logline : project.logline) : section ? heading + ' — ' + copy.description : copy.description
  const origin = siteOrigin()
  const url = origin ? origin + pathFor(lang, path) : undefined
  return {
    title, description,
    ...(origin ? { metadataBase: new URL(origin), alternates: { canonical: url, languages: { en: origin + pathFor('en', path), fa: origin + pathFor('fa', path), 'x-default': origin + pathFor('en', path) } } } : {}),
    robots: { index: canIndex(), follow: canIndex() },
    openGraph: { title, description, url, type: 'website', siteName: copy.name, locale: lang === 'fa' ? 'fa_IR' : 'en_US', alternateLocale: [lang === 'fa' ? 'en_US' : 'fa_IR'] },
    twitter: { card: 'summary', title, description },
  }
}

export function personJsonLd(lang: Locale) {
  const origin = siteOrigin()
  return { '@context': 'https://schema.org', '@type': 'Person', name: labels[lang].name, alternateName: labels[lang === 'en' ? 'fa' : 'en'].name, jobTitle: labels[lang].home, ...(origin ? { url: origin + pathFor(lang, []) } : {}), sameAs: ['https://www.instagram.com/kamran.hosseinzade/', 'https://www.tiwall.com/kamran.hosseinzade', 'https://www.imdb.com/name/nm15654704/', 'https://about.me/kamran.hosseinzadeh'] }
}
