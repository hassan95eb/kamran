import { notFound } from 'next/navigation'
import { RouteView } from '../../../components/RouteView'
import { pageMetadata, personJsonLd, staticPaths, validPath } from '../../../seo'

type Props = { params: Promise<{ path?: string[] }> }
export const generateStaticParams = () => staticPaths.map(path => ({ path }))
export async function generateMetadata({ params }: Props) { const path = (await params).path ?? []; if (!validPath(path)) notFound(); return pageMetadata('en', path) }
export default async function Page({ params }: Props) {
  const path = (await params).path ?? []
  if (!validPath(path)) notFound()
  return <>{!path.length && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd('en')).replace(/</g, '\\u003c') }} />}<RouteView path={path}/></>
}
