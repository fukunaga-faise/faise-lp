import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { caseDetails, serviceDetails, INFLUENCER_PATH } from '@/lib/ninja-detail'
import { container } from './ui'

// 1テーマ1ページの下層ページ（サービス別・事例別・代表・評判・資料）で使う、読みやすさ重視の部品。

export const prose = 'mx-auto w-full max-w-[880px] px-5 md:px-10'

export function Block({ id, title, children, tint = false }: { id?: string; title: string; children: React.ReactNode; tint?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-20 py-14 md:py-20 ${tint ? 'bg-washi' : 'bg-white'}`}>
      <div className={prose}>
        <h2 className="font-mincho text-[clamp(24px,4.6vw,34px)] font-bold leading-[1.3] text-sumi">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}

export function Answer({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white pt-14 md:pt-20">
      <div className={prose}>
        <p className="rounded-2xl border-2 border-sumi bg-washi p-6 text-[17px] font-medium leading-[1.85] text-sumi md:p-8 md:text-[18px]">{children}</p>
      </div>
    </section>
  )
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3 rounded-xl border border-sumi/15 bg-white p-4 text-[15px] leading-[1.6] text-[#333]">
          <Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-[0.15em] shrink-0 text-beni" />
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="space-y-4">
      {items.map((s, i) => (
        <li key={s.title} className="flex gap-4 rounded-xl border-2 border-sumi bg-white p-5">
          <span className="font-display text-[28px] leading-none text-shu">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="font-mincho text-[18px] font-bold">{s.title}</h3>
            <p className="mt-1.5 text-[15px] leading-[1.75] text-[#444]">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className={`grid gap-3 ${items.length > 3 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'}`}>
      {items.map((s) => (
        <li key={s.label} className="rounded-xl border-2 border-sumi bg-white px-3 py-5 text-center">
          <p className="font-display text-[32px] leading-none text-shu">{s.value}</p>
          <p className="mt-2 text-[13px] leading-[1.45] text-[#555]">{s.label}</p>
        </li>
      ))}
    </ul>
  )
}

export function LinkCards({ items }: { items: { title: string; body?: string; href: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="group flex h-full flex-col rounded-xl border-2 border-sumi bg-white p-5 transition-transform hover:-translate-y-1">
            <span className="font-mincho text-[17px] font-bold leading-[1.4] group-hover:text-beni">{l.title}</span>
            {l.body && <span className="mt-2 text-[14px] leading-[1.65] text-[#555]">{l.body}</span>}
            <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13px] font-bold text-beni">
              Read more <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

// サービス別ページの一覧（インフルエンサーを含む6ページ）
export const allServiceLinks = [
  { title: 'Influencer marketing in Japan', body: '1,000+ Japanese creators on Instagram, TikTok, YouTube and X.', href: INFLUENCER_PATH },
  ...serviceDetails.map((s) => ({ title: s.h1.split(':')[0], body: s.description.split('. ')[0] + '.', href: s.path })),
]

export function ServiceIndex({ title = 'Our services, one page each', exclude }: { title?: string; exclude?: string }) {
  return (
    <section className="bg-washi bg-seigaiha py-14 md:py-20">
      <div className={container}>
        <h2 className="text-center font-mincho text-[clamp(24px,4.6vw,34px)] font-bold">{title}</h2>
        <div className="mx-auto mt-8 max-w-[1000px]">
          <LinkCards items={allServiceLinks.filter((l) => l.href !== exclude)} />
        </div>
      </div>
    </section>
  )
}

export function CaseIndex({ exclude }: { exclude?: string }) {
  const items = [
    { title: 'Cyspera (skincare, Switzerland): 10,000+ units in three months', href: '/en/launch-ninja/case-studies/cyspera' },
    ...caseDetails.map((d) => ({ title: d.c.title, href: d.path })),
  ].filter((i) => i.href !== exclude)
  return <LinkCards items={items} />
}
