'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight, ArrowRight, Users, MapPin } from 'lucide-react'
import Nav from './Nav'
import CTA from './CTA'
import PageCurtain from './PageCurtain'
import FaqList from '@/components/FaqList'
import { Reveal, ScrollProgress, container } from './ui'
import { trackCtaClick } from '@/lib/analytics'
import { groupCasting as g } from '@/lib/group-casting'

// グループキャスティング割の LP。
// 内容はプレスリリースに書かれている事実だけ。色はリリース画像（深緑 #0e3b2e × 黄色 #ffc53a）に合わせる。

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-inter text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.26em] ${light ? 'text-[#ffc53a]' : 'text-[#0e3b2e]'}`}>
      <span className="h-[3px] w-6 rounded-full bg-[#ffc53a]" aria-hidden="true" />
      {children}
    </p>
  )
}

function H2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`mt-5 text-[clamp(23px,3.1vw,38px)] font-bold leading-[1.5] tracking-[0.02em] ${light ? 'text-white' : 'text-[#0e3b2e]'}`}>
      {children}
    </h2>
  )
}

function ConsultButton({ light = false, placement = 'hero' }: { light?: boolean; placement?: string }) {
  return (
    <a
      href="#contact"
      onClick={() => trackCtaClick({ cta_id: 'group_casting_consult', cta_text: g.cta, page_path: window.location.pathname, placement })}
      className={`group inline-flex items-center gap-3 rounded-full px-8 py-4 text-[14px] font-bold tracking-[0.06em] transition-all duration-300 hover:shadow-[0_14px_30px_-14px_rgba(14,59,46,0.6)] ${
        light ? 'bg-[#ffc53a] text-[#0e3b2e] hover:bg-white' : 'bg-[#0e3b2e] text-white hover:bg-[#145c47]'
      }`}
    >
      {g.cta}
      <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  )
}

const EASE = [0.22, 1, 0.36, 1] as const

// 画面に入ったら 0 から数える数字（小数対応）。SSR では最終値を出す。
function Num({ to, decimals = 0, className = '' }: { to: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(to)
  useEffect(() => {
    if (reduce || !inView) {
      setVal(to)
      return
    }
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1400, 1)
      setVal((1 - Math.pow(1 - t, 3)) * to)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, to])
  return (
    <span ref={ref} className={className}>
      {val.toFixed(decimals)}
    </span>
  )
}

// 画面に入ったら左から伸びる黄色のバー
function GrowBar({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden="true"
      className={`block origin-left ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    />
  )
}

// 画面に入ったら少しズームが戻る画像（枠の中で動く）
function ZoomImg({ className = '', imgClassName = '', ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { imgClassName?: string }) {
  const reduce = useReducedMotion()
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.img
        {...(rest as object)}
        className={imgClassName}
        initial={reduce ? false : { scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.6, ease: EASE }}
      />
    </div>
  )
}

