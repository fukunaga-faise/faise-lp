import Image from 'next/image'
import type { Visual } from '@/lib/faise-tokyo'
import { photos, type Photo } from '@/lib/tokyo-photos'
import CrowdfundingResult from './CrowdfundingResult'

// 写真を枠いっぱいに敷く
export function PhotoFill({ p, sizes, priority = false, decorative = false }: { p: Photo; sizes: string; priority?: boolean; decorative?: boolean }) {
  return <Image src={p.src} alt={decorative ? '' : p.alt} fill priority={priority} sizes={sizes} className={`object-cover ${p.pos ?? 'object-center'}`} />
}

// 事例の写真。実際の店舗画面・商品・投稿があるものは実物を使う。
// クライアント名が非公開で実物を出せない事例はイメージ写真を使い、顧客の商品だと誤解されないよう注記を画像の上に必ず出す。
export function Illustrative({ p, sizes, className }: { p: Photo; sizes: string; className: string }) {
  return (
    <figure className={`relative overflow-hidden bg-sand ${className}`}>
      <PhotoFill p={p} sizes={sizes} />
      <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-3 py-1.5 text-[13px] text-white">Illustrative image. Client is confidential.</figcaption>
    </figure>
  )
}
export default function CaseVisual({ visual, className = '', sizes = '100vw' }: { visual: Visual; className?: string; sizes?: string }) {
  if (visual === 'goal') return <CrowdfundingResult compact className={className} />
  if (visual === 'cpa') return <Illustrative p={photos.casePower} sizes={sizes} className={className} />
  // Luxora：代表から受け取った店舗の画像。横長のまま全体を見せる（枠の縦横比は使わない）
  if (visual === 'revenue')
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`}>
        <Image src="/images/tokyo/luxora-store-home.webp" alt="Luxora online store design with the headline Doctor-Developed Skincare above a row of skincare products" width={1673} height={940} sizes={sizes} className="h-auto w-full" />
      </div>
    )
  return null
}
