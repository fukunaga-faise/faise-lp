import ZhPageView, { zhMetadata, zhParams } from '@/components/tokyo/zh/Zh'

type Props = { params: { slug?: string[] } }
export const dynamicParams = false
export const generateStaticParams = zhParams
export const generateMetadata = ({ params }: Props) => zhMetadata('hk', params.slug)

export default function Page({ params }: Props) {
  return <ZhPageView l="hk" slug={params.slug} />
}