// 数字を大きく見せる行
function Stat({ big, unit, pre, label, sub }: { big: string; unit: string; pre?: string; label: string; sub?: string }) {
  return (
    <div className="flex items-end justify-between gap-6 border-t-2 border-[#0e3b2e] py-5">
      <p className="flex items-baseline gap-1 whitespace-nowrap font-bold text-[#0e3b2e]">
        {pre && <span className="text-[18px] md:text-[20px]">{pre}</span>}
        <span className="font-inter text-[44px] leading-none tracking-tight md:text-[56px]">{/^\d+$/.test(big) ? <Num to={Number(big)} /> : big}</span>
        <span className="text-[18px] md:text-[20px]">{unit}</span>
      </p>
      <div className="text-right">
        <p className="text-[14px] font-bold leading-[1.6] md:text-[15px]">{label}</p>
        {sub && <p className="mt-0.5 text-[12px] text-[#777]">{sub}</p>}
      </div>
    </div>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const PAPER = '#fdeedb'
  return (
    <section ref={ref} className="relative overflow-hidden pt-24 md:pt-28" style={{ backgroundColor: PAPER }}>
      <motion.div aria-hidden="true" style={{ y }} className="absolute inset-0 lg:left-[24%]">
        <motion.img
          src="/images/group-casting/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-[78%_center] lg:object-right"
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
      </motion.div>
      {/* スマホは全体を薄く、PC は左から紙の色に溶かす */}
      <div aria-hidden="true" className="absolute inset-0 lg:hidden" style={{ backgroundColor: PAPER, opacity: 0.8 }} />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden lg:block"
        style={{ background: `linear-gradient(90deg, ${PAPER} 0%, ${PAPER} 30%, ${PAPER}cc 42%, ${PAPER}00 62%)` }}
      />

      <div className={`${container} relative`}>
        <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 pt-4 text-[12.5px] tracking-[0.04em] text-[#777]">
          <Link href="/" className="transition-colors hover:text-[#0e3b2e]">ホーム</Link>
          <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
          <Link href="/services/influencer-marketing" className="transition-colors hover:text-[#0e3b2e]">インフルエンサーマーケティング</Link>
          <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
          <span aria-current="page" className="text-[#111]">{g.name}</span>
        </nav>

        <div className="max-w-[560px] py-12 md:py-20 lg:min-h-[560px] lg:py-24">
          <Reveal>
            <p className="w-fit rounded-full bg-[#0e3b2e] px-4 py-1.5 text-[12.5px] font-bold tracking-[0.06em] text-white">
              宿泊施設・レジャー施設・自治体向け
            </p>
          </Reveal>
          <h1 className="mt-6 text-[clamp(34px,5vw,60px)] font-bold leading-[1.32] tracking-[0.02em] text-[#0e3b2e]">
            {['友達同士で、', '旅に招く。'].map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.15, ease: EASE }}
              >
                {line}
              </motion.span>
            ))}
          </h1>
          {/* 黄色のマーカーが左から引かれる */}
          <motion.p
            className="mt-4 inline-block bg-no-repeat text-[clamp(20px,2.4vw,28px)] font-bold tracking-[0.04em] text-[#0e3b2e]"
            style={{ backgroundImage: 'linear-gradient(#ffc53a, #ffc53a)', backgroundPosition: '0 92%' }}
            initial={reduce ? { backgroundSize: '100% 42%' } : { backgroundSize: '0% 42%', opacity: 0 }}
            animate={{ backgroundSize: '100% 42%', opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
          >
            {g.name}
          </motion.p>
          <Reveal delay={0.5}>
            <p className="mt-6 text-[15.5px] font-medium leading-[1.95] text-[#333] md:text-[16.5px]">
              仲の良いインフルエンサー複数組を一緒に旅へ招き、それぞれのInstagramで発信。仲間同士の自然なやり取りごと、施設や地域の魅力を1回の旅で複数のフォロワー層に届けます。
            </p>
          </Reveal>
          <dl className="mt-7 grid grid-cols-3 gap-2.5 text-center">
            {[
              ['費用', null, '1/3', '以下'],
              ['実施', 10, '', '件以上'],
              ['最大', 9, '', '組で旅'],
            ].map(([a, n, b, c], i) => (
              <motion.div
                key={a as string}
                className="rounded-xl bg-white/90 px-2 py-3.5 shadow-[0_10px_24px_-18px_rgba(14,59,46,0.5)] backdrop-blur-sm"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.85 + i * 0.1, ease: EASE }}
              >
                <dt className="text-[11.5px] font-bold text-[#777]">{a}</dt>
                <dd className="mt-0.5 font-bold text-[#0e3b2e]">
                  <span className="font-inter text-[28px] leading-none md:text-[32px]">{n !== null ? <Num to={n as number} /> : b}</span>
                  <span className="ml-0.5 text-[12px]">{c}</span>
                </dd>
              </motion.div>
            ))}
          </dl>
          <p className="mt-2.5 text-[11.5px] text-[#777]">※費用は1組ずつ個別に招く場合との比較です。</p>
          <Reveal delay={1}>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <ConsultButton />
              <a href="#merit" className="text-[13.5px] font-medium text-[#0e3b2e] underline decoration-[#0e3b2e]/40 underline-offset-4">4つのメリットを見る</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function GroupCastingPage() {
  return (
    <main className="bg-white text-[#1c2622]">
      <PageCurtain />
      <ScrollProgress />
      <Nav base="/" />

      {/* Hero：文字を消したキービジュアルを背景に透かして敷く */}
      <Hero />

      {/* こんな課題に */}
      <section className="py-16 md:py-28">
        <div className={container}>
          <Reveal className="max-w-3xl">
            <Label>For you</Label>
            <H2>こんな課題をお持ちの方に</H2>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
            {g.problems.map((p, i) => (
              <Reveal key={p.who} delay={i * 0.05}>
                <li className="h-full rounded-2xl border border-[#e4dfd2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0e3b2e]/40 hover:shadow-[0_18px_36px_-24px_rgba(14,59,46,0.45)] md:p-7">
                  <p className="text-[13px] font-bold tracking-[0.04em] text-[#0e3b2e]">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#ffc53a] align-middle" aria-hidden="true" />
                    {p.who}
                  </p>
                  <p className="mt-3 text-[15.5px] leading-[1.9]">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* なぜ仲の良いグループで招くのか */}
      <section id="why" className="scroll-mt-24 bg-[#f7f3ea] py-16 md:py-28">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <Reveal>
              <Label>Why groups</Label>
              <H2>
                仕事じゃなく、
                <br />
                “友達との旅”だから伸びる。
              </H2>
              <div className="mt-6 space-y-5 text-[15px] leading-[2] text-[#444]">
                <p>
                  当社の通常のキャスティングでは、フォロワー10万〜100万人規模のインフルエンサーを1組ずつ個別に起用し、組ごとに報酬と旅費がかかります。複数組に来てもらおうとすると、その分だけ費用が積み上がり、依頼も1組ずつ別々になります。
                </p>
                <p>
                  一方、これまでの案件では、もともと仲の良いインフルエンサー同士が一緒に出演したコンテンツほど、本人たちが素で楽しむ様子が伝わり、再生回数が伸びる傾向がありました。
                </p>
                <p className="font-bold text-[#0e3b2e]">
                  そこで、仲の良いグループを最初から旅に招く形にしました。プライベートの旅と仕事の撮影の境目をなくし、仲間同士の交流そのものを発信につなげます。
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="self-center">
              <figure>
                <ZoomImg
                  className="rounded-2xl"
                  imgClassName="w-full bg-white"
                  src="/images/group-casting/compare.jpg"
                  alt="通常のキャスティング（1組ずつ個別に招き、組数の分だけ報酬と旅費がかかる）と、グループキャスティング割（仲間同士で一緒に招き、費用は1/3以下）の比較図"
                  width={1200}
                  height={675}
                  loading="lazy"
                />
                <figcaption className="mt-3 text-[12px] leading-[1.7] text-[#777]">
                  ※図はイメージです。費用は1組ずつ個別に招く場合との比較で、参加する組数や内容に応じて異なります。
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4つのメリット */}
      <section id="merit" className="scroll-mt-24 py-16 md:py-28">
        <div className={container}>
          <Reveal className="max-w-3xl">
            <Label>Merit</Label>
            <H2>仲間同士で招く、4つのメリット</H2>
          </Reveal>
          <ol className="mt-10 grid gap-x-12 gap-y-4 md:mt-14 md:grid-cols-2">
            {g.merits.map((m, i) => (
              <Reveal key={m.title} delay={(i % 2) * 0.08}>
                <li className="group flex h-full gap-5 border-t-2 border-[#0e3b2e] py-7 md:gap-7">
                  <div className="shrink-0">
                    <p className="font-inter text-[44px] font-bold leading-none tracking-tight text-[#0e3b2e] transition-transform duration-500 group-hover:-translate-y-1 md:text-[56px]">0{i + 1}</p>
                    <GrowBar className="mt-3 h-[5px] w-10 rounded-full bg-[#ffc53a]" delay={0.2 + (i % 2) * 0.08} />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold leading-[1.6] text-[#0e3b2e] md:text-[20px]">{m.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-[1.95] text-[#444]">{m.body}</p>
                    {m.note && <p className="mt-2 text-[12px] leading-[1.7] text-[#888]">※{m.note}</p>}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 実績 */}
      <section id="results" className="scroll-mt-24 bg-[#f7f3ea] py-16 md:py-28">
        <div className={container}>
          <Reveal>
            <Label>Results</Label>
            <H2>宿泊施設や自治体の観光PRで、実施してきました。</H2>
          </Reveal>
          <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <Reveal className="flex flex-col justify-between rounded-2xl bg-[#0e3b2e] p-8 text-white md:p-10">
              <p className="text-[15px] font-bold">実施件数</p>
              <p className="mt-6 flex items-baseline gap-2">
                <Num to={10} className="font-inter text-[96px] font-bold leading-none tracking-tight text-[#ffc53a] md:text-[128px]" />
                <span className="text-[26px] font-bold md:text-[32px]">件以上</span>
              </p>
              <p className="mt-6 text-[14px] text-white/80">これまでに実施した件数です。</p>
            </Reveal>
            <Reveal delay={0.1}>
              <Stat pre="最大" big="9" unit="組" label="1回の旅に参加した事例" />
              <Stat pre="年" big="3" unit="回" label="同じ自治体で継続実施した事例" />
              <Stat big="1/3" unit="以下" label="費用" sub="1組ずつ個別に招く場合との比較" />
              <div className="border-t border-[#d9d3c4]" />
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-2xl bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_48px_-30px_rgba(14,59,46,0.5)] md:p-8">
                <p className="flex items-center gap-2 text-[13px] font-bold text-[#0e3b2e]">
                  <Users size={16} strokeWidth={2} aria-hidden="true" />
                  国内の宿泊施設における案件
                </p>
                <h3 className="mt-3 text-[19px] font-bold leading-[1.6] md:text-[21px]">9組が参加。投稿の閲覧数は必須46.4万・任意175.6万</h3>
                <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    ['参加グループ', '9', '組', '出演14名・引率1名'],
                    ['必須投稿の閲覧数', '46.4', '万', '必須の発信分'],
                    ['任意投稿の閲覧数', '175.6', '万', '必須以外の追加発信'],
                  ].map(([a, b, c, d]) => (
                    <div key={a} className="rounded-xl bg-[#f7f3ea] px-2 py-4">
                      <dt className="text-[11.5px] font-bold leading-[1.5] text-[#666]">{a}</dt>
                      <dd className="mt-1.5 font-bold text-[#0e3b2e]">
                        <Num to={Number(b)} decimals={b.includes('.') ? 1 : 0} className="font-inter text-[26px] leading-none md:text-[32px]" />
                        <span className="ml-0.5 text-[13px]">{c}</span>
                      </dd>
                      <dd className="mt-1.5 text-[11px] leading-[1.5] text-[#888]">{d}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-[14px] leading-[1.9] text-[#444]">
                  依頼した必須の投稿に加え、参加者が自主的に発信した任意の投稿にも多くの閲覧がありました。
                </p>
                <p className="mt-3 text-[11.5px] leading-[1.7] text-[#888]">
                  集計時点：2025年末。閲覧数は当該案件の投稿について、集計時点までに確認できた数値です。特定の成果を保証するものではありません。
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="h-full rounded-2xl bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_48px_-30px_rgba(14,59,46,0.5)] md:p-8">
                <p className="flex items-center gap-2 text-[13px] font-bold text-[#0e3b2e]">
                  <MapPin size={16} strokeWidth={2} aria-hidden="true" />
                  自治体の観光PRにおける案件
                </p>
                <h3 className="mt-3 text-[19px] font-bold leading-[1.6] md:text-[21px]">年間3回、各回4組が参加。延べ12組</h3>
                <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2.5">
                  {[1, 2, 3].map((r) => (
                    <div key={r} className="contents">
                      <p className="text-[13px] font-bold">{r}回目</p>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map((c) => (
                          <motion.span
                            key={c}
                            className="grid h-9 flex-1 place-items-center rounded-md border-2 border-[#0e3b2e]/70 text-[12px] font-bold text-[#0e3b2e] md:h-10"
                            initial={{ opacity: 0, scale: 0.6 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.45, delay: 0.15 + ((r - 1) * 4 + (c - 1)) * 0.07, ease: EASE }}
                          >
                            組
                          </motion.span>
                        ))}
                      </div>
                      {r === 2 ? (
                        <p className="row-span-1 whitespace-nowrap font-bold text-[#0e3b2e]">
                          = <Num to={12} className="font-inter text-[34px] leading-none" />組
                        </p>
                      ) : (
                        <span />
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-[14px] leading-[1.9] text-[#444]">
                  同じ自治体で年3回にわたって継続して実施。1回あたり4組が同じ旅程に参加し、1回の旅で複数のフォロワー層に向けた発信を生んでいます。
                </p>
                <p className="mt-3 text-[11.5px] leading-[1.7] text-[#888]">特定の成果を保証するものではありません。</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ご利用にあたって */}
      <section id="terms" className="scroll-mt-24 py-16 md:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16`}>
          <Reveal>
            <Label>How it works</Label>
            <H2>ご利用にあたって</H2>
            <p className="mt-5 text-[14.5px] leading-[1.95] text-[#444]">
              投稿内容の細かな指定はせず、仲間同士で旅を楽しむ自然な様子を、そのまま発信してもらいます。
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="divide-y divide-[#e4dfd2] border-y border-[#e4dfd2]">
              {g.terms.map((t, i) => (
                <motion.div
                  key={t.label}
                  className="grid gap-1.5 py-5 md:grid-cols-[160px_minmax(0,1fr)] md:gap-6"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                >
                  <dt className="text-[14px] font-bold text-[#0e3b2e]">{t.label}</dt>
                  <dd className="text-[15px] leading-[1.85]">{t.value}</dd>
                </motion.div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 代表コメント */}
      <section className="bg-[#0e3b2e] py-16 text-white md:py-24">
        <div className={`${container} grid items-center gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-14`}>
          <Reveal>
            <img src="/images/founder.jpg" alt="株式会社Faise 代表取締役 福永遥斗" loading="lazy" className="aspect-[4/5] w-[180px] rounded-xl object-cover md:w-full" />
          </Reveal>
          <Reveal delay={0.1}>
            <Label light>Message</Label>
            <blockquote className="mt-5 text-[15.5px] leading-[2.05] text-white/90 md:text-[17px]">「{g.comment}」</blockquote>
            <p className="mt-6 text-[13px] text-white/70">
              株式会社Faise 代表取締役 <span className="ml-2 text-[16px] font-bold text-white">福永 遥斗</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-28">
        <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16`}>
          <Reveal>
            <Label>FAQ</Label>
            <H2>よくあるご質問</H2>
          </Reveal>
          <FaqList items={g.faq} />
        </div>
      </section>

      {/* クロージング */}
      <section className="relative overflow-hidden bg-[#f7f3ea]">
        <div className="grid lg:grid-cols-2">
          <ZoomImg
            className="h-full max-h-[520px]"
            imgClassName="h-full max-h-[520px] w-full object-cover"
            src="/images/group-casting/friends.jpg"
            alt="夕日の海辺で、仲の良い仲間たちが笑い合いながらスマートフォンで撮影している旅のイラスト"
            loading="lazy"
          />
          <div className="px-6 py-14 md:px-14 md:py-20">
            <Reveal>
              <h2 className="text-[clamp(22px,2.8vw,34px)] font-bold leading-[1.6] tracking-[0.02em] text-[#0e3b2e]">
                「ここ、みんなで行きたい。」
                <br />
                と思ってもらえる発信を。
              </h2>
              <p className="mt-6 text-[15px] leading-[2] text-[#444]">
                施設や地域の魅力、訴求したい層、ご予算とスケジュールをお聞かせください。参加メンバーと旅程をご提案します。
              </p>
              <div className="mt-8">
                <ConsultButton placement="page_end" />
              </div>
              <p className="mt-6 text-[13px] leading-[1.9] text-[#666]">
                1組ずつのキャスティングや、投稿の広告活用は
                <Link href="/services/influencer-marketing" className="mx-1 text-[#0e3b2e] underline underline-offset-4">インフルエンサーマーケティング</Link>
                もご覧ください。
              </p>
              <p className="mt-4 text-[12px] text-[#888]">提供：株式会社Faise</p>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  )
}

