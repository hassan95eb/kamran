import type { MetadataRoute } from 'next'
import { pathFor, siteOrigin, staticPaths } from '../seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin()
  if (!origin) return []
  return staticPaths.flatMap(path => (['en', 'fa'] as const).map(lang => ({ url: origin + pathFor(lang, path), alternates: { languages: { en: origin + pathFor('en', path), fa: origin + pathFor('fa', path) } } })))
}
