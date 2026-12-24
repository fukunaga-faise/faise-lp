import Image from 'next/image'
import { makuake, type Visual } from '@/lib/faise-tokyo'
import { casePhotos, type Photo } from '@/lib/tokyo-photos'
import CrowdfundingResult from './CrowdfundingResult'

// 写真を枠いっぱいに敷く
export function PhotoFill({ p, sizes, priority = false, decorative = false }: { p: Photo; sizes: string; priority?: boolean; decorative?: boolean }) {
  return <Image src={p.src} alt={decorative ? '' : p.alt} fill priority={priority} sizes={sizes} className={`object-cover ${p.pos ?? 'object-center'}`} />
}

// 事例の写真。実際の店舗画面・商品・投稿があるものは実物を使う。
// クライアント名が非公開で実物を出せない事例はイメージ写真を使い、顧客の商品だと誤解されないよう注記を画像の上に出す。
// トップのカードだけは代表の指示（2026-12-24）で注記なし（note={null}）。事例ページと実績一覧の注記は残す。
function Illustrative({ p, sizes, className, note = 'Illustrative image. Client is confidential.' }: { p: Photo; sizes: string; className: string; note?: string | null }) {
  return (
    <figure className={`relative overflow-hidden bg-sand ${className}`}>
      <PhotoFill p={p} sizes={sizes} />
      {note && <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-3 py-1.5 text-[13px] text-white">{note}</figcaption>}
    </figure>
  )
}
// Rappoel Clinic：代表から受け取った院内の写真とクリエイターの投稿（2026-12-24、院名の掲載許可あり）。
// 投稿は加工せず、院内写真の右側に重ねる。ロゴの右端は写真の幅の約50%なので、投稿は幅36%で固定して看板とロゴを隠さない。
function ClinicPhoto({ sizes, className }: { sizes: string; className: string }) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <Image src="/images/tokyo/rappoel-clinic.webp" alt="The lobby of Rappoel Clinic in Seoul, with the clinic’s name and logo on the wall" fill sizes={sizes} className="object-cover object-[0%_46%]" />
      <div className="absolute right-[5%] top-1/2 w-[36%] -translate-y-1/2 aspect-[345/483] border-[3px] border-white bg-white shadow-[0_10px_30px_rgba(0,0,0,.35)] md:border-4">
        <Image src="/images/tokyo/rappoel-post.webp" alt="A Japanese creator’s video about visiting the clinic, with captions in Japanese" fill sizes="345px" quality={90} className="object-cover" />
      </div>
    </div>
  )
}

// 数字の事例に添える写真。実物があるのは Rappoel Clinic・スキンケア・ゲーム機型バッテリーだけで、ほかは注記付きのイメージ
export function CasePhoto({ slug, sizes, className, note }: { slug: string; sizes: string; className: string; note?: string | null }) {
  if (slug === 'seoul-clinic-japanese-patients') return <ClinicPhoto sizes={sizes} className={className} />
  // 実際の商品写真（代表から受け取ったもの、2026-12-24）。白い背景を枠の色になじませる
  if (slug === 'skincare-launch') return <div className={`relative isolate overflow-hidden bg-sand ${className}`}><Image src="/images/tokyo/swiss-skincare.webp" alt="Cyspera Intensive Pigment Corrector, in a white tube" fill sizes={sizes} quality={90} className="object-contain p-[2%] mix-blend-multiply" /></div>
  // 実際の Makuake 画面の、商品が写っている左側
  if (slug === 'gaming-power-bank') return <div className={`relative overflow-hidden bg-ink ${className}`}><Image src={makuake.shot.src} alt={makuake.evidence.alt} fill sizes="(min-width: 1024px) 60vw, 180vw" quality={85} className="object-cover object-left" /></div>
  return <Illustrative p={casePhotos[slug]} sizes={sizes} className={className} note={note} />
}
export default function CaseVisual({ visual, className = '', sizes = '100vw' }: { visual: Visual; className?: string; sizes?: string }) {
  if (visual === 'goal') return <CrowdfundingResult compact className={className} />
  // Luxora：代表から受け取った店舗の画像。横長のまま全体を見せる（枠の縦横比は使わない）
  if (visual === 'revenue')
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`}>
        <Image src="/images/tokyo/luxora-store-home.webp" alt="Luxora online store design with the headline Doctor-Developed Skincare above a row of skincare products" width={1673} height={940} sizes={sizes} className="h-auto w-full" />
      </div>
    )
  return null
}
