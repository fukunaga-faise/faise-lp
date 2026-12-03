'use client'

import Link from 'next/link'
import { useLanguage, type Lang } from '@/lib/language'
import { Label, Reveal, container } from './ui'

// トップの「サービス」。
// 初めて来た発注担当者が「何を頼めるか／どこまで任せられるか／どこで詳しく読めるか」を数秒で判断できる入口。
// 依頼内容を3つにまとめ、既存の5つのサービス詳細ページ（/services/*）へ通常のリンクで案内する。
// PC は3列で比較、スマホは同じ HTML を縦に並べる（横スワイプなし）。
// 画像は使わない：リポジトリ内に実際の制作物・投稿として確認できる素材がないため、文字中心で構成する。

type Svc = {
  id: string
  title: Record<Lang, string[]> // 改行してよい位置で区切る
  body: Record<Lang, string>
  links: { href: string; label: Record<Lang, string> }[]
}

const items: Svc[] = [
  {
    id: 'influencer',
    title: { ja: ['インフルエンサーPR・', 'キャスティング'], en: ['Influencer PR', ' & Casting'] },
    body: {
      ja: '届けたい客層に合うインフルエンサーを選び、出演交渉から投稿の企画・進行管理まで担当します。投稿を広告にも使いたい場合は、起用時から二次利用を含めて調整します。',
      en: 'We choose influencers who fit the customers you want to reach and handle everything from negotiation to post planning and production management. If you also want to use the posts as ads, we arrange secondary-use rights from the start.',
    },
    links: [{ href: '/services/influencer-marketing', label: { ja: 'インフルエンサーPRの内容と事例を見る', en: 'Influencer PR: services and cases' } }],
  },
  {
    id: 'sns',
    title: { ja: ['SNS運用代行'], en: ['Social Media Management'] },
    body: {
      ja: '公式Instagramなどで何を発信するかを企画し、撮影・編集・投稿まで担当します。リールの再生数やフォロワーの変化を振り返り、次の投稿テーマや動画の構成に反映します。',
      en: 'We plan what your official Instagram and other accounts should post, and handle shooting, editing and posting. We review Reel views and follower changes and feed them into the next topics and video structure.',
    },
    links: [{ href: '/services/sns', label: { ja: 'SNS運用の支援内容を見る', en: 'Social media management in detail' } }],
  },
  {
    id: 'ads',
    title: { ja: ['広告制作・運用'], en: ['Ad Creative & Operations'] },
    body: {
      ja: 'SNS広告用の動画・画像を制作し、Meta広告やGoogle広告の配信を運用します。予約・購入の獲得単価をもとに、広告素材や配信先、申込ページを改善します。',
      en: 'We produce video and image ads for social media and run Meta and Google ads. Based on cost per booking or purchase, we improve creatives, targeting and landing pages.',
    },
    links: [
      { href: '/services/ad-creative', label: { ja: '広告制作の内容を見る', en: 'Ad creative in detail' } },
      { href: '/services/digital-ads', label: { ja: '広告運用の内容を見る', en: 'Ad operations in detail' } },
    ],
  },
]

// 現行の相談例。戦略の案内と重なる「新規事業・新店舗」は外す
const examples: Record<Lang, string[]> = {
  ja: [
    'インフルエンサーを活用したいが、誰を起用すべきか分からない',
    'SNSや動画は出しているが、予約や購入につながらない',
    '広告のCPAが上がり続けている',
  ],
  en: [
    'I want to use influencers, but I don’t know who to cast.',
    'We post on social and video, but it doesn’t lead to bookings or purchases.',
    'My ad CPA keeps rising.',
  ],
}

