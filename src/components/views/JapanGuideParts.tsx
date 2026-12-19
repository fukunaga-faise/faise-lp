import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/tokyo/Header'
import { Breadcrumb } from '@/components/tokyo/SubPage'
import { BOOK_HREF, BRAND, IMG, LP_PATH, VIDEO_HREF, casePath } from '@/lib/faise-tokyo'
import { GUIDE_AUTHOR, GUIDE_BASE, guideImage, type GuideImageKey } from '@/lib/japan-guides'
import { FOUNDER_LINKEDIN_URL } from '@/lib/site'

// 英語ガイド記事の共通パーツ。ヘッダー・フッター・問い合わせ導線は Faise Tokyo の LP と同じものを使う
export { Footer } from '@/components/tokyo/ui'
export const CONTACT_HREF = BOOK_HREF
export const GuideNav = Header

export function GuideBreadcrumb({ current }: { current?: string }) {
  const items = [{ name: BRAND, path: LP_PATH }, { name: 'Insights', path: GUIDE_BASE }]
  return (
    <div className="mb-8">
      <Breadcrumb items={current ? [...items, { name: current, path: '#' }] : items} />
    </div>
  )
}

export function FitCheckBox() {
  return (
    <div className="mt-20 bg-accent px-6 py-10 text-white md:px-12 md:py-14">
      <h2 className="text-[clamp(26px,3vw,40px)] font-semibold leading-[1.1] tracking-[-0.035em]">How does your product read in Japan?</h2>
      <p className="mt-4 max-w-[38em] text-[17px] leading-[1.6] text-white/90">Send us a product page. We’ll reply within 2 business days with a free 2-minute video review from our Tokyo team.</p>
      <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-medium">
        <Link href={VIDEO_HREF} className="underline underline-offset-[6px]">Get a free video review →</Link>
        <Link href={LP_PATH} className="underline underline-offset-[6px]">See how Faise Tokyo works →</Link>
      </div>
    </div>
  )
}

// 写真（キャプション付き）。イメージ素材なので、実在の商品・案件の写真だと読める書き方はしない
export function GuideFigure({ img, caption, priority = false }: { img: GuideImageKey; caption?: string; priority?: boolean }) {
  const i = guideImage(img)
  return (
    <figure className="mt-8">
      <div className="relative aspect-[3/2] overflow-hidden bg-paper">
        <Image src={i.src} alt={i.alt} fill priority={priority} sizes="(min-width: 860px) 760px, 100vw" className="object-cover" />
      </div>
      {caption && <figcaption className="mt-3 text-[14px] leading-[1.6] text-mute">{caption}</figcaption>}
    </figure>
  )
}

// 事例：Cyspera（scientis）。LP と同じ事実だけを表示する
export function CaseStudyBlock() {
  return (
    <div className="mt-8 flex gap-6 border-y border-line py-7 md:gap-8">
      <Image src="/images/japan-ninja/web/case-cyspera.webp" alt="Cyspera Intensive Pigment Corrector by scientis" width={302} height={800} className="h-auto w-[64px] shrink-0 self-center md:w-[76px]" />
      <div>
        <p className="text-[15px] text-mute">Case study: Cyspera by scientis, Switzerland</p>
        <p className="mt-2 text-[22px] font-semibold leading-[1.25] tracking-[-0.025em]">10,000+ skincare units sold within three months of launch in Japan</p>
        <p className="mt-2 text-[16px] leading-[1.6] text-mute">Localization, the Japanese online store, ad creatives and campaigns, creators and fulfillment.</p>
        <Link href={casePath('cyspera')} className="mt-3 inline-block text-[16px] font-medium text-accent underline underline-offset-4">Read the case study</Link>
      </div>
    </div>
  )
}

// 筆者紹介（顔写真・経歴・LinkedIn）。経歴は代表プロフィールに載っている事実のみ
export function AuthorBox() {
  return (
    <aside aria-label="About the author" className="mt-14 flex gap-5 border-y border-line py-8 md:gap-7">
      <Image src={IMG('founder-face')} alt={GUIDE_AUTHOR.name} width={104} height={104} className="h-[72px] w-[72px] shrink-0 object-cover md:h-[104px] md:w-[104px]" />
      <div className="text-[15px] leading-[1.65] text-mute">
        <p className="text-[18px] font-semibold tracking-[-0.015em] text-ink">{GUIDE_AUTHOR.name}</p>
        <p>{GUIDE_AUTHOR.jobTitle}</p>
        <p className="mt-3">
          Haruto worked at Sony in marketing and business development (2021–2023) and at Katana Inc. (2023–2025), then founded Faise in 2025. Haruto lived in the United States for seven years and works with overseas brands in English.
        </p>
        <p className="mt-3">
          <span className="font-medium text-ink">How we make these guides:</span> we write them to answer the questions overseas brands ask us about Japan. Drafts are prepared with help from AI tools, then checked against official sources and our own launch work before they go live.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-medium text-accent">
          <Link href={`${LP_PATH}/founder`} className="underline underline-offset-4">About Haruto</Link>
          <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="underline underline-offset-4">LinkedIn ↗</a>
        </p>
      </div>
    </aside>
  )
}
