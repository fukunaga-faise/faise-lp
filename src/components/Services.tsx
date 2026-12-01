'use client'

import Link from 'next/link'
import { useLanguage, type Lang } from '@/lib/language'
import { phases, services } from '@/lib/services'
import { Label, Reveal, container } from './ui'

// トップの「サービス」。
// 見出しの横に4段階（考える→つくる→届ける→伸ばす）の見取り図、その下に段階ごとのタイムラインでサービスを紹介する。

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
    ja: '戦略・コンセプト設計、広告制作、インフルエンサーマーケティング、SNS運用、広告運用。5つのサービスを、事業の課題やフェーズに合わせて組み合わせてご提供します。',
    en: 'Strategy and concept design, ad creative, influencer marketing, social media and ad operations — five services we combine to fit your challenges and stage.',
  },
  flowNote: { ja: '必要なサービスだけのご依頼も可能です', en: 'You can also ask for just the services you need' },
  whenLabel: { ja: 'こんなときに', en: 'When you need it' },
  more: { ja: '詳しく見る', en: 'Learn more' },
  cta: {
    title: { ja: 'どこから始めるか、一緒に考えます。', en: 'Not sure where to start? Let’s work it out together.' },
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

const two = (n: number) => String(n).padStart(2, '0')

function Check() {
  return (
    <span aria-hidden="true" className="mt-[0.28em] inline-flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
      <svg width="10" height="10" viewBox="0 0 24 24">
        <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

export default function Services() {
  const { lang, localize } = useLanguage()

  return (
    <section id="service" className="border-t border-[#ecebe7] bg-white py-16 md:py-28">
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <Reveal>
            <Label>Our Services</Label>
            <h2 className="mt-6 text-[clamp(26px,3vw,42px)] font-medium leading-[1.5] tracking-[0.02em] text-[#111]">
              {t.h2[lang][0]}
              <br />
              {t.h2[lang][1]}
            </h2>
            <p className="mt-6 max-w-[560px] text-[15px] leading-[2] tracking-[0.03em] text-[#555]">{t.lead[lang]}</p>
          </Reveal>

          {/* 4段階の見取り図（押すと各段階へ移動） */}
          <Reveal delay={0.1}>
            <ol className="relative grid grid-cols-4">
              <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[22px] h-px bg-gradient-to-r from-brand-sky to-brand" />
              {phases.map((p, i) => (
                <li key={p.id} className="relative flex justify-center">
                  <a href={`#phase-${p.id}`} className="group flex flex-col items-center text-center">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-brand/30 bg-white font-inter text-[13px] font-medium text-brand transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      {two(i + 1)}
                    </span>
                    <span className="mt-3 text-[15px] md:text-[17px] font-medium tracking-[0.06em] text-[#111] transition-colors group-hover:text-brand">{p.label[lang]}</span>
                    <span className="mt-1 font-inter text-[10px] tracking-[0.22em] text-[#999]">{p.en}</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-center text-[12.5px] tracking-[0.04em] text-[#777]">{t.flowNote[lang]}</p>
          </Reveal>
        </div>

        {/* 段階ごとのサービス */}
        <ol className="mt-16 md:mt-24">
          {phases.map((p, i) => {
            const list = services.filter((s) => s.phase === p.id)
            const last = i === phases.length - 1
            return (
              <li
                key={p.id}
                id={`phase-${p.id}`}
                className={`relative grid scroll-mt-28 gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12 ${last ? '' : 'pb-14 md:pb-20'}`}
              >
                {!last && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[21px] top-[56px] hidden w-px bg-gradient-to-b from-brand/40 to-brand/10 lg:block" />
                )}

                <div className="lg:sticky lg:top-28 lg:self-start">
                  <Reveal>
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-sky to-brand font-inter text-[14px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(37,99,214,0.8)]">
                        {two(i + 1)}
                      </span>
                      <div>
                        <p className="pt-0.5 font-inter text-[11px] font-medium tracking-[0.26em] text-brand">STEP {i + 1} — {p.en}</p>
                        <p className="mt-1 text-[24px] md:text-[28px] font-medium leading-tight tracking-[0.06em] text-[#111]">{p.label[lang]}</p>
                        <p className="mt-2 text-[13.5px] leading-[1.8] tracking-[0.03em] text-[#666]">{p.desc[lang]}</p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                <div className="space-y-6">
                  {list.map((s) => (
                    <Reveal key={s.slug}>
                      <article
                        id={`svc-${s.slug}`}
                        className="group grid scroll-mt-28 overflow-hidden rounded-xl border border-[#e8eaf0] bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(20,24,92,0.35)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                      >
                        <Link
                          href={localize(`/services/${s.slug}`)}
                          className="relative block aspect-[16/10] overflow-hidden bg-[#f1f0ec] md:aspect-auto md:min-h-[300px]"
                        >
                          <img
                            src={`/images/redesign/${s.img}.jpg`}
                            alt={s.alt[lang]}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
                          <span className="absolute bottom-3 left-4 font-inter text-[40px] font-light leading-none text-white">{s.num}</span>
                        </Link>

                        <div className="flex flex-col p-6 md:p-8 lg:p-10">
                          <h3 className="text-[21px] md:text-[24px] font-medium leading-[1.45] tracking-[0.04em] text-[#111] transition-colors group-hover:text-brand">
                            {s.title[lang]}
                          </h3>
                          <p className="mt-2 text-[15px] font-medium leading-[1.7] tracking-[0.03em] text-brand">{s.catch[lang]}</p>

                          <ul className="mt-6 space-y-2.5">
                            {s.items[lang].map((item) => (
                              <li key={item} className="flex gap-2.5 text-[14.5px] leading-[1.7] tracking-[0.02em] text-[#222]">
                                <Check />
                                {item}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-6 border-t border-[#eef0f4] pt-5">
                            <p className="text-[12px] font-medium tracking-[0.12em] text-[#888]">{t.whenLabel[lang]}</p>
                            <ul className="mt-1.5 space-y-0.5">
                              {s.when[lang].map((w) => (
                                <li key={w} className="text-[14px] leading-[1.85] tracking-[0.02em] text-[#444]">「{w}」</li>
                              ))}
                            </ul>
                          </div>

                          <Link
                            href={localize(`/services/${s.slug}`)}
                            className="group/link mt-6 inline-flex items-center gap-2 self-start text-[14px] font-medium tracking-[0.04em] text-brand transition-colors hover:text-brand-navy md:mt-auto md:pt-6"
                          >
                            <span className="border-b border-brand/40 pb-0.5 group-hover/link:border-brand-navy">{t.more[lang]}</span>
                            <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                          </Link>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </li>
            )
          })}
        </ol>

        {/* 相談 */}
        <Reveal className="mt-16 md:mt-24">
          <div className="relative flex flex-col gap-7 overflow-hidden rounded-xl bg-gradient-to-br from-brand-navy via-[#1d2f8f] to-brand px-7 py-9 text-white md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
            <span aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
            <div className="relative">
              <p className="font-inter text-[11px] font-medium tracking-[0.26em] text-brand-sky">CONSULTATION</p>
              <p className="mt-3 text-[22px] md:text-[26px] font-medium leading-[1.55] tracking-[0.04em]">{t.cta.title[lang]}</p>
              <p className="mt-3 max-w-[560px] text-[14.5px] leading-[1.95] tracking-[0.03em] text-white/85">{t.cta.body[lang]}</p>
            </div>
            <a
              href="#contact-form"
              className="relative inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-8 py-4 text-[15px] font-medium tracking-[0.04em] text-brand-navy transition-transform duration-300 hover:-translate-y-0.5 md:self-auto"
            >
              {t.cta.button[lang]}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        {/* Japan Launch の案内は英語サイトのみ（日本語サイトには出さない） */}
        {lang === 'en' && (
          <Reveal className="mt-10">
            <Link
              href={localize('/japan-launch')}
              className="group relative flex flex-col gap-5 overflow-hidden rounded-xl bg-gradient-to-br from-brand-sky via-brand to-brand-navy px-6 py-7 text-white md:flex-row md:items-center md:justify-between md:px-10 md:py-9"
            >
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

        <Reveal className="mt-14 md:mt-16">
          <p className="text-[13px] font-medium tracking-[0.06em] text-brand">{t.faq[lang]}</p>
          <ul className="mt-4 grid gap-2.5 md:grid-cols-2 md:gap-x-10">
            {faqs[lang].map((faq) => (
              <li key={faq} className="border-l-2 border-brand-sky/50 pl-4 text-[14.5px] md:text-[14px] leading-[1.8] tracking-[0.02em] text-[#333]">
                {faq}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
