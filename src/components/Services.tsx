'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { trackCtaClick } from '@/lib/analytics'
import { useLanguage, type Lang } from '@/lib/language'
import { phases, services, type Service } from '@/lib/services'
import { Label, Reveal, container } from './ui'

// トップの「サービス」。
// PC：サービスの一覧表。各サービスがどの段階（考える・つくる・届ける・伸ばす）を担うかを横棒で見せる。
// スマホ：横にスワイプするカード（縦に長くしない）。

const faqs: Record<Lang, string[]> = {
  ja: [
    'インフルエンサーを活用したいが、誰を起用すべきか分からない',
    '広告のCPAが上がり続けている',
    'SNSや動画は出しているが、予約や購入につながらない',
    '新規事業や新店舗の認知を広げたい',
  ],
  en: [
    'I want to use influencers, but I don’t know who to cast.',
    'My ad CPA keeps rising.',
    'We post on social and video, but it doesn’t lead to bookings or purchases.',
    'I want to build awareness for a new business or a new store.',
  ],
}

const t = {
  h2: { ja: ['戦略から実行まで、', '一つのチームで。'], en: ['From strategy to execution,', 'with one team.'] },
  lead: {
    ja: '考えて、つくって、届けて、数字を見て伸ばす。Faiseは、そのすべてを一つのチームで担当します。必要なサービスだけのご依頼も可能です。',
    en: 'Plan, create, deliver, then grow with the numbers. Faise handles it all as one team — or just the services you need.',
  },
  more: { ja: '詳しく', en: 'More' },
  swipe: { ja: '横にスワイプ', en: 'Swipe' },
  cta: {
    title: { ja: 'どこから始めるか、一緒に考えます。', en: 'Not sure where to start? Let’s work it out together.' },
    button: { ja: '相談する', en: 'Talk to us' },
  },
  faq: { ja: 'このようなご相談をいただいています', en: 'Topics clients bring to us' },
  jl: {
    label: { ja: 'New — Japan Launch', en: 'New — Japan Launch' },
    title: { ja: '海外ブランドの日本上陸支援', en: 'Bring your product to Japan' },
    body: {
      ja: '海外ブランドの日本展開を、ローカライズからインフルエンサー施策、販売拡大までマーケティングで支えます。',
      en: 'We help overseas brands grow in Japan — localization, influencer promotion and sales expansion.',
    },
    cta: { ja: '詳しく見る', en: 'Learn more' },
  },
}

const phaseIndex = (s: Service) => s.phases.map((id) => phases.findIndex((p) => p.id === id))

// 4段階のうち担当する範囲を横棒で示す
function PhaseBar({ s, compact = false }: { s: Service; compact?: boolean }) {
  const idx = phaseIndex(s)
  const start = Math.min(...idx)
  const span = Math.max(...idx) - start + 1
  return (
    <div className="relative grid grid-cols-4">
      {phases.map((p) => (
        <span key={p.id} aria-hidden="true" className={`border-l border-dashed border-[#dfe2e8] first:border-l-0 ${compact ? 'h-2' : 'h-3'}`} />
      ))}
      <span
        className={`absolute inset-y-0 rounded-full bg-brand ${compact ? '' : 'shadow-[0_6px_14px_-8px_rgba(37,99,214,0.9)]'}`}
        style={{ left: `calc(${(start / 4) * 100}% + 4px)`, width: `calc(${(span / 4) * 100}% - 8px)` }}
      />
    </div>
  )
}

