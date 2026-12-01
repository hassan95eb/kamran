import { notFound } from 'next/navigation'
import { RouteView } from '../../../../components/RouteView'
import { pageMetadata, personJsonLd, staticPaths, validPath } from '../../../../seo'

type Props = { params: Promise<{ path?: string[] }> }
export const generateStaticParams = () => staticPaths.map(path => ({ path }))
export async function generateMetadata({ params }: Props) { const path = (await params).path ?? []; if (!validPath(path)) notFound(); return pageMetadata('fa', path) }
export default async function Page({ params }: Props) {
  const path = (await params).path ?? []
  if (!validPath(path)) notFound()
  return <>{!path.length && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd('fa')).replace(/</g, '\\u003c') }} />}<RouteView path={path}/></>
}
