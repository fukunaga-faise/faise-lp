'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { useLanguage, type Lang } from '@/lib/language'
import { phases, services } from '@/lib/services'
import { Label, Reveal, container } from './ui'

// トップの「サービス」。上段：戦略から実行・改善までの流れ（考える→つくる→届ける→伸ばす）に5つのサービスを配置。
// 下段：5つのサービスの詳細カード（何をするか・具体的にやること・こんなときに）。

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
    ja: ['戦略・コンセプト設計、広告制作、インフルエンサーマーケティング、SNS運用、広告運用。', '5つのサービスを、事業の課題やフェーズに合わせて組み合わせてご提供します。'],
    en: ['Strategy and concept design, ad creative, influencer marketing, social media and ad operations.', 'We combine five services to fit your challenges and stage.'],
  },
  flowNote: { ja: '必要なサービスだけのご依頼も可能です', en: 'You can also ask for just the services you need' },
  itemsLabel: { ja: '具体的にやること', en: 'What we do' },
  whenLabel: { ja: 'こんなときに', en: 'When you need it' },
  more: { ja: '詳しく見る', en: 'Learn more' },
  cta: {
    title: { ja: 'どこから始めるか、\n一緒に考えます。', en: 'Not sure where to start?\nLet’s work it out together.' },
    body: {
      ja: 'すべてをまとめてでも、1つのサービスだけでも。課題をお聞きして、必要な組み合わせをご提案します。',
      en: 'All five, or just one. Tell us your challenge and we’ll suggest the right combination.',
    },
    button: { ja: '無料で相談する', en: 'Talk to us' },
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

const phaseLabel = (id: string, lang: Lang) => phases.find((p) => p.id === id)!.label[lang]

function FlowArrow() {
  return (
    <span aria-hidden="true" className="hidden items-center justify-center text-brand/50 md:flex">
      <svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  )
}

export default function Services() {
  const { lang, localize } = useLanguage()

  return (
    <section id="service" className="border-t border-[#ecebe7] bg-white py-14 md:py-28">
      <div className={container}>
        <Reveal className="max-w-3xl">
          <Label>Our Services</Label>
          <h2 className="mt-6 text-[clamp(24px,2.6vw,38px)] font-medium leading-[1.55] tracking-[0.02em] text-[#111]">
            {t.h2[lang][0]}
            <br />
            {t.h2[lang][1]}
          </h2>
          <p className="mt-6 text-[14.5px] md:text-[15px] leading-[2] tracking-[0.03em] text-[#555]">
            {t.lead[lang][0]}
            <br className="hidden md:block" />
            {t.lead[lang][1]}
          </p>
        </Reveal>

        {/* 流れ：考える → つくる → 届ける → 伸ばす */}
        <Reveal className="mt-10 md:mt-14">
          <ol className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:gap-2">
            {phases.map((p, i) => {
              const list = services.filter((s) => s.phase === p.id)
              return (
                <Fragment key={p.id}>
                  <li className="flex flex-col overflow-hidden rounded-md border border-[#e3e8f2] bg-[#f7faff]">
                    <div className="bg-brand-navy px-4 py-3 text-white">
                      <p className="font-inter text-[10.5px] font-medium tracking-[0.24em] text-brand-sky">STEP {i + 1}</p>
                      <p className="mt-0.5 text-[17px] md:text-[19px] font-medium tracking-[0.06em]">{p.label[lang]}</p>
                      <p className="mt-1 text-[11.5px] md:text-[12px] leading-snug text-white/70">{p.desc[lang]}</p>
                    </div>
                    <ul className="flex flex-1 flex-col gap-2 p-3">
                      {list.map((s) => (
                        <li key={s.slug}>
                          <a
                            href={`#svc-${s.slug}`}
                            className="group flex items-center gap-2.5 rounded-md bg-white px-3 py-2.5 ring-1 ring-[#e3e8f2] transition-colors hover:ring-brand"
                          >
                            <span className="font-inter text-[12px] font-medium text-brand">{s.num}</span>
                            <span className="text-[13px] md:text-[14px] font-medium leading-snug text-[#222] group-hover:text-brand">{s.short[lang]}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                  {i < phases.length - 1 && <FlowArrow />}
                </Fragment>
              )
            })}
          </ol>
          <div className="mt-3 flex flex-col items-start gap-1.5 md:flex-row md:items-center md:justify-between">
            <p className="flex items-center gap-2 text-[12.5px] tracking-[0.03em] text-[#666]">
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" className="text-brand"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {lang === 'ja' ? '「伸ばす」の結果をもとに、戦略から見直して繰り返します' : 'Results from “Grow” feed back into the next plan'}
            </p>
            <p className="text-[12.5px] font-medium tracking-[0.03em] text-brand">{t.flowNote[lang]}</p>
          </div>
        </Reveal>

        {/* 5つのサービス */}
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-x-8">
          {services.map((s, i) => (
            <li key={s.slug} id={`svc-${s.slug}`} className="group scroll-mt-28">
              <Reveal delay={(i % 3) * 0.08} className="flex h-full flex-col">
                <Link href={localize(`/services/${s.slug}`)} className="relative block aspect-[16/10] overflow-hidden bg-[#f1f0ec]">
                  <span className="absolute bottom-0 left-0 z-10 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-brand-sky to-brand transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-medium tracking-[0.06em] text-brand-navy shadow-sm">
                    {phaseLabel(s.phase, lang)}
                  </span>
                  <img
                    src={`/images/redesign/${s.img}.jpg`}
                    alt={s.alt[lang]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </Link>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="font-inter text-[14px] font-medium tracking-[0.1em] text-brand-gradient">{s.num}</span>
                  <h3 className="text-[19px] md:text-[20px] font-medium leading-[1.5] tracking-[0.04em] text-[#111] transition-colors duration-300 group-hover:text-brand">
                    {s.title[lang]}
                  </h3>
                </div>
                <p className="mt-2 text-[14.5px] font-medium leading-[1.7] tracking-[0.03em] text-brand">{s.catch[lang]}</p>

                <div className="mt-5 rounded-md bg-[#f7f8fa] px-4 py-4">
                  <p className="text-[11.5px] font-medium tracking-[0.12em] text-[#777]">{t.itemsLabel[lang]}</p>
                  <ul className="mt-2.5 space-y-1.5">
                    {s.items[lang].map((item) => (
                      <li key={item} className="flex gap-2.5 text-[14px] md:text-[13.5px] leading-[1.75] tracking-[0.02em] text-[#222]">
                        <span aria-hidden="true" className="mt-[0.3em] inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-sky to-brand text-[9px] font-bold text-white">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <p className="text-[11.5px] font-medium tracking-[0.12em] text-[#777]">{t.whenLabel[lang]}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {s.when[lang].map((w) => (
                      <li key={w} className="rounded-full border border-brand/25 bg-white px-3 py-1 text-[12.5px] leading-[1.5] text-[#333]">{w}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6">
                  <Link
                    href={localize(`/services/${s.slug}`)}
                    className="group/link inline-flex items-center gap-2 text-[14px] md:text-[13.5px] font-medium tracking-[0.04em] text-brand transition-colors duration-300 hover:text-brand-navy"
                  >
                    <span className="border-b border-brand/40 pb-0.5 group-hover/link:border-brand-navy">{t.more[lang]}</span>
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                  </Link>
                </div>
              </Reveal>
            </li>
          ))}

          {/* 6枠目：相談 */}
          <li>
            <Reveal delay={0.16} className="h-full">
              <div className="flex h-full min-h-[320px] flex-col justify-between rounded-md bg-gradient-to-br from-brand-navy via-[#1d2f8f] to-brand p-7 text-white md:p-8">
                <div>
                  <p className="font-inter text-[11px] font-medium tracking-[0.26em] text-brand-sky">CONSULTATION</p>
                  <p className="mt-4 whitespace-pre-line text-[21px] md:text-[23px] font-medium leading-[1.6] tracking-[0.04em]">{t.cta.title[lang]}</p>
                  <p className="mt-4 text-[14px] leading-[1.95] tracking-[0.03em] text-white/85">{t.cta.body[lang]}</p>
                </div>
                <a
                  href="#contact-form"
                  className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[14px] font-medium tracking-[0.04em] text-brand-navy transition-opacity hover:opacity-90"
                >
                  {t.cta.button[lang]}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </li>
        </ul>

        {/* Japan Launch の案内は英語サイトのみ（日本語サイトには出さない） */}
        {lang === 'en' && (
        <Reveal className="mt-14 md:mt-16">
          <Link
            href={localize('/japan-launch')}
            className="group relative flex flex-col gap-5 overflow-hidden rounded-sm bg-gradient-to-br from-brand-sky via-brand to-brand-navy px-6 py-7 text-white md:flex-row md:items-center md:justify-between md:px-10 md:py-9"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-white/15 opacity-0 group-hover:opacity-100 group-hover:[animation:faiseShine_.9s_ease]" />
            <div>
              <p className="font-inter text-[11px] font-medium uppercase tracking-[0.26em] text-white/80">{t.jl.label[lang]}</p>
              <p className="mt-2 text-[19px] md:text-[22px] font-medium leading-[1.55] tracking-[0.03em]">{t.jl.title[lang]}</p>
              <p className="mt-2 text-[14px] leading-[1.9] tracking-[0.03em] text-white/85">{t.jl.body[lang]}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[13px] font-bold tracking-[0.06em] text-brand-navy md:self-auto">
              {t.jl.cta[lang]}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </Reveal>
        )}

        <Reveal className="mt-14 border-t border-[#ecebe7] pt-9 md:mt-16 md:pt-11">
          <p className="text-[13.5px] md:text-[13px] font-medium tracking-[0.06em] text-brand">{t.faq[lang]}</p>
          <ul className="mt-4 grid gap-2.5 md:grid-cols-2 md:gap-x-10">
            {faqs[lang].map((faq) => (
              <li key={faq} className="border-l-2 border-brand-sky/50 pl-4 text-[14.5px] md:text-[13.5px] leading-[1.8] tracking-[0.02em] text-[#333]">
                {faq}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
