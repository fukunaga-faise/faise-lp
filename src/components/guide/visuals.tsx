import type { ReactNode } from 'react'
import Link from 'next/link'
import TrackedAnchor from '@/components/TrackedAnchor'
import { ChevronDown, ChevronRight } from 'lucide-react'
import type { CalloutKind, GuideSummaryVariant } from '@/lib/guide-blocks'

export type GuideTone = 'faise' | 'ninja'

const pad = (n: number) => String(n).padStart(2, '0')

function accent(tone: GuideTone) {
  return tone === 'ninja'
    ? {
        text: 'text-beni',
        bg: 'bg-beni',
        soft: 'bg-paper',
        line: 'bg-beni/35',
        ring: 'ring-beni/25',
        border: 'border-beni',
        head: 'bg-beni text-white',
        label: 'text-beni',
        link: 'hover:text-beni',
        dot: 'bg-beni',
      }
    : {
        text: 'text-brand',
        bg: 'bg-gradient-to-br from-brand-sky to-brand',
        soft: 'bg-brand-tint',
        line: 'bg-gradient-to-b from-brand-sky to-brand',
        ring: 'ring-brand/25',
        border: 'border-brand',
        head: 'bg-brand-navy text-white',
        label: 'text-brand',
        link: 'hover:text-brand',
        dot: 'bg-gradient-to-br from-brand-sky to-brand',
      }
}

export function proseClass(tone: GuideTone) {
  return tone === 'ninja'
    ? 'text-[17px] leading-[1.85] text-[#333]'
    : 'text-[16.5px] leading-[2.2] tracking-[0.03em] text-[#2c2c2c]'
}

export function SectionHeading({
  tone,
  n,
  id,
  children,
}: {
  tone: GuideTone
  n: number
  id: string
  children: ReactNode
}) {
  if (tone === 'ninja') {
    return (
      <h2 id={id} className="scroll-mt-28 text-balance text-[clamp(26px,3vw,36px)] font-semibold leading-[1.15] tracking-[-0.033em] text-ink">
        {children}
      </h2>
    )
  }
  return (
    <h2 id={id} className="relative scroll-mt-28 rounded-md bg-brand-navy py-4 pl-16 pr-5 text-[clamp(18.5px,2.5vw,23px)] font-medium leading-[1.55] tracking-[0.02em] text-white">
      <span aria-hidden="true" className="absolute inset-y-3 left-0 w-1 rounded-r bg-gradient-to-b from-brand-sky to-brand" />
      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-inter text-[13px] font-semibold tracking-[0.12em] text-white/80">{pad(n)}</span>
      {children}
    </h2>
  )
}

export function SubHeading({ id, children, tone }: { id?: string; children: ReactNode; tone: GuideTone }) {
  const a = accent(tone)
  return (
    <h3 id={id} className={`mt-10 scroll-mt-28 border-b border-[#e6e4df] pb-2 text-[18px] font-medium leading-[1.65] md:text-[19px] ${tone === 'ninja' ? 'font-mincho text-sumi' : 'text-brand-navy'}`}>
      <span className={`mr-2 inline-block h-2 w-2 translate-y-[-1px] rounded-full ${a.dot}`} aria-hidden="true" />
      {children}
    </h3>
  )
}

export type TocItem = { id: string; text: string; children?: { id: string; text: string }[] }

