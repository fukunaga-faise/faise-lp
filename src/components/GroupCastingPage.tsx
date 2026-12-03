'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Nav from './Nav'
import CTA from './CTA'
import PageCurtain from './PageCurtain'
import FaqList from '@/components/FaqList'
import { Reveal, ScrollProgress, container } from './ui'
import { groupCasting as g } from '@/lib/group-casting'

// グループキャスティング割の LP。
// 内容はプレスリリースに書かれている事実だけ。
// 見せ方は旅の雑誌のような編集レイアウト：カードや装飾を減らし、罫線・余白・文字組みで読ませる。
// 色は深緑 #0e3b2e を文字と罫線に、黄色 #f2b632 はごく一部のアクセントにだけ使う。

// 章の見出し（左に番号と短い名前、右に大きな見出し）
function Chapter({ no, name, title, children }: { no: string; name: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-[#1b1b1b] pt-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 md:pt-8">
      <p className="flex items-baseline gap-3 text-[13px] tracking-[0.08em] text-[#555]">
        <span className="font-inter text-[13px] font-semibold text-[#0e3b2e]">{no}</span>
        {name}
      </p>
      <div>
        <h2 className="text-[clamp(24px,3.2vw,40px)] font-bold leading-[1.45] tracking-[0.01em] text-[#16201c]">{title}</h2>
        {children}
      </div>
    </div>
  )
}

function ConsultLink({ className = '' }: { className?: string }) {
  return (
    <a
      href="#contact"
      className={`group inline-flex items-center gap-3 bg-[#0e3b2e] px-7 py-4 text-[14px] font-bold tracking-[0.06em] text-white transition-colors hover:bg-[#145c47] ${className}`}
    >
      {g.cta}
      <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  )
}

export default function GroupCastingPage() {
  return (
    <main className="bg-[#fbfaf6] text-[#1b1b1b]">
      <PageCurtain />
      <ScrollProgress />
      <Nav base="/" />

      {/* Hero：大きな写真と、左下に寄せた見出し */}
      <section className="pt-24 md:pt-28">
        <div className={container}>
          <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-x-2 pt-4 text-[12px] tracking-[0.04em] text-[#888]">
            <Link href="/" className="hover:text-[#0e3b2e]">ホーム</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services/influencer-marketing" className="hover:text-[#0e3b2e]">インフルエンサーマーケティング</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#333]">{g.name}</span>
          </nav>

          <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-14">
            <Reveal className="order-2 lg:order-1 lg:pb-4">
              <p className="text-[13.5px] tracking-[0.06em] text-[#555]">宿泊施設・レジャー施設・自治体の観光PRに</p>
              <h1 className="mt-5 text-[clamp(36px,5.4vw,68px)] font-bold leading-[1.28] tracking-[0.01em] text-[#16201c]">
                友達同士で、
                <br />
                旅に招く。
              </h1>
              <p className="mt-6 text-[17px] font-bold tracking-[0.06em] text-[#0e3b2e] md:text-[19px]">
                {g.name}
                <span className="ml-3 align-middle text-[12px] font-normal tracking-[0.04em] text-[#777]">2026年12月3日 提供開始</span>
              </p>
              <p className="mt-6 max-w-[34em] text-[15px] leading-[2.05] text-[#333] md:text-[16px]">
                すでに仲の良いインフルエンサー複数組を、一緒に旅へ招きます。旅の様子はそれぞれのInstagramで発信。仲間同士の自然なやり取りごと、施設や地域の魅力を、1回の旅で複数のフォロワー層に届けます。
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <ConsultLink />
                <a href="#why" className="text-[13.5px] text-[#333] underline decoration-[#999] underline-offset-[6px] hover:text-[#0e3b2e]">
                  サービスについて読む
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="order-1 lg:order-2">
              <figure>
                <img
                  src="/images/group-casting/photo-lake.jpg"
                  alt="湖畔に並んで座り、色とりどりのパドルを掲げる仲間たちの後ろ姿"
                  width={1340}
                  height={684}
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="mt-2.5 text-[11.5px] text-[#888]">写真はイメージです。</figcaption>
              </figure>
            </Reveal>
          </div>

          {/* 数字は装飾せず、1行の事実として並べる */}
          <dl className="mt-14 grid grid-cols-1 border-y border-[#d8d5cc] sm:grid-cols-3 md:mt-20">
            {[
              ['これまでの実施', '10件以上', '宿泊施設・自治体の観光PR'],
              ['1回の旅に参加', '最大9組', 'これまでの事例'],
              ['費用', '1/3以下', '1組ずつ個別に招く場合との比較'],
            ].map(([a, b, c], i) => (
              <div key={a} className={`py-5 sm:px-6 sm:py-7 ${i > 0 ? 'border-t border-[#d8d5cc] sm:border-l sm:border-t-0' : 'sm:pl-0'}`}>
                <dt className="text-[12.5px] text-[#666]">{a}</dt>
                <dd className="mt-1 text-[28px] font-bold tracking-[0.01em] text-[#0e3b2e] md:text-[34px]">{b}</dd>
                <dd className="mt-0.5 text-[12px] text-[#888]">{c}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 01 こんな方に */}
      <section className="py-20 md:py-32">
        <div className={container}>
          <Reveal>
            <Chapter no="01" name="こんな方に" title="こんな課題をお持ちの方に。" />
          </Reveal>
          <div className="mt-8 md:ml-[240px] md:mt-12">
            {g.problems.map((p) => (
              <Reveal key={p.who}>
                <div className="grid gap-1.5 border-b border-[#e3e0d7] py-6 md:grid-cols-[260px_minmax(0,1fr)] md:gap-8">
                  <p className="text-[14px] font-bold text-[#0e3b2e]">{p.who}</p>
                  <p className="text-[15.5px] leading-[1.95]">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 なぜグループで招くのか */}
      <section id="why" className="scroll-mt-24 bg-white py-20 md:py-32">
        <div className={container}>
          <Reveal>
            <Chapter
              no="02"
              name="なぜグループなのか"
              title={
                <>
                  仕事じゃなく、
                  <br className="sm:hidden" />
                  “友達との旅”だから伸びる。
                </>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-12 md:ml-[240px] md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <Reveal className="space-y-6 text-[15.5px] leading-[2.1] text-[#333]">
              <p>
                当社の通常のキャスティングでは、フォロワー10万〜100万人規模のインフルエンサーを1組ずつ個別に起用し、組ごとに報酬と旅費がかかります。複数組に来てもらおうとすると、その分だけ費用が積み上がり、依頼も1組ずつ別々になります。
              </p>
              <p>
                一方、これまでの案件では、もともと仲の良いインフルエンサー同士が一緒に出演したコンテンツほど、本人たちが素で楽しむ様子が伝わり、再生回数が伸びる傾向がありました。
              </p>
              <p className="border-l-2 border-[#0e3b2e] pl-5 font-bold text-[#16201c]">
                そこで、仲の良いグループを最初から旅に招く形にしました。プライベートの旅と仕事の撮影の境目をなくし、仲間同士の交流そのものを発信につなげます。
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              {/* 比較は表で。図版より読みやすく、検索エンジンにも伝わる */}
              <table className="w-full border-collapse text-left text-[14.5px] leading-[1.75]">
                <caption className="sr-only">通常のキャスティングとグループキャスティング割の比較</caption>
                <thead>
                  <tr className="border-b border-[#1b1b1b]">
                    <th className="w-[24%] py-3 pr-3 text-[12px] font-normal text-[#777]" />
                    <th className="w-[38%] py-3 pr-3 text-[13px] font-bold text-[#777]">1組ずつ個別に招く</th>
                    <th className="w-[38%] py-3 text-[13px] font-bold text-[#0e3b2e]">仲間同士で一緒に招く</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['招き方', '組ごとに別々に依頼', '仲の良い複数組が同じ旅程に参加'],
                    ['発信', '1組ずつの紹介', '仲間同士の自然なやり取りが、そのまま発信に'],
                    ['届く層', '組ごとのフォロワー層', '1回の旅で複数のフォロワー層に'],
                    ['費用', '組数の分だけ報酬と旅費がかかる', '1組ずつ招く場合の1/3以下'],
                  ].map(([k, a, b]) => (
                    <tr key={k} className="border-b border-[#e3e0d7] align-top">
                      <th scope="row" className="py-4 pr-3 text-[12.5px] font-normal text-[#777]">{k}</th>
                      <td className="py-4 pr-3 text-[#666]">{a}</td>
                      <td className="py-4 font-bold text-[#16201c]">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-[11.5px] leading-[1.7] text-[#888]">費用は参加する組数や内容に応じて異なります。</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 4つのメリット：写真と交互に */}
      <section id="merit" className="scroll-mt-24 py-20 md:py-32">
        <div className={container}>
          <Reveal>
            <Chapter no="03" name="メリット" title="仲間同士で招く、4つのメリット。" />
          </Reveal>
          <div className="mt-10 md:ml-[240px] md:mt-14">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
              {g.merits.map((m, i) => (
                <Reveal key={m.title} delay={(i % 2) * 0.06}>
                  <article className="border-t border-[#d8d5cc] pt-5">
                    <p className="font-inter text-[13px] font-semibold tracking-[0.1em] text-[#0e3b2e]">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-2 text-[19px] font-bold leading-[1.6] text-[#16201c] md:text-[21px]">{m.title}</h3>
                    <p className="mt-3 text-[15px] leading-[2] text-[#444]">{m.body}</p>
                    {m.note && <p className="mt-2 text-[12px] leading-[1.7] text-[#888]">※{m.note}</p>}
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-14 grid max-w-[720px] grid-cols-2 gap-3 md:gap-4">
              <figure>
                <img src="/images/group-casting/photo-toast.jpg" alt="テーブルで仲間とトーストを持ち寄る手元" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              </figure>
              <figure>
                <img src="/images/group-casting/photo-cycle.jpg" alt="海沿いの道を仲間とサイクリングする後ろ姿" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              </figure>
              <figcaption className="col-span-2 -mt-1 text-[11.5px] text-[#888]">写真はイメージです。</figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 実績 */}
      <section id="results" className="scroll-mt-24 bg-[#0e3b2e] py-20 text-white md:py-32">
        <div className={container}>
          <Reveal>
            <div className="grid gap-4 border-t border-white/70 pt-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 md:pt-8">
              <p className="flex items-baseline gap-3 text-[13px] tracking-[0.08em] text-white/70">
                <span className="font-inter font-semibold text-[#f2b632]">04</span>
                これまでの実績
              </p>
              <h2 className="text-[clamp(24px,3.2vw,40px)] font-bold leading-[1.45]">宿泊施設や自治体の観光PRで、<br className="md:hidden" />10件以上。</h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-14 md:ml-[240px] md:mt-16 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <article>
                <p className="text-[12.5px] tracking-[0.06em] text-white/60">CASE 1 ｜ 国内の宿泊施設</p>
                <h3 className="mt-3 text-[20px] font-bold leading-[1.6] md:text-[22px]">9組が同じ旅に参加。</h3>
                <dl className="mt-6 divide-y divide-white/20 border-y border-white/20">
                  {[
                    ['参加グループ', '9組', '出演14名・引率1名'],
                    ['必須投稿の閲覧数', '46.4万', '依頼した発信分'],
                    ['任意投稿の閲覧数', '175.6万', '必須以外の追加発信'],
                  ].map(([a, b, c]) => (
                    <div key={a} className="flex items-baseline justify-between gap-4 py-4">
                      <dt className="text-[13.5px] text-white/80">
                        {a}
                        <span className="mt-0.5 block text-[11.5px] text-white/50">{c}</span>
                      </dt>
                      <dd className="text-[30px] font-bold tracking-[0.01em] md:text-[36px]">{b}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[11.5px] leading-[1.7] text-white/50">
                  集計時点：2025年末。閲覧数は当該案件の投稿について、集計時点までに確認できた数値です。特定の成果を保証するものではありません。
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article>
                <p className="text-[12.5px] tracking-[0.06em] text-white/60">CASE 2 ｜ 自治体の観光PR</p>
                <h3 className="mt-3 text-[20px] font-bold leading-[1.6] md:text-[22px]">年3回、同じ自治体で継続。</h3>
                <dl className="mt-6 divide-y divide-white/20 border-y border-white/20">
                  {[
                    ['実施回数', '年3回', '同じ自治体で継続して実施'],
                    ['1回あたりの参加', '4組', '各回4組が参加'],
                    ['参加グループ（延べ）', '12組', '年3回 × 各回4組'],
                  ].map(([a, b, c]) => (
                    <div key={a} className="flex items-baseline justify-between gap-4 py-4">
                      <dt className="text-[13.5px] text-white/80">
                        {a}
                        <span className="mt-0.5 block text-[11.5px] text-white/50">{c}</span>
                      </dt>
                      <dd className="text-[30px] font-bold tracking-[0.01em] md:text-[36px]">{b}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[11.5px] leading-[1.7] text-white/50">特定の成果を保証するものではありません。</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 ご利用にあたって */}
      <section id="terms" className="scroll-mt-24 py-20 md:py-32">
        <div className={container}>
          <Reveal>
            <Chapter no="05" name="ご利用にあたって" title="投稿の中身は、細かく決めません。">
              <p className="mt-5 max-w-[40em] text-[15px] leading-[2] text-[#444]">
                仲間同士で旅を楽しむ自然な様子を、そのまま発信してもらうためです。撮影NGの箇所やハッシュタグなどは、事前に共有いただきます。
              </p>
            </Chapter>
          </Reveal>
          <Reveal className="mt-10 md:ml-[240px] md:mt-12">
            <dl className="border-t border-[#1b1b1b]">
              {g.terms.map((t) => (
                <div key={t.label} className="grid gap-1.5 border-b border-[#e3e0d7] py-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8">
                  <dt className="text-[13.5px] font-bold text-[#0e3b2e]">{t.label}</dt>
                  <dd className="text-[15px] leading-[1.9]">{t.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 代表コメント */}
      <section className="bg-white py-20 md:py-28">
        <div className={container}>
          <Reveal className="grid gap-8 md:ml-[240px] md:grid-cols-[140px_minmax(0,1fr)] md:gap-10">
            <img src="/images/founder.jpg" alt="株式会社Faise 代表取締役 福永遥斗" loading="lazy" className="aspect-[4/5] w-[120px] object-cover md:w-full" />
            <div>
              <blockquote className="text-[16px] leading-[2.1] text-[#222] md:text-[17.5px]">「{g.comment}」</blockquote>
              <p className="mt-6 text-[13px] text-[#666]">
                株式会社Faise 代表取締役<span className="ml-3 text-[15px] font-bold text-[#16201c]">福永 遥斗</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <div className={container}>
          <Reveal>
            <Chapter no="06" name="よくあるご質問" title="よくあるご質問" />
          </Reveal>
          <div className="mt-8 md:ml-[240px] md:mt-10">
            <FaqList items={g.faq} />
          </div>
        </div>
      </section>

      {/* クロージング */}
      <section className="border-t border-[#d8d5cc] py-20 md:py-28">
        <div className={container}>
          <Reveal className="md:ml-[240px]">
            <h2 className="text-[clamp(24px,3.2vw,40px)] font-bold leading-[1.5] text-[#16201c]">
              「ここ、みんなで行きたい。」
              <br />
              と思ってもらえる発信を。
            </h2>
            <p className="mt-6 max-w-[40em] text-[15.5px] leading-[2] text-[#444]">
              施設や地域の魅力、届けたい層、ご予算とスケジュールをお聞かせください。参加メンバーと旅程をご提案します。ご依頼から投稿までは3か月程度が目安で、最短1.5か月での実施もご相談いただけます。
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ConsultLink />
              <Link href="/services/influencer-marketing" className="text-[13.5px] text-[#333] underline decoration-[#999] underline-offset-[6px] hover:text-[#0e3b2e]">
                1組ずつのキャスティングはこちら
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
    </main>
  )
}
