import Link from 'next/link'
import type { LpEvent } from '@/lib/analytics'
import TrackedAnchor from '@/components/TrackedAnchor'
import { ArrowRight } from 'lucide-react'
import LaunchNinjaLogo from '@/components/LaunchNinjaLogo'
import { GUIDE_BASE } from '@/lib/japan-guides'
import { JAPAN_LAUNCH_PATH_EN } from '@/lib/japan-launch'
import { CTA_LABEL, NINJA_NAME, SCAN_ANCHOR, ninjaPages } from '@/lib/japan-ninja'
import { COMPANY_LINKEDIN_URL, copyrightYear } from '@/lib/site'

// LAUNCH NINJA（英語LP と下層ページ）で共通の小さな部品。サーバーコンポーネント。

// 画像は表示サイズに変換済みの WebP を直接配信する（next/image の最適化 /_next/image を通さない）。
// 生成: node scripts/build-japan-ninja-webp.mjs → public/images/japan-ninja/web/
export const W = (name: string) => `/images/japan-ninja/web/${name}.webp`

// 江戸×最新ガジェットの挿絵（AI生成の浮世絵風イラスト）の説明文
export const edoAlt: Record<string, string> = {
  market: 'Ukiyo-e style illustration of an Edo market street where stalls sell smartphones, earbuds and skincare, and townspeople check their phones',
  beauty: 'Ukiyo-e style illustration of a woman in an Edo kimono at a mirror stand, applying cream from a modern pump bottle',
  lifestyle: 'Ukiyo-e style illustration of an Edo traveler resting at a teahouse with an insulated bottle, a modern backpack and an LED lantern, Mount Fuji behind',
  gadgets: 'Ukiyo-e style illustration of an Edo townsman wearing wireless earbuds and using a tablet, with a smart speaker and smartwatch on the counter',
}

export const container = 'mx-auto w-full max-w-[1280px] px-5 md:px-10'
export const section = 'py-16 md:py-24'
// 浮世絵の「版画」風の枠（黒い輪郭線と、ずらした影）
export const print = 'border-2 border-sumi shadow-[5px_5px_0_#1D1B1A]'
// 問い合わせフォーム（LP の下部）。下層ページからも同じフォームへ
export const CONTACT_HREF = `${JAPAN_LAUNCH_PATH_EN}#${SCAN_ANCHOR}`

// スクロール表示の遅延（ms）
export const delay = (ms: number) => ({ ['--fx-d' as string]: `${ms}ms` }) as React.CSSProperties

// 見出し上の小ラベル。seal を渡すと朱色の落款（漢字1字・装飾）を添える
export function Eyebrow({ children, light = false, seal }: { children: React.ReactNode; light?: boolean; seal?: string }) {
  return (
    <p className={`flex items-center gap-3 font-inter text-[11px] font-semibold uppercase tracking-[0.26em] md:text-[12px] ${light ? 'text-[#F2B4A2]' : 'text-beni'}`}>
      {seal ? (
        <span aria-hidden="true" className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] bg-shu font-mincho text-[17px] font-bold leading-none tracking-normal text-white shadow-[2px_2px_0_#1D1B1A]">
          {seal}
        </span>
      ) : (
        <span className={`h-px w-8 ${light ? 'bg-[#F2B4A2]/60' : 'bg-beni/50'}`} />
      )}
      {children}
    </p>
  )
}