const t = {
  h2: { ja: ['インフルエンサーPR・', 'SNS運用・', '広告支援'], en: ['Influencer PR,', ' social media', ' and advertising'] },
  lead: {
    ja: '商品や施設の魅力を、誰に、どう届けるか。Faiseはインフルエンサーの起用から、公式SNSの運用、広告の制作・配信まで支援します。撮影や広告制作など、必要な業務からご相談いただけます。',
    en: 'Who should hear about your product or venue, and how? Faise supports you from casting influencers to running your official social accounts and producing and running ads. You can start with just the work you need, such as shooting or ad production.',
  },
  strategy: {
    title: { ja: ['新店舗・新規事業の集客を、', '戦略から相談したい方へ'], en: ['Launching a new store or business?', ' Start with strategy.'] },
    body: {
      ja: 'どんなお客様に来てほしいか、何を魅力として伝えるかを整理し、オープン前後の集客施策と実行計画を設計します。',
      en: 'We clarify who you want as customers and what to communicate as your appeal, then design the acquisition plan and execution schedule before and after opening.',
    },
    link: { ja: '戦略・コンセプト設計の内容を見る', en: 'Strategy & concept design in detail' },
  },
  examples: { ja: 'このようなご相談をいただいています', en: 'Topics clients bring to us' },
  cta: { ja: '集客について相談する', en: 'Talk to us about growth' },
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

// 日本語の見出しを、意味の切れ目でだけ改行させる
function Phrases({ parts }: { parts: string[] }) {
  return (
    <>
      {parts.map((p) => (
        <span key={p} className="inline-block">
          {p}
        </span>
      ))}
    </>
  )
}

function DetailLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex min-h-[48px] items-center justify-between gap-4 border-t border-[#e6e4de] py-3 text-[14.5px] font-medium leading-[1.6] tracking-[0.03em] text-[#111] transition-colors hover:text-brand"
    >
      <span className="underline decoration-[#c9c9c4] underline-offset-[5px] transition-colors group-hover:decoration-brand">{children}</span>
      <span aria-hidden="true" className="shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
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
              <Phrases parts={t.h2[lang]} />
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[15px] leading-[2.05] tracking-[0.03em] text-[#444] lg:pb-2">{t.lead[lang]}</p>
          </Reveal>
        </div>

        {/* 3つのサービス：見出し → 本文 → 詳細リンク の順をそろえる（カード全体はリンクにしない） */}
        {/* PC は subgrid で、見出し・本文・リンクの行の高さを3列でそろえる */}
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-12 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto] lg:gap-x-10 lg:gap-y-0 xl:gap-x-14">
            {items.map((s) => (
              <li key={s.id} className="border-t-2 border-[#111] pt-6 md:pt-7 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
                <h3 className="text-[21px] font-medium leading-[1.5] tracking-[0.03em] text-[#111] md:text-[23px]">
                  <Phrases parts={s.title[lang]} />
                </h3>
                <p className="mt-4 text-[15px] leading-[2] tracking-[0.03em] text-[#444]">{s.body[lang]}</p>
                <div className="mt-6 self-start lg:mt-8">
                  {s.links.map((l) => (
                    <DetailLink key={l.href} href={localize(l.href)}>
                      {l.label[lang]}
                    </DetailLink>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* 戦略から相談したい方への案内 */}
        <Reveal className="mt-14 md:mt-20">
          <div className="grid gap-6 bg-brand-tint px-6 py-8 md:px-10 md:py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-14">
            <div>
              <h3 className="text-[19px] font-medium leading-[1.6] tracking-[0.03em] text-[#111] md:text-[22px]">
                <Phrases parts={t.strategy.title[lang]} />
              </h3>
              <p className="mt-3 text-[15px] leading-[2] tracking-[0.03em] text-[#444]">{t.strategy.body[lang]}</p>
            </div>
            <Link
              href={localize('/services/strategy')}
              className="group inline-flex min-h-[48px] items-center gap-3 self-start text-[14.5px] font-medium tracking-[0.03em] text-[#111] transition-colors hover:text-brand lg:self-center"
            >
              <span className="underline decoration-[#9fb6dd] underline-offset-[5px] group-hover:decoration-brand">{t.strategy.link[lang]}</span>
              <span aria-hidden="true" className="text-brand transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>

        {/* 相談例と問い合わせ */}
        <Reveal className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#888]">{t.examples[lang]}</p>
            <ul className="mt-4 divide-y divide-[#ecebe7] border-y border-[#ecebe7]">
              {examples[lang].map((e) => (
                <li key={e} className="py-3 text-[14.5px] leading-[1.8] tracking-[0.02em] text-[#333]">
                  「{e}」
                </li>
              ))}
            </ul>
          </div>
          <div>
            <a
              href="#contact-form"
              className="group inline-flex min-h-[56px] items-center gap-3 bg-[#111] px-8 text-[15px] font-medium tracking-[0.06em] text-white transition-colors hover:bg-brand"
            >
              {t.cta[lang]}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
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
