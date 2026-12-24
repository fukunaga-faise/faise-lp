import Image from 'next/image'

// 事例の主役の画像。どの画像も切らずに、もとの縦横比のまま見せる。
// 実物：Luxora・Rappoel Clinic・Cyspera（商品は実物の写真、背景は撮影イメージ）・ゲーム機型バッテリー（Makuake のメイン画像）。
// ほかはクライアント名が非公開なのでイメージ画像を使い、下に注記を添える。
type Media = { src: string; w: number; h: number; alt: string; note?: string; bg?: string }
const ILLUSTRATIVE = 'Illustrative image. Client is confidential.'
const caseMedia: Record<string, Media> = {
  luxora: { src: '/images/tokyo/luxora-store-home.webp', w: 1673, h: 940, alt: 'Luxora online store design with the headline Doctor-Developed Skincare above a row of skincare products', bg: 'bg-white' },
  'translation-earbuds': { src: '/images/tokyo/ai-earbuds.webp', w: 1536, h: 1024, alt: 'Black wireless earbuds in an open charging case, next to a phone showing real-time translation and voice memo features in Japanese', note: ILLUSTRATIVE },
  'power-station': { src: '/images/tokyo/power-station.webp', w: 1536, h: 1024, alt: 'A portable power station on a wooden table at a lakeside campsite at sunset', note: ILLUSTRATIVE },
  // 資料にない数字（表示回数・クリック・CVR・いいね数）とグラフを消し、実績の2つの数字だけ入れてある
  'k-beauty-viral-reels': { src: '/images/tokyo/qoo10-campaign.webp', w: 1671, h: 941, alt: 'Illustration of a K-beauty campaign on Qoo10 Japan: the marketplace on a laptop, a skincare Reel on a phone and a street screen', note: ILLUSTRATIVE },
  'skincare-launch': { src: '/images/tokyo/cyspera-scene.webp', w: 1536, h: 1024, alt: 'Cyspera Intensive Pigment Corrector, a white tube with a red line, on a stone stand in soft sunlight' },
  'gaming-power-bank': { src: '/images/tokyo/gaming-key-visual.webp', w: 1548, h: 871, alt: 'The Makuake campaign’s main image: a power bank shaped like a retro game console, with 100 built-in games', bg: 'bg-[#070823]' },
}

// Rappoel Clinic：院内の写真とクリエイターの投稿を、どちらも切らずに並べる
function Clinic({ sizes, priority }: { sizes: string; priority: boolean }) {
  return (
    <div className="grid grid-cols-2 bg-[#D9D4CC]">
      <Image src="/images/tokyo/rappoel-clinic.webp" alt="The lobby of Rappoel Clinic in Seoul, with the clinic’s name and logo on the wall" width={1200} height={1600} sizes={sizes} quality={85} priority={priority} className="h-auto w-full" />
      <div className="flex items-center justify-center">
        <Image src="/images/tokyo/rappoel-post.webp" alt="A Japanese creator’s video about visiting the clinic, with captions in Japanese" width={345} height={483} sizes="345px" quality={95} priority={priority} className="h-auto w-[78%] max-w-[345px]" />
      </div>
    </div>
  )
}

export default function CaseMedia({ slug, sizes, hero = false, className = '' }: { slug: string; sizes: string; hero?: boolean; className?: string }) {
  if (slug === 'seoul-clinic-japanese-patients') return <div className={className}><Clinic sizes={sizes} priority={hero} /></div>
  const m = caseMedia[slug]
  return (
    // 冒頭では、横長の画像の上下を画像と同じ地色で埋めて、列の高さいっぱいに見せる
    <figure className={`${hero && m.bg ? `lg:flex lg:h-full lg:flex-col lg:justify-center ${m.bg}` : ''} ${className}`}>
      <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes={sizes} quality={88} priority={hero} className="h-auto w-full" />
      {m.note && <figcaption className="px-5 pb-4 pt-2.5 text-[14px] text-mute md:px-10 lg:px-0">{m.note}</figcaption>}
    </figure>
  )
}

// ここから下は、トップの小さいカード用。横長の枠（16:9）にそろえる
// Rappoel Clinic：代表から受け取った院内の写真とクリエイターの投稿（2026-12-24、院名の掲載許可あり）。
// 投稿は加工せず、院内写真の右側に重ねる。ロゴの右端は写真の幅の約50%なので、投稿は幅36%で固定して看板とロゴを隠さない。
function ClinicTile({ sizes, className }: { sizes: string; className: string }) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <Image src="/images/tokyo/rappoel-clinic.webp" alt="The lobby of Rappoel Clinic in Seoul, with the clinic’s name and logo on the wall" fill sizes={sizes} className="object-cover object-[0%_46%]" />
      <div className="absolute right-[5%] top-1/2 w-[36%] -translate-y-1/2 aspect-[345/483] border-[3px] border-white bg-white shadow-[0_10px_30px_rgba(0,0,0,.35)] md:border-4">
        <Image src="/images/tokyo/rappoel-post.webp" alt="A Japanese creator’s video about visiting the clinic, with captions in Japanese" fill sizes="345px" quality={90} className="object-cover" />
      </div>
    </div>
  )
}
export function CaseTile({ slug, sizes, className }: { slug: string; sizes: string; className: string }) {
  if (slug === 'seoul-clinic-japanese-patients') return <ClinicTile sizes={sizes} className={className} />
  const m = caseMedia[slug]
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <Image src={m.src} alt={m.alt} fill sizes={sizes} quality={85} className="object-cover" />
    </div>
  )
}
