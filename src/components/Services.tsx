'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { trackCtaClick } from '@/lib/analytics'
import { useLanguage, type Lang } from '@/lib/language'
import { services, type Service } from '@/lib/services'
import { Reveal, container } from './ui'

// トップの「サービス」。
// 中央寄せの大きな英字見出し → 説明文 → 写真つきの大きなサービスカード、という雑誌的な構図。
// カードは「写真」と「下に少しずらして重ねた淡色パネル（番号・サービス名・説明・矢印）」の2層。
// PC：2列で、右列を少し下げて互い違いに並べる。最後のマスは相談カード。
// スマホ：同じカードを横スワイプで1枚ずつ見せる（縦に長くしない）。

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
  sub: { ja: 'Faiseが提供するサービス', en: 'What Faise does' },
  lead: {
    ja: ['戦略づくりから、広告・インフルエンサー・SNSの実行まで。', '必要なところだけでも、まとめてでも、一つのチームで支援します。'],
    en: ['From strategy to ads, influencers and social media —', 'one team for all of it, or just the part you need.'],
  },
  swipe: { ja: '横にスワイプ', en: 'Swipe' },
  cta: {
    label: { ja: 'ご相談', en: 'Contact' },
    title: { ja: '何を頼むか、決まっていなくても大丈夫です。', en: 'You don’t need to know what to ask for yet.' },
    body: {
      ja: '目的やご予算、いま困っていることを伺い、5つのサービスから必要なものだけを組み合わせてご提案します。一つのサービスからでも始められます。',
      en: 'Tell us your goal, budget and what isn’t working. We’ll suggest only the services you need — starting with just one is fine.',
    },
    button: { ja: 'まずは相談する', en: 'Talk to us' },
  },
  faq: { ja: 'このようなご相談をいただいています', en: 'Topics clients bring to us' },
  jl: {
    label: { ja: 'New — Japan Launch', en: 'New — Japan Launch' },
    title: { ja: '海外ブランドの日本マーケティング支援', en: 'Bring your product to Japan' },
    body: {
      ja: '海外ブランドの日本展開を、ローカライズからインフルエンサー施策、販売拡大までマーケティングで支えます。',
      en: 'We help overseas brands grow in Japan — localization, influencer promotion and sales expansion.',
    },
    cta: { ja: '詳しく見る', en: 'Learn more' },
  },
}

