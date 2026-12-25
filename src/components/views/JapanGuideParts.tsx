import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { CreditText } from '@/components/guide/visuals'
import { guidePhotoItem, type GuidePhotoKey } from '@/lib/guide-photos'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/tokyo/Header'
import { Breadcrumb } from '@/components/tokyo/SubPage'
import { BOOK_HREF, BRAND, CTA, IMG, LP_PATH, casePath } from '@/lib/faise-tokyo'
import { GUIDE_AUTHOR, GUIDE_BASE, guideImage, type GuideImageKey } from '@/lib/japan-guides'
import { FOUNDER_LINKEDIN_URL } from '@/lib/site'

// 英語ガイド記事の共通パーツ。ヘッダー・フッター・問い合わせ導線は Faise Japan の LP と同じものを使う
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
      <h2 className="text-[clamp(26px,3vw,40px)] font-head leading-[1.1]">Planning to sell in Japan?</h2>
      <p className="mt-4 max-w-[38em] text-[17px] leading-[1.6] text-white/90">Tell us about your brand and what you’d like to do. Our Tokyo team replies within 2 business days.</p>
      <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-medium">
        <Link href={BOOK_HREF} className="underline underline-offset-[6px]">{CTA.launch} →</Link>
        <Link href={LP_PATH} className="underline underline-offset-[6px]">See how Faise Japan works →</Link>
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

// 事例：スイスのスキンケアブランド（ブランド名・商品写真は出さない）。LP と同じ事実だけを表示する
export function CaseStudyBlock() {
  return (
    <div className="mt-8 border-y border-line py-7">
      <p className="text-[15px] text-mute">Case study: Cyspera, a Swiss skincare brand</p>
      <p className="mt-2 text-[22px] font-head leading-[1.25] !tracking-[-0.02em]">10,000+ skincare units sold within six months of launch in Japan</p>
      <p className="mt-2 text-[16px] leading-[1.6] text-mute">Localization, the Japanese online store, ad creatives and campaigns, creators and fulfillment.</p>
      <Link href={casePath('skincare-launch')} className="mt-3 inline-block text-[16px] font-medium text-accent underline underline-offset-4">Read the case study</Link>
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

// 本文の写真。横長はそろえて 16:9、画面や広告の画像（full）と縦長は切らない。2枚なら PC では横に並べる
export function SectionPhotos({ photos }: { photos?: { key: GuidePhotoKey; caption?: string }[] }) {
  if (!photos?.length) return null
  const two = photos.length > 1
  return (
    <div className={`mt-7 grid gap-x-4 gap-y-6 ${two ? 'sm:grid-cols-2' : ''}`}>
      {photos.map(({ key, caption }) => {
        const p = guidePhotoItem(key)
        const links = [
          ...(p.creditUrl ? [{ label: p.credit?.match(/Wikimedia Commons|Pexels|Pakutaso/)?.[0] ?? '', href: p.creditUrl }] : []),
          ...(p.licenseUrl ? [{ label: p.credit?.match(/CC[ -][A-Z0-9][A-Z0-9.\- ]*[0-9](?: de)?|CC0/)?.[0] ?? '', href: p.licenseUrl }] : []),
        ].filter((l) => l.label)
        const sizes = two ? '(min-width: 640px) 352px, 100vw' : '(min-width: 1024px) 720px, 100vw'
        return (
          <figure key={key}>
            {p.full && !two ? (
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes={sizes} className="h-auto w-full" />
            ) : (
              <div className={`relative overflow-hidden bg-paper ${two && !photos.some((x) => guidePhotoItem(x.key).full) ? 'aspect-[4/3]' : 'aspect-[16/9]'}`}>
                <Image src={p.src} alt={p.alt} fill sizes={sizes} className={p.full ? 'object-contain' : 'object-cover'} />
              </div>
            )}
            {(caption || p.credit) && (
              <figcaption className="mt-2 text-[14px] leading-[1.55] text-[#444]">
                {caption}
                {p.credit && <span className="mt-0.5 block text-[12px] text-[#777]"><CreditText text={p.credit} links={links} /></span>}
              </figcaption>
            )}
          </figure>
        )
      })}
    </div>
  )
}

// 詳しい説明を閉じておく枠。閉じていても HTML に入るので、検索エンジンと AI にも読まれる
export function MoreDetails({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group mt-5">
      <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 text-[16px] font-medium text-beni underline decoration-beni/40 underline-offset-4 hover:decoration-beni [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">{label}</span>
        <span className="hidden group-open:inline">Show less</span>
        <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" className="transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="pb-2">{children}</div>
    </details>
  )
}
