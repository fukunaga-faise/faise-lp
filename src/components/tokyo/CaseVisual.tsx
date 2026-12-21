import Image from 'next/image'
import { IMG, workItem, type Visual } from '@/lib/faise-tokyo'
import { photos, type Photo } from '@/lib/tokyo-photos'

// 写真を枠いっぱいに敷く
export function PhotoFill({ p, sizes, priority = false, decorative = false }: { p: Photo; sizes: string; priority?: boolean; decorative?: boolean }) {
  return <Image src={p.src} alt={decorative ? '' : p.alt} fill priority={priority} sizes={sizes} className={`object-cover ${p.pos ?? 'object-center'}`} />
}

// 事例の写真。実際の店舗画面・商品・投稿があるものは実物を使う。
// クライアント名が非公開で実物を出せない事例はイメージ写真を使い、顧客の商品だと誤解されないよう注記を画像の上に必ず出す。
function Illustrative({ p, sizes, className }: { p: Photo; sizes: string; className: string }) {
  return (
    <figure className={`relative overflow-hidden bg-sand ${className}`}>
      <PhotoFill p={p} sizes={sizes} />
      <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-3 py-1.5 text-[13px] text-white">Illustrative photo. Client is confidential.</figcaption>
    </figure>
  )
}
export default function CaseVisual({ visual, className = '', sizes = '100vw' }: { visual: Visual; className?: string; sizes?: string }) {
  if (visual === 'goal') return <Illustrative p={photos.gadget} sizes={sizes} className={className} />
  if (visual === 'cpa') return <Illustrative p={photos.power} sizes={sizes} className={className} />
  // Luxora：依頼主から受け取った店舗トップページの画像。横長のまま全体を見せる（枠の縦横比は使わない）
  if (visual === 'revenue')
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`}>
        <Image src="/images/tokyo/luxora-store-home.webp" alt="The Luxora online store home page: doctor-developed skincare from ZO Skin Health, SkinCeuticals, Environ, Revision Skincare and Christina" width={1673} height={940} sizes={sizes} className="h-auto w-full" />
      </div>
    )
  if (visual === 'product') {
    const page = workItem('mobile')
    return (
      <div className={`flex overflow-hidden bg-sand ${className}`}>
        <div className="relative flex-1">
          <Image src={IMG('product-cyspera')} alt="Cyspera Intensive Pigment Corrector by scientis, 50 g tube" fill sizes="40vw" className="object-cover" />
        </div>
        {page && (
          <div className="relative flex-1">
            <Image src={page.img} alt={page.alt} fill sizes={sizes} className="object-cover object-top" />
          </div>
        )}
      </div>
    )
  }
  return null
}