function MobileCarousel({ lang, localize }: { lang: Lang; localize: (h: string) => string }) {
  const ref = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1
      setActive(Math.min(services.length - 1, Math.round(el.scrollLeft / (w + 12))))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const go = (i: number) => {
    const el = ref.current
    const card = el?.children[i] as HTMLElement | undefined
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  return (
    <div className="lg:hidden">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-inter text-[12px] tracking-[0.2em] text-[#999]">
          <span className="text-[#111]">{String(active + 1).padStart(2, '0')}</span> / {String(services.length).padStart(2, '0')}
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label={lang === 'ja' ? '前へ' : 'Previous'} onClick={() => go(Math.max(0, active - 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dcdcd8] text-[#333] disabled:opacity-30" disabled={active === 0}>
            ←
          </button>
          <button type="button" aria-label={lang === 'ja' ? '次へ' : 'Next'} onClick={() => go(Math.min(services.length - 1, active + 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dcdcd8] text-[#333] disabled:opacity-30" disabled={active === services.length - 1}>
            →
          </button>
        </div>
      </div>

      <ul
        ref={ref}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-2 md:scroll-px-10 [scrollbar-width:none] md:-mx-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s) => (
          <li key={s.slug} className="w-[84%] shrink-0 snap-start sm:w-[60%] md:w-[46%]">
            <Link href={localize(`/services/${s.slug}`)} className="block h-full overflow-hidden bg-[#f6f5f2]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={`/images/redesign/${s.img}.jpg`} alt={s.alt[lang]} width={1400} height={933} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <p className="font-inter text-[12px] tracking-[0.18em] text-[#999]">{s.num}</p>
                <h3 className="mt-1 text-[21px] font-medium leading-[1.45] tracking-[0.04em] text-[#111]">{s.title[lang]}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.8] text-[#555]">{s.catch[lang]}</p>

                <div className="mt-4">
                  <div className="mb-1.5 grid grid-cols-4 text-center text-[10.5px] tracking-[0.04em] text-[#999]">
                    {phases.map((p) => (
                      <span key={p.id} className={s.phases.includes(p.id) ? 'font-medium text-brand' : ''}>{p.label[lang]}</span>
                    ))}
                  </div>
                  <PhaseBar s={s} compact />
                </div>

                <ul className="mt-4 space-y-1 border-t border-[#e6e4de] pt-4">
                  {s.items[lang].map((it) => (
                    <li key={it} className="text-[13.5px] leading-[1.75] text-[#333]">— {it}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[13px] font-medium text-brand">{t.more[lang]} →</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
        {services.map((s, i) => (
          <span key={s.slug} className={`h-[3px] rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-brand' : 'w-3 bg-[#d9d9d5]'}`} />
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  const { lang, localize } = useLanguage()

  return (
    <section id="service" className="border-t border-[#ecebe7] bg-white py-16 md:py-28">
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <Reveal>
            <Label>Our Services</Label>
            <h2 className="mt-6 text-[clamp(26px,3vw,42px)] font-medium leading-[1.5] tracking-[0.02em] text-[#111]">
              {t.h2[lang][0]}
              <br />
              {t.h2[lang][1]}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[15px] leading-[2.05] tracking-[0.03em] text-[#555] lg:pb-2">{t.lead[lang]}</p>
          </Reveal>
        </div>

        <div className="mt-10 md:mt-16">
          <MobileCarousel lang={lang} localize={localize} />

          {/* PC：サービス一覧 */}
          <Reveal className="hidden lg:block">
            <div className="grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_44px] xl:grid-cols-[150px_390px_minmax(0,1fr)_44px] items-end gap-x-10 border-b border-[#111] pb-4">
              <span />
              <p className="font-inter text-[11px] tracking-[0.24em] text-[#999]">SERVICE</p>
              <div className="grid grid-cols-4">
                {phases.map((p) => (
                  <div key={p.id} className="text-center">
                    <p className="font-inter text-[10px] tracking-[0.24em] text-[#aaa]">{p.en}</p>
                    <p className="mt-1 text-[15px] font-medium tracking-[0.08em] text-[#111]">{p.label[lang]}</p>
                  </div>
                ))}
              </div>
              <span />
            </div>

            <ul>
              {services.map((s) => (
                <li key={s.slug} className="border-b border-[#e6e4de]">
                  <Link
                    href={localize(`/services/${s.slug}`)}
                    className="group grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_44px] xl:grid-cols-[150px_390px_minmax(0,1fr)_44px] items-center gap-x-10 py-7 transition-colors duration-300 hover:bg-[#f7f8fb]"
                  >
                    <div className="aspect-[3/2] overflow-hidden bg-[#f1f0ec]">
                      <img
                        src={`/images/redesign/${s.img}.jpg`}
                        alt={s.alt[lang]}
                        width={1400}
                        height={933}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover grayscale-[35%] transition duration-500 group-hover:scale-[1.05] group-hover:grayscale-0"
                      />
                    </div>

                    <div>
                      <p className="flex items-baseline gap-3">
                        <span className="font-inter text-[13px] tracking-[0.12em] text-[#aaa]">{s.num}</span>
                        <span className="whitespace-nowrap text-[22px] xl:text-[24px] font-medium leading-[1.4] tracking-[0.04em] text-[#111] transition-colors group-hover:text-brand">{s.title[lang]}</span>
                      </p>
                      <p className="mt-2 pl-[34px] text-[14px] leading-[1.8] tracking-[0.03em] text-[#666]">{s.catch[lang]}</p>
                    </div>

                    <div>
                      <PhaseBar s={s} />
                      <ul className="mt-4 grid gap-x-5 gap-y-1 xl:grid-cols-2">
                        {s.items[lang].map((it) => (
                          <li key={it} className="text-[13px] leading-[1.8] tracking-[0.02em] text-[#555]">— {it}</li>
                        ))}
                      </ul>
                    </div>

                    <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d6d2] text-[#333] transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* 相談・よくあるご相談 */}
        <Reveal className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="text-[20px] md:text-[24px] font-medium leading-[1.6] tracking-[0.04em] text-[#111]">{t.cta.title[lang]}</p>
            <a
              href="#contact-form"
              onClick={() => trackCtaClick({ cta_id: 'services_contact', cta_text: t.cta.button[lang], page_path: window.location.pathname, placement: 'services' })}
              className="group mt-6 inline-flex items-center gap-3 border-b border-[#111] pb-1.5 text-[15px] font-medium tracking-[0.06em] text-[#111] transition-colors hover:border-brand hover:text-brand"
            >
              {t.cta.button[lang]}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div>
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#888]">{t.faq[lang]}</p>
            <ul className="mt-4 divide-y divide-[#ecebe7] border-y border-[#ecebe7]">
              {faqs[lang].map((faq) => (
                <li key={faq} className="py-3 text-[14.5px] md:text-[14px] leading-[1.8] tracking-[0.02em] text-[#333]">
                  「{faq}」
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Japan Launch の案内は英語サイトのみ（日本語サイトには出さない） */}
        {lang === 'en' && (
          <Reveal className="mt-12">
            <Link
              href={localize('/japan-launch')}
              className="group flex flex-col gap-5 border border-[#111] px-6 py-7 md:flex-row md:items-center md:justify-between md:px-10 md:py-9"
            >
              <div>
                <p className="font-inter text-[11px] font-medium uppercase tracking-[0.26em] text-brand">{t.jl.label[lang]}</p>
                <p className="mt-2 text-[19px] md:text-[22px] font-medium leading-[1.55] tracking-[0.03em]">{t.jl.title[lang]}</p>
                <p className="mt-2 text-[14px] leading-[1.9] tracking-[0.03em] text-[#555]">{t.jl.body[lang]}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start text-[14px] font-medium md:self-auto">
                {t.jl.cta[lang]}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}