export function TableOfContents({
  label,
  items,
  tone,
  className = '',
  collapsible = false,
}: {
  label: string
  items: TocItem[]
  tone: GuideTone
  className?: string
  /** スマホ用。details で閉じた状態から開く。デスクトップのサイド目次では付けない。 */
  collapsible?: boolean
}) {
  const a = accent(tone)
  const labelClass = `text-[13px] font-medium tracking-[0.08em] ${tone === 'ninja' ? 'font-inter uppercase tracking-[0.18em] text-beni' : 'text-brand-navy'}`
  const list = (
    <ol className="mt-3 space-y-2 text-[14px] leading-[1.65] text-[#333]">
      {items.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={`flex gap-2 font-medium ${a.link}`}>
            <span className={`font-inter ${a.text}`}>{pad(i + 1)}</span>
            <span>{s.text}</span>
          </a>
          {s.children && s.children.length > 0 && (
            <ul className="ml-[1.6em] mt-1 space-y-1 border-l border-[#e0ddd6] pl-3 text-[13px] text-[#555]">
              {s.children.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className={a.link}>{c.text}</a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
  if (collapsible) {
    return (
      <nav aria-label={label} className={`rounded-md ${tone === 'ninja' ? 'bg-washi' : 'bg-[#f7f9fc]'} ${className}`}>
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 md:px-6 [&::-webkit-details-marker]:hidden">
            <span className={labelClass}>{label}</span>
            <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" className={`shrink-0 transition-transform duration-300 group-open:rotate-180 ${a.text}`} />
          </summary>
          <div className="px-5 pb-5 md:px-6">{list}</div>
        </details>
      </nav>
    )
  }
  return (
    <nav aria-label={label} className={`rounded-md px-5 py-5 md:px-6 ${tone === 'ninja' ? 'bg-washi' : 'bg-[#f7f9fc]'} ${className}`}>
      <p className={labelClass}>{label}</p>
      {list}
    </nav>
  )
}

export function Takeaways({
  tone,
  title,
  items,
  variant = 'list',
  headingId = 'summary',
}: {
  tone: GuideTone
  title: string
  items: ReactNode[]
  variant?: GuideSummaryVariant
  headingId?: string
}) {
  const a = accent(tone)
  const headClass = `px-5 py-2.5 text-[14px] font-medium tracking-[0.06em] ${tone === 'ninja' ? 'bg-beni text-white' : 'bg-gradient-to-r from-brand-sky to-brand text-white'}`
  if (variant === 'cards') {
    return (
      <section aria-labelledby={headingId} className="mt-8 scroll-mt-28">
        <h2 id={headingId} className={`rounded-md ${headClass}`}>{title}</h2>
        <ol className="mt-3 grid gap-3">
          {items.map((t, i) => (
            <li key={i} className={`flex items-start gap-3.5 rounded-md bg-white px-4 py-4 ring-1 ${a.ring}`}>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md font-inter text-[18px] font-semibold text-white ${a.bg}`}>{i + 1}</span>
              <span className={`min-w-0 pt-0.5 text-[15px] font-medium leading-[1.8] text-[#222] ${tone === 'faise' ? 'tracking-[0.02em]' : ''}`}>{t}</span>
            </li>
          ))}
        </ol>
      </section>
    )
  }
  return (
    <section aria-labelledby={headingId} className={`mt-8 scroll-mt-28 overflow-hidden rounded-md ring-1 ${a.ring}`}>
      <h2 id={headingId} className={headClass}>{title}</h2>
      <ul className="space-y-3 bg-white px-5 py-5">
        {items.map((t, i) => (
          <li key={i} className={`flex gap-3 text-[15.5px] font-medium leading-[1.85] text-[#222] ${tone === 'faise' ? 'tracking-[0.02em]' : ''}`}>
            <span aria-hidden="true" className={`mt-[0.7em] h-[6px] w-[6px] shrink-0 rounded-full ${a.dot}`} />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function sourceLink(href: string, tone: GuideTone, children: ReactNode) {
  const className = `underline decoration-[#ccc] underline-offset-2 ${accent(tone).link}`
  if (href.startsWith('/')) {
    return <Link href={href} className={className}>{children}</Link>
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

/** 出典つきの短い事実を、2列（狭い画面は1列）のカードで並べる。 */
export function FactCards({
  tone,
  caption,
  items,
}: {
  tone: GuideTone
  caption?: string
  items: { value: ReactNode; label: ReactNode; source?: ReactNode; href?: string }[]
}) {
  const a = accent(tone)
  const sourceLabel = tone === 'ninja' ? 'Source' : '出典'
  return (
    <figure className="mt-8">
      {caption && <figcaption className="mb-3 text-[13px] font-medium text-[#555]">{caption}</figcaption>}
      <ul className={`grid gap-3 sm:grid-cols-2 ${tone === 'ninja' && items.every((x) => String(x.value).length <= 13) ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {items.map((item, i) => (
          <li key={i} className={`flex flex-col rounded-md bg-white px-4 py-4 ring-1 ${a.ring}`}>
            <p className={`font-inter text-[26px] font-semibold leading-none tracking-tight ${tone === 'ninja' ? 'text-sumi' : 'text-brand-navy'}`}>{item.value}</p>
            <p className="mt-2 text-[14px] font-medium leading-snug text-[#333]">{item.label}</p>
            {item.source && (
              <p className="mt-2 text-[12px] leading-[1.65] text-[#777]">
                <span className={`mr-1 font-medium ${a.text}`}>{sourceLabel}</span>
                {item.href ? sourceLink(item.href, tone, item.source) : item.source}
              </p>
            )}
          </li>
        ))}
      </ul>
    </figure>
  )
}

/** 横並びの矢印フロー。md 未満では縦に積む。 */
export function FlowDiagram({
  tone,
  caption,
  items,
}: {
  tone: GuideTone
  caption?: string
  items: { title: ReactNode; text?: ReactNode }[]
}) {
  const a = accent(tone)
  return (
    <figure className="mt-8">
      {caption && <figcaption className="mb-3 text-[13px] font-medium text-[#555]">{caption}</figcaption>}
      <ol className="flex flex-col md:flex-row md:items-stretch">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={i} className="flex min-w-0 flex-1 flex-col md:flex-row md:items-stretch">
              <div className={`flex min-w-0 flex-1 flex-col justify-center rounded-md bg-white px-3.5 py-3 ring-1 ${a.ring}`}>
                <p className={`font-inter text-[11px] font-semibold tracking-[0.14em] ${a.text}`}>{pad(i + 1)}</p>
                <p className={`mt-1 text-[15px] font-medium leading-snug ${tone === 'ninja' ? 'text-sumi' : 'text-brand-navy'}`}>{item.title}</p>
                {item.text && <p className="mt-1 text-[12.5px] leading-[1.65] text-[#666]">{item.text}</p>}
              </div>
              {!last && (
                <span aria-hidden="true" className={`flex items-center justify-center py-1 md:w-[26px] md:shrink-0 md:px-1 md:py-0 ${a.text}`}>
                  <ChevronDown size={18} strokeWidth={1.75} className="md:hidden" />
                  <ChevronRight size={18} strokeWidth={1.75} className="hidden md:block" />
                </span>
              )}
              {last && <span aria-hidden="true" className="hidden w-[26px] shrink-0 md:block" />}
            </li>
          )
        })}
      </ol>
    </figure>
  )
}

/** 番号つきの教訓。タイトルと、一文の要点。 */
export function LessonCards({
  tone,
  caption,
  items,
}: {
  tone: GuideTone
  caption?: string
  items: { title: ReactNode; text: ReactNode }[]
}) {
  const a = accent(tone)
  const kicker = tone === 'ninja' ? 'Lesson' : '教訓'
  return (
    <figure className="mt-8">
      {caption && <figcaption className="mb-3 text-[13px] font-medium text-[#555]">{caption}</figcaption>}
      <ol className="grid gap-3">
        {items.map((item, i) => (
          <li key={i} className={`flex items-start gap-3.5 rounded-md bg-white px-4 py-4 ring-1 ${a.ring}`}>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md font-inter text-[16px] font-semibold text-white ${a.bg}`}>{pad(i + 1)}</span>
            <div className="min-w-0">
              <p className={`font-inter text-[11px] font-semibold uppercase tracking-[0.14em] ${a.text}`}>{kicker}</p>
              <p className={`mt-1 text-[15.5px] font-medium leading-[1.65] ${tone === 'ninja' ? 'text-sumi' : 'text-brand-navy'}`}>{item.title}</p>
              <p className="mt-1.5 text-[14px] leading-[1.75] text-[#555]">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}

const CALLOUT_LABEL: Record<GuideTone, Record<CalloutKind, string>> = {
  faise: { point: 'ポイント', caution: '注意', tip: 'ヒント' },
  ninja: { point: 'Point', caution: 'Caution', tip: 'Tip' },
}

export function Callout({
  tone,
  kind,
  title,
  text,
  items,
}: {
  tone: GuideTone
  kind: CalloutKind
  title?: ReactNode
  text?: ReactNode
  items?: ReactNode[]
}) {
  const label = title ?? CALLOUT_LABEL[tone][kind]
  const shell =
    kind === 'caution'
      ? 'border-l-4 border-[#c2412d] bg-[#fdf6f4]'
      : kind === 'tip'
        ? tone === 'ninja'
          ? 'border-l-4 border-shu bg-[#FBF6F1]'
          : 'border-l-4 border-brand-sky bg-[#f4fbfe]'
        : tone === 'ninja'
          ? 'border-2 border-beni/70 bg-white'
          : 'border-2 border-brand/70 bg-white'
  const labelClass = kind === 'caution' ? 'text-[#9a3b2f]' : kind === 'tip' ? (tone === 'ninja' ? 'text-[#9a3412]' : 'text-brand') : tone === 'ninja' ? 'text-beni' : 'text-brand'
  return (
    <aside className={`mt-8 rounded-md px-5 py-4 ${shell}`}>
      <p className={`text-[14px] font-medium tracking-[0.04em] ${labelClass}`}>{label}</p>
      {text && <p className={`mt-2 text-[15px] leading-[1.9] text-[#3a342c] ${tone === 'faise' ? 'tracking-[0.02em]' : ''}`}>{text}</p>}
      {items && items.length > 0 && (
        <ul className="mt-2 space-y-2">
          {items.map((li, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-[1.85] text-[#2c2c2c]">
              <span aria-hidden="true" className={`mt-[0.7em] h-[6px] w-[6px] shrink-0 rounded-full ${kind === 'caution' ? 'bg-[#c2412d]' : accent(tone).dot}`} />
              <span>{li}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export function PullQuote({ tone, children }: { tone: GuideTone; children: ReactNode }) {
  return (
    <blockquote className={`mt-8 border-l-[3px] pl-5 ${tone === 'ninja' ? 'border-beni' : 'border-brand'}`}>
      <p className={`text-[18px] font-medium leading-[1.75] text-[#1c1c1c] md:text-[20px] ${tone === 'ninja' ? 'font-mincho' : 'tracking-[0.02em]'}`}>{children}</p>
    </blockquote>
  )
}

export function StepFlow({
  tone,
  caption,
  items,
}: {
  tone: GuideTone
  caption?: ReactNode
  items: { title: ReactNode; text?: ReactNode }[]
}) {
  const a = accent(tone)
  return (
    <figure className="mt-8">
      {caption && <figcaption className="mb-3 text-[13px] font-medium text-[#555]">{caption}</figcaption>}
      <ol className="relative">
        <span aria-hidden="true" className={`absolute bottom-4 left-[15px] top-4 w-px ${tone === 'ninja' ? 'bg-beni/30' : 'bg-brand/25'}`} />
        {items.map((item, i) => (
          <li key={i} className="relative flex gap-4 pb-3 last:pb-0">
            <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-inter text-[13px] font-semibold text-white ${a.bg}`}>{i + 1}</span>
            <div className={`min-w-0 flex-1 rounded-md bg-white px-4 py-3 ring-1 ${a.ring}`}>
              <p className={`text-[15px] font-medium leading-[1.7] ${tone === 'ninja' ? 'text-sumi' : 'text-brand-navy'}`}>{item.title}</p>
              {item.text && <p className="mt-1 text-[13.5px] leading-[1.8] text-[#555]">{item.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export function Checklist({
  tone,
  title,
  items,
}: {
  tone: GuideTone
  title?: ReactNode
  items: ReactNode[]
}) {
  const a = accent(tone)
  return (
    <div className={`mt-8 rounded-md px-5 py-5 ${a.soft}`}>
      {title && <p className={`text-[15px] font-medium ${tone === 'ninja' ? 'text-sumi' : 'text-brand-navy'}`}>{title}</p>}
      <ul className={`${title ? 'mt-3' : ''} space-y-2.5`}>
        {items.map((li, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-[1.8] text-[#333]">
            <span aria-hidden="true" className={`mt-[0.15em] inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border-2 bg-white text-[11px] font-bold ${tone === 'ninja' ? 'border-beni text-beni' : 'border-brand text-brand'}`}>✓</span>
            <span>{li}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DataTable({
  tone,
  caption,
  head,
  rows,
}: {
  tone: GuideTone
  caption: string
  head: string[]
  rows: string[][]
}) {
  const headClass = tone === 'ninja' ? 'bg-beni text-white' : 'bg-brand-navy text-white'
  // 英語ガイドでは、2列の表と、3〜4列でも中身が短い表は、スマホでも表のまま見せる（縦に積むと長くなりすぎる）
  const compact = tone === 'ninja' && (head.length <= 2 || (head.length <= 4 && rows.every((r) => r.every((c) => c.length <= (head.length === 3 ? 34 : 20)))))
  return (
    <div className="mt-8">
      <table className={`${compact ? 'guide-table-compact' : 'guide-table'} w-full border-collapse text-left text-[14.5px] leading-[1.75] ${tone === 'ninja' ? 'guide-table-ninja' : ''}`}>
        <caption className="mb-2 text-left text-[13px] font-medium text-[#555]">{caption}</caption>
        <thead>
          <tr className={headClass}>
            {head.map((h, i) => (
              <th key={i} scope="col" className="px-4 py-3 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className={r % 2 ? 'bg-[#f7f6f3]' : 'bg-white'}>
              {row.map((cell, k) =>
                k === 0 ? (
                  <th key={k} scope="row" data-label={head[0] ?? ''} className="px-4 py-3 font-medium text-[#222]">{cell}</th>
                ) : (
                  <td key={k} data-label={head[k] ?? ''} className="px-4 py-3 text-[#444]">{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function BulletList({ tone, items }: { tone: GuideTone; items: ReactNode[] }) {
  const a = accent(tone)
  return (
    <ul className={`mt-6 space-y-2.5 rounded-md px-5 py-4 ring-1 ring-[#eeeae4] ${tone === 'ninja' ? 'bg-[#fbfaf8]' : 'bg-[#fafbfc]'}`}>
      {items.map((li, i) => (
        <li key={i} className={`flex gap-3 text-[15.5px] leading-[1.9] text-[#333] ${tone === 'faise' ? 'tracking-[0.02em]' : ''}`}>
          <span aria-hidden="true" className={`mt-[0.85em] h-[6px] w-[6px] shrink-0 rounded-full ${a.dot}`} />
          <span>{li}</span>
        </li>
      ))}
    </ul>
  )
}

const CREDIT_LABEL = 'Wikimedia Commons'
const LICENSE_LABEL = 'CC BY-SA 3.0 de'

export function CreditText({ text, links }: { text: string; links: { label: string; href: string }[] }) {
  const marks = links.filter((m) => m.label && m.href)
  const out: ReactNode[] = []
  let rest = text
  let key = 0
  while (rest.length) {
    let best: { index: number; label: string; href: string } | null = null
    for (const mark of marks) {
      const index = rest.indexOf(mark.label)
      if (index >= 0 && (best === null || index < best.index)) best = { index, label: mark.label, href: mark.href }
    }
    if (!best) {
      out.push(rest)
      break
    }
    if (best.index > 0) out.push(rest.slice(0, best.index))
    out.push(
      <a key={key++} href={best.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[#ccc] underline-offset-2 hover:text-[#444]">
        {best.label}
      </a>,
    )
    rest = rest.slice(best.index + best.label.length)
  }
  return <>{out}</>
}

function creditNodes(text: string, creditUrl?: string, licenseUrl?: string): ReactNode[] {
  const links = [
    creditUrl ? { label: CREDIT_LABEL, href: creditUrl } : null,
    licenseUrl ? { label: LICENSE_LABEL, href: licenseUrl } : null,
  ].filter((m): m is { label: string; href: string } => m !== null)
  return [<CreditText key="credit" text={text} links={links} />]
}

export function ArticleImage({
  src,
  alt,
  caption,
  width = 1200,
  height = 800,
  creditText,
  creditUrl,
  licenseUrl,
}: {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
  creditText?: string
  creditUrl?: string
  licenseUrl?: string
}) {
  // 縦長の写真は欄いっぱいに広げず、中央に収める
  const narrow = height > width
  return (
    <figure className={narrow ? 'mx-auto mt-8 max-w-[480px]' : 'mt-8'}>
      {/* 幅と高さを指定して、読み込み前後で枠が動かないようにする */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="h-auto w-full rounded-md border border-[#eceae6]" />
      {(caption || creditText) && (
        <figcaption className="mt-2.5 text-[13px] leading-[1.7] text-[#666]">
          {caption}
          {creditText && (
            <span className="mt-0.5 block text-[12px] leading-[1.6] text-[#888]">{creditNodes(creditText, creditUrl, licenseUrl)}</span>
          )}
        </figcaption>
      )}
    </figure>
  )
}

export function ArticleCta({
  tone,
  kicker,
  title,
  body,
  primary,
  secondary,
  placement = 'article_end',
  ctaId = 'article_cta',
}: {
  tone: GuideTone
  kicker: string
  title: string
  body: string
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
  placement?: string
  ctaId?: string
}) {
  const dark = tone === 'ninja'
  const btn = `${dark ? '' : 'rounded-full'} bg-white px-6 py-3 text-[14px] font-medium transition-opacity hover:opacity-90 ${dark ? 'text-beni' : 'text-brand-navy'}`
  return (
    <aside className={`mt-12 overflow-hidden px-6 py-7 text-white md:px-8 ${dark ? 'bg-accent py-9' : 'rounded-md bg-gradient-to-br from-brand-navy to-brand'}`}>
      {kicker && <p className="font-inter text-[11px] font-medium tracking-[0.28em] text-white/75">{kicker}</p>}
      <p className="mt-2 text-[19px] font-medium leading-[1.55] md:text-[21px]">{title}</p>
      <p className="mt-3 text-[14.5px] leading-[1.85] text-white/88">{body}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <TrackedAnchor href={primary.href} ctaId={`${ctaId}_contact`} ctaText={primary.label} placement={placement} className={btn}>{primary.label}</TrackedAnchor>
        {secondary && (
          <TrackedAnchor href={secondary.href} ctaId={`${ctaId}_service`} ctaText={secondary.label} placement={placement} className={`${dark ? '' : 'rounded-full'} border border-white/60 px-6 py-3 text-[14px] font-medium text-white hover:bg-white/10`}>{secondary.label}</TrackedAnchor>
        )}
      </div>
    </aside>
  )
}

export function BackToTop({ href, label, className = 'bottom-5' }: { href: string; label: string; className?: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`fixed right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[18px] text-[#222] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition-colors hover:text-brand ${className}`}
    >
      <span aria-hidden="true">↑</span>
    </a>
  )
}

export function RelatedCards({
  title,
  tone = 'faise',
  items,
  footer,
}: {
  title: string
  tone?: GuideTone
  items: { href: string; category?: string; heading: string; cover: ReactNode }[]
  footer?: ReactNode
}) {
  const hover = tone === 'ninja' ? 'group-hover:text-beni' : 'group-hover:text-brand'
  const cat = tone === 'ninja'
    ? 'font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-beni'
    : 'text-[11.5px] font-medium text-brand'
  return (
    <div className="mx-auto mt-16 w-full max-w-[1000px] px-5 md:px-8">
      <p className={`text-[14px] font-medium tracking-[0.08em] ${tone === 'ninja' ? 'text-sumi' : 'text-brand-navy'}`}>{title}</p>
      <ul className="mt-4 grid gap-5 sm:grid-cols-2">
        {items.map((o) => (
          <li key={o.href}>
            <Link href={o.href} className={`group block h-full overflow-hidden ${tone === 'ninja' ? '' : 'rounded-md border border-[#e6e4df] bg-white transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(20,24,40,0.45)]'}`}>
              <div className="overflow-hidden">{o.cover}</div>
              <div className="p-4">
                {o.category && <p className={cat}>{o.category}</p>}
                <p className={`mt-1.5 text-[15.5px] font-medium leading-[1.6] ${hover}`}>{o.heading}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {footer && <div className="mt-6 text-[13.5px] leading-[1.9] text-[#555]">{footer}</div>}
    </div>
  )
}
