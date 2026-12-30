import ZhPage, { zhMetadata } from '@/lib/zh/page'
import { zhPagePaths } from '@/lib/zh/pages'

type Props = { params: { path: string[] } }
export const dynamicParams = false
export const generateStaticParams = () => zhPagePaths('tw').map((p) => ({ path: p.split('/') }))
export const generateMetadata = ({ params }: Props) => zhMetadata('tw', params.path)

export default function Page({ params }: Props) {
  return <ZhPage l="tw" segs={params.path} />
}