export function H2({ lines, light = false, className = '' }: { lines: string[] | string; light?: boolean; className?: string }) {
  const ls = Array.isArray(lines) ? lines : [lines]
  return (
    <h2 className={`mt-5 font-mincho text-[clamp(25px,6.6vw,32px)] font-bold leading-[1.35] tracking-[0.01em] md:text-[clamp(30px,3.2vw,44px)] ${light ? 'text-white' : 'text-sumi'} ${className}`}>
      {ls.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </h2>
  )
}

// セクション見出し（中央寄せ。後ろに大きな英字を薄く敷く）
export function SectionHead({ en, label, title, light = false }: { en: string; label: string; title: string[] | string; light?: boolean }) {
  return (
    <div data-fx className="relative text-center">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-[-0.42em] -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(76px,18vw,190px)] uppercase leading-none ${light ? 'text-white/[0.07]' : 'text-sumi/[0.06]'}`}
      >
        {en}
      </span>
      <p className={`relative flex items-center justify-center gap-3 font-inter text-[12px] font-semibold uppercase tracking-[0.3em] ${light ? 'text-[#F2B4A2]' : 'text-beni'}`}>
        <span className="h-px w-8 bg-current opacity-50" />
        {label}
        <span className="h-px w-8 bg-current opacity-50" />
      </p>
      <H2 lines={title} light={light} className="relative mx-auto max-w-3xl" />
    </div>
  )
}

// 主CTA：問い合わせフォームへ
export function CtaButton({
  light = false,
  className = '',
  placement = 'hero',
  ctaId = 'ninja_cta',
  label = CTA_LABEL,
  href = CONTACT_HREF,
  lpEvent,
}: {
  light?: boolean
  className?: string
  placement?: string
  ctaId?: string
  label?: string
  href?: string
  lpEvent?: LpEvent
}) {
  return (
    <TrackedAnchor
      href={href}
      ctaId={ctaId}
      ctaText={label}
      placement={placement}
      lpEvent={lpEvent}
      className={`ninja-shine group relative inline-flex min-h-[48px] items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-center text-[15px] font-bold tracking-[0.02em] transition-colors ${
        light ? 'bg-white text-beni hover:bg-washi' : 'bg-beni text-white hover:bg-beni-deep'
      } ${className}`}
    >
      {label}
      <ArrowRight size={17} strokeWidth={2} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
    </TrackedAnchor>
  )
}

// 「詳しく見る」リンク（下層ページへ）
export function MoreLink({ href, children, light = false, className = '' }: { href: string; children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-[14.5px] font-bold transition-colors ${
        light ? 'border-white/70 text-white hover:bg-white hover:text-beni' : 'border-sumi bg-white text-sumi hover:bg-sumi hover:text-white'
      } ${className}`}
    >
      {children}
      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

// 忍者のポーズ違いの切り抜きイラスト（背景透過）。生成: node scripts/generate-launch-ninja-poses.mjs
const poseAlt: Record<string, string> = {
  'hanzo-map': 'Hanzo, the strategist ninja, pointing at a scroll map of Japan',
  'hanzo-contract': 'Hanzo bowing and offering a scroll tied with a red cord',
  'hanzo-shield': 'Hanzo standing guard with a red shield and a checklist',
  'basho-write': 'Basho, the localizer ninja, writing with a large brush pen next to a laptop',
  'basho-read': 'Basho sitting cross-legged, reading a scroll and explaining',
  'chiyome-film': 'Chiyome, the influencer lead, filming with a smartphone on a gimbal',
  'chiyome-letter': 'Chiyome waving and holding up a letter with a red seal',
  'kotaro-leap': 'Kotaro, the growth marketer, leaping with a kunai and a rising chart',
  'kotaro-box': 'Kotaro running with a delivery box under his arm',
  'kotaro-megaphone': 'Kotaro shouting through a red megaphone and holding up a phone with an ad',
}
export function Pose({ name, className = '' }: { name: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={W(`pose-${name}`)}
      alt={poseAlt[name] ?? ''}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)] ${className}`}
    />
  )
}

// フッター（サーバー側で描画。アニメーション用の JS を読み込まない）。下層ページへのリンクも置く
export function NinjaFooter() {
  return (
    <footer className="bg-white py-10 pb-28 md:pb-10">
      <div className={`${container} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>
        <div className="flex flex-col gap-3">
          <a href={JAPAN_LAUNCH_PATH_EN} aria-label={`${NINJA_NAME} — top`}>
            <LaunchNinjaLogo markClassName="h-10 w-auto" textClassName="text-[24px]" />
          </a>
          <p className="text-[11px] tracking-[0.04em] text-[#5f5f5f]">A service by Faise Inc. — 4-18-25 Oi, Shinagawa-ku, Tokyo</p>
        </div>
        <nav aria-label="LAUNCH NINJA pages" className="flex flex-col gap-3 md:items-end">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] tracking-[0.04em] text-[#555]">
            {[
              ...ninjaPages.map((p) => ({ href: p.path, label: p.navLabel })),
              { href: GUIDE_BASE, label: 'Guides' },
              { href: '/company', label: 'Company' },
              { href: '/en/launch-ninja/privacy', label: 'Privacy' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-beni">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={COMPANY_LINKEDIN_URL} target="_blank" rel="noopener" className="transition-colors hover:text-beni">
                LinkedIn ↗
              </a>
            </li>
          </ul>
          <p className="text-[10.5px] tracking-[0.04em] text-[#666]">© {copyrightYear()} Faise Inc. All rights reserved.</p>
        </nav>
      </div>
    </footer>
  )
}