function Arrow({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1 md:h-12 md:w-12 ${
        light ? 'bg-white text-brand-navy group-hover:bg-brand-sky group-hover:text-white' : 'bg-brand-navy text-white group-hover:bg-brand'
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

// 写真＋重ねたパネルのカード。カード全体が詳細ページへのリンク。
function ServiceCard({ s, lang, href }: { s: Service; lang: Lang; href: string }) {
  return (
    <Link href={href} className="group relative block h-full pb-2">
      <div className="relative mr-4 aspect-[16/10] overflow-hidden bg-[#eef1f6] md:mr-12">
        <img
          src={`/images/redesign/${s.img}.jpg`}
          alt={s.alt[lang]}
          width={1400}
          height={933}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="relative -mt-8 ml-4 bg-brand-tint px-5 pb-6 pt-6 transition-colors duration-300 group-hover:bg-[#e8f0fb] md:-mt-16 md:ml-12 md:px-8 md:pb-8 md:pt-8">
        <span aria-hidden="true" className="absolute left-0 top-0 h-[3px] w-14 bg-gradient-to-r from-brand-sky to-brand" />
        <div className="flex items-start gap-3 md:gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="flex items-baseline gap-3">
              <span className="font-inter text-[24px] font-semibold leading-none text-brand-sky md:text-[32px]">{s.num}</span>
              <span className="text-[17px] font-bold leading-[1.45] tracking-[0.03em] text-[#111] transition-colors group-hover:text-brand md:text-[22px]">
                {s.title[lang]}
              </span>
            </h3>
            <p className="mt-3 text-[14px] leading-[1.85] tracking-[0.03em] text-[#555] md:text-[14.5px]">{s.catch[lang]}</p>
            <p className="mt-3 text-[12.5px] leading-[1.8] tracking-[0.02em] text-[#7a8090]">{s.items[lang].join(' ／ ')}</p>
          </div>
          <div className="self-end">
            <Arrow />
          </div>
        </div>
      </div>
    </Link>
  )
}

// 相談カード：サービスカードと同じ「写真＋重ねたパネル」で、パネルだけ紺にして区別する。
function ContactCard({ lang, onClick }: { lang: Lang; onClick: () => void }) {
  return (
    <a href="#contact-form" onClick={onClick} className="group relative block h-full pb-2">
      <div className="relative mr-4 aspect-[16/10] overflow-hidden bg-[#eef1f6] md:mr-12">
        <img
          src="/images/redesign/svc-analytics.jpg"
          alt={lang === 'ja' ? '打ち合わせ用の机に置かれたノートパソコンとノート' : 'A laptop and notebook on a meeting desk'}
          width={1400}
          height={933}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="relative -mt-8 ml-4 bg-brand-navy px-5 pb-6 pt-6 text-white md:-mt-16 md:ml-12 md:px-8 md:pb-8 md:pt-8">
        <span aria-hidden="true" className="absolute left-0 top-0 h-[3px] w-14 bg-gradient-to-r from-brand-sky to-brand" />
        <p className="font-inter text-[12px] font-semibold uppercase tracking-[0.26em] text-brand-sky">Contact<span className="ml-3 font-sans tracking-[0.1em] text-white/60">{t.cta.label[lang]}</span></p>
        <p className="mt-3 text-[17px] font-bold leading-[1.6] tracking-[0.03em] md:text-[21px]">{t.cta.title[lang]}</p>
        <div className="mt-3 flex items-end gap-3 md:gap-4">
          <p className="min-w-0 flex-1 text-[13px] leading-[1.9] tracking-[0.02em] text-white/75 md:text-[14px]">{t.cta.body[lang]}</p>
          <Arrow light />
        </div>
        <p className="mt-4 text-[14px] font-bold tracking-[0.06em] underline decoration-white/30 underline-offset-[6px] transition-colors group-hover:decoration-brand-sky">
          {t.cta.button[lang]}
        </p>
      </div>
    </a>
  )
}

export default function Services() {
  const { lang, localize } = useLanguage()
  const listRef = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  // スマホのスワイプ位置（ドット表示用）
  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const onScroll = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1
      setActive(Math.min(services.length - 1, Math.round(el.scrollLeft / (w + 16))))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const contactClick = () =>
    trackCtaClick({ cta_id: 'services_contact', cta_text: t.cta.button[lang], page_path: window.location.pathname, placement: 'services' })

  return (
    <section id="service" className="border-t border-[#ecebe7] bg-white py-16 md:py-28">
      <div className={container}>
        {/* 中央寄せの見出し */}
        <Reveal className="text-center">
          <p className="font-inter text-[46px] font-bold leading-none tracking-[-0.01em] text-[#111] md:text-[84px]">Services</p>
          <span aria-hidden="true" className="mx-auto mt-5 block h-[3px] w-20 bg-gradient-to-r from-brand-sky to-brand md:mt-7 md:w-28" />
          <h2 className="mt-7 text-[15px] font-bold tracking-[0.08em] text-[#111] md:mt-9 md:text-[17px]">{t.sub[lang]}</h2>
          <p className="mx-auto mt-5 max-w-[720px] text-[14.5px] leading-[2.05] tracking-[0.04em] text-[#444] md:mt-6 md:text-[16px]">
            {t.lead[lang].map((line) => (
              <span key={line} className="md:block">
                {line}
              </span>
            ))}
          </p>
        </Reveal>

        {/* サービスカード：スマホは横スワイプ、PC は2列の互い違い */}
        <div className="mt-12 md:mt-20">
          <p className="mb-4 flex items-center justify-between font-inter text-[12px] tracking-[0.2em] text-[#999] lg:hidden">
            <span>
              <span className="text-[#111]">{String(active + 1).padStart(2, '0')}</span> / {String(services.length).padStart(2, '0')}
            </span>
            <span className="font-sans tracking-[0.06em]">{t.swipe[lang]} →</span>
          </p>
          <ul
            ref={listRef}
            className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20 lg:overflow-visible lg:px-0 lg:pb-0 xl:gap-x-24 [&::-webkit-scrollbar]:hidden"
          >
            {services.map((s, i) => (
              <li key={s.slug} className={`w-[90%] shrink-0 snap-start sm:w-[64%] md:w-[52%] lg:w-auto ${i % 2 === 1 ? 'lg:translate-y-24' : ''}`}>
                <Reveal delay={(i % 2) * 0.1} className="h-full">
                  <ServiceCard s={s} lang={lang} href={localize(`/services/${s.slug}`)} />
                </Reveal>
              </li>
            ))}
            {/* PC の6マス目：相談カード */}
            <li className="hidden lg:block lg:translate-y-24">
              <Reveal delay={0.1} className="h-full">
                <ContactCard lang={lang} onClick={contactClick} />
              </Reveal>
            </li>
          </ul>
          <div className="mt-5 flex justify-center gap-1.5 lg:hidden" aria-hidden="true">
            {services.map((s, i) => (
              <span key={s.slug} className={`h-[3px] rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-brand' : 'w-3 bg-[#d9d9d5]'}`} />
            ))}
          </div>
        </div>

        {/* 相談・よくあるご相談（PC は右列を下げた分の余白を取る） */}
        <Reveal className="mt-14 grid gap-10 md:mt-20 lg:mt-40 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="lg:hidden md:max-w-[560px]">
            <ContactCard lang={lang} onClick={contactClick} />
          </div>
          <div className="lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-[860px]">
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#888] lg:text-center">{t.faq[lang]}</p>
            <ul className="mt-4 divide-y divide-[#ecebe7] border-y border-[#ecebe7] lg:grid lg:grid-cols-2 lg:gap-x-10 lg:divide-y-0">
              {faqs[lang].map((faq) => (
                <li key={faq} className="py-3 text-[14.5px] leading-[1.8] tracking-[0.02em] text-[#333] md:text-[14px] lg:border-b lg:border-[#ecebe7] lg:[&:nth-last-child(-n+2)]:border-b-0">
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
