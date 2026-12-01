import type { MetadataRoute } from 'next'
import { canIndex, siteOrigin } from '../seo'
export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin()
  return origin && canIndex() ? { rules: { userAgent: '*', allow: '/' }, sitemap: origin + '/sitemap.xml' } : { rules: { userAgent: '*', disallow: '/' } }
}
