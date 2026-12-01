import type { ReactNode } from 'react'
import type { FigureId } from '@/lib/marketing-guides'

// /guide の記事中の図解。画像ではなく HTML で描くので、文字がにじまず、スマホでは縦に並び替わる。
// 内容は一般的な整理（目安）と、サイト掲載済みの Faise の事実のみ。

const PHASES = ['戦略', '制作', '配信・運用', '分析・改善']
const PHASE_SUB = ['誰に何をどう伝えるか', '広告・LP・動画をつくる', '広告・SNS・インフルエンサーで届ける', '結果を見て次の打ち手を決める']

function Frame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-md border border-[#e3e8f2] bg-gradient-to-b from-[#f7faff] to-white p-4 md:p-7 ${className}`}>{children}</div>
}

function Num({ n, className = '' }: { n: number | string; className?: string }) {
  return (
    <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-sky to-brand font-inter text-[13px] font-semibold text-white ${className}`}>
      {n}
    </span>
  )
}

function Arrow({ vertical = false }: { vertical?: boolean }) {
  return (
    <span aria-hidden="true" className={`flex items-center justify-center text-brand/60 ${vertical ? 'py-1' : ''}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" className={vertical ? 'rotate-90' : ''}>
        <path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

// 図：仕事の流れと依頼先ごとの担当範囲（ガント風のバー）
function ScopeBar() {
  const rows: [string, number, number][] = [
    ['戦略コンサルティング', 0, 1],
    ['戦略〜実行まで担うマーケティング会社', 0, 4],
    ['Web制作・デザイン会社', 1, 1],
    ['広告運用・SNS運用の代行', 2, 2],
    ['インフルエンサーマーケティング会社', 1, 2],
  ]
  return (
    <Frame>
      <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[220px_minmax(0,1fr)] gap-y-3">
        <div className="hidden md:block" />
        <div className="grid grid-cols-4 gap-1.5">
          {PHASES.map((p, i) => (
            <div key={p} className="rounded-sm bg-brand-navy px-1.5 py-2 text-center text-white">
              <p className="text-[12px] md:text-[14px] font-medium leading-tight">{p}</p>
              <p className="mt-1 hidden text-[10.5px] leading-snug text-white/70 md:block">{PHASE_SUB[i]}</p>
            </div>
          ))}
        </div>
        {rows.map(([label, start, span]) => (
          <div key={label} className="contents">
            <p className="mt-2 text-[12.5px] font-medium leading-snug text-[#333] md:mt-0 md:self-center md:pr-3 md:text-[13.5px]">{label}</p>
            <div className="grid grid-cols-4 gap-1.5">
              <div
                className={`h-8 rounded-full ${span === 4 ? 'bg-gradient-to-r from-brand-sky to-brand' : 'bg-brand/75'}`}
                style={{ gridColumn: `${start + 1} / span ${span}` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

// 図：5つのステップ
function FiveSteps() {
  const steps = [
    ['目的と数字を決める', '何を、いつまでに、どれだけ'],
    ['依頼先のタイプを絞る', '目的に強いタイプを選ぶ'],
    ['2〜3社に相談する', '同じ情報を渡す'],
    ['同じ質問で比較する', '6つのポイントで比べる'],
    ['小さく始めて検証', '3か月など区切って判断'],
  ]
  return (
    <Frame>
      <ol className="relative mx-auto max-w-[560px]">
        <span aria-hidden="true" className="absolute bottom-6 left-[21px] top-6 w-[2px] bg-gradient-to-b from-brand-sky to-brand" />
        {steps.map(([t, s], i) => (
          <li key={t} className="relative flex items-center gap-4 py-1.5">
            <span className="relative z-10 inline-flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full bg-gradient-to-br from-brand-sky to-brand text-white ring-4 ring-[#f7faff]">
              <span className="font-inter text-[8.5px] font-semibold leading-none tracking-[0.1em]">STEP</span>
              <span className="font-inter text-[16px] font-semibold leading-none">{i + 1}</span>
            </span>
            <div className="flex flex-1 flex-col rounded-md bg-white px-4 py-3 ring-1 ring-[#e3e8f2] sm:flex-row sm:items-center sm:gap-4">
              <p className="text-[15px] font-medium text-brand-navy sm:w-[190px] sm:shrink-0">{t}</p>
              <p className="text-[12.5px] leading-snug text-[#666]">{s}</p>
            </div>
          </li>
        ))}
      </ol>
    </Frame>
  )
}

// 図：目的 → 依頼先のタイプ
function PurposeMap() {
  const rows = [
    ['戦略から見直したい', '戦略〜実行まで担うマーケティング会社'],
    ['新しい事業・施設を立ち上げる', '新規事業の集客に強いマーケティング会社'],
    ['マス広告で一気に認知を広げたい', '総合広告代理店'],
    ['Web広告の成果を改善したい', '広告運用の代行会社'],
    ['SNS・口コミで話題をつくりたい', 'インフルエンサー・SNSに強い会社'],
    ['検索からの集客を増やしたい', 'SEO・コンテンツの会社'],
  ]
  return (
    <Frame>
      <div className="mb-3 hidden grid-cols-[1fr_32px_1fr] text-[12px] font-medium tracking-[0.08em] text-[#777] md:grid">
        <p>自社の目的</p>
        <span />
        <p>向いている依頼先</p>
      </div>
      <ul className="space-y-2.5">
        {rows.map(([a, b]) => (
          <li key={a} className="grid grid-cols-[1fr] items-center gap-1 md:grid-cols-[1fr_32px_1fr] md:gap-0">
            <p className="rounded-md bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#222] ring-1 ring-[#e3e2dd]">{a}</p>
            <span className="hidden md:block"><Arrow /></span>
            <span className="md:hidden pl-4"><Arrow vertical /></span>
            <p className="rounded-md bg-brand-navy px-4 py-2.5 text-[13.5px] font-medium text-white">{b}</p>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

// 図：比較の6つのポイント
function SixPoints() {
  const items = [
    ['実績', '同じ業界・課題で、何をしてどの数字が変わったか'],
    ['評価する指標', '再生数ではなく、予約・購入・売上で見るか'],
    ['担当範囲', '戦略から実行・改善まで任せられるか'],
    ['費用体系', '固定・成果報酬・広告費の扱い'],
    ['担当者', '提案者と実際の担当者は同じか'],
    ['改善の進め方', '結果を見て、どう打ち手を変えるか'],
  ]
  return (
    <Frame>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {items.map(([t, s], i) => (
          <li key={t} className="rounded-md bg-white p-4 ring-1 ring-[#e3e8f2]">
            <div className="flex items-center gap-2.5">
              <Num n={i + 1} />
              <p className="text-[15px] font-medium text-brand-navy">{t}</p>
            </div>
            <p className="mt-2.5 text-[12.5px] leading-[1.75] text-[#555]">{s}</p>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

// 図：信頼しやすいサイン / 注意したいサイン
function Signals() {
  const good = ['同じ業界での具体的な事例と数字を説明できる', '予約・購入・売上など事業の数字で評価する', '費用の内訳と広告費の使い道を開示する', '短い期間で区切り、結果を見て見直す', '広告表記などのルールを守る運用をしている']
  const bad = ['成果を「必ず」「確実に」と約束する', '実績の中身（業界・期間・施策）を説明できない', 'フォロワー数や再生数だけを報告する', '最初から長期契約を求め、見直す仕組みがない', '広告であることを表示しなくてよいと説明する']
  return (
    <Frame className="grid gap-4 md:grid-cols-2">
      <div className="rounded-md bg-white p-5 ring-1 ring-[#cfe3f7]">
        <p className="flex items-center gap-2 text-[15px] font-medium text-brand">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[13px] text-white">✓</span>
          信頼しやすいサイン
        </p>
        <ul className="mt-3 space-y-2">
          {good.map((g) => (
            <li key={g} className="flex gap-2 text-[13.5px] leading-[1.75] text-[#333]"><span className="text-brand">●</span>{g}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-md bg-white p-5 ring-1 ring-[#f3d3cc]">
        <p className="flex items-center gap-2 text-[15px] font-medium text-[#c2412d]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#c2412d] text-[13px] text-white">!</span>
          注意したいサイン
        </p>
        <ul className="mt-3 space-y-2">
          {bad.map((g) => (
            <li key={g} className="flex gap-2 text-[13.5px] leading-[1.75] text-[#333]"><span className="text-[#c2412d]">●</span>{g}</li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

// 図：4つの段階
function FourPhases() {
  const items = [
    ['考える', '戦略', '市場・顧客の分析、ターゲットと伝えることを決める'],
    ['つくる', '制作', '広告、Webサイト・LP、動画、SNS投稿などをつくる'],
    ['届ける', '配信・運用', '広告配信、SNS運用、インフルエンサーへの依頼'],
    ['改善する', '分析・改善', '数字を見て、次の打ち手を決める'],
  ]
  return (
    <Frame>
      <ol className="grid grid-cols-1 gap-2 md:grid-cols-4 md:gap-3">
        {items.map(([v, n, s], i) => (
          <li key={v} className="relative rounded-md bg-white p-4 ring-1 ring-[#e3e8f2]">
            <p className="font-inter text-[11px] font-semibold tracking-[0.2em] text-brand-sky">STEP {i + 1}</p>
            <p className="mt-1 text-[18px] font-medium text-brand-navy">{v}</p>
            <p className="text-[12px] text-[#777]">{n}</p>
            <p className="mt-2 text-[12.5px] leading-[1.75] text-[#555]">{s}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center justify-center gap-2 text-[12px] text-[#777]">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        「改善する」の結果をもとに、また「考える」に戻って繰り返す
      </p>
    </Frame>
  )
}

// 図：種類 × 段階のマトリクス
function TypeMatrix() {
  // 2: 主に担当 / 1: 会社によって担当 / 0: 担当しないことが多い
  const rows: [string, number[]][] = [
    ['総合広告代理店', [1, 2, 2, 1]],
    ['戦略コンサルティング', [2, 0, 0, 1]],
    ['戦略〜実行まで担うマーケティング会社', [2, 2, 2, 2]],
    ['広告運用の代行', [0, 1, 2, 2]],
    ['SNS運用の代行', [0, 2, 2, 1]],
    ['インフルエンサーマーケティング会社', [1, 1, 2, 1]],
    ['SEO・コンテンツの会社', [1, 2, 1, 2]],
    ['Web制作・デザイン会社', [0, 2, 0, 0]],
  ]
  const mark = (v: number) =>
    v === 2 ? <span className="text-[17px] text-brand">●</span> : v === 1 ? <span className="text-[17px] text-brand/50">○</span> : <span className="text-[14px] text-[#c8c8c8]">－</span>
  return (
    <Frame className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-separate border-spacing-y-1.5 text-[13px]">
        <thead>
          <tr>
            <th className="w-[44%]" />
            {PHASES.map((p) => (
              <th key={p} scope="col" className="rounded-sm bg-brand-navy px-2 py-2 text-[12px] font-medium text-white">{p}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([n, v]) => (
            <tr key={n} className="bg-white">
              <th scope="row" className={`rounded-l-sm px-3 py-2.5 text-left font-medium ${v.every((x) => x === 2) ? 'text-brand' : 'text-[#222]'}`}>{n}</th>
              {v.map((x, i) => (
                <td key={i} className={`text-center ${i === 3 ? 'rounded-r-sm' : ''}`}>{mark(x)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  )
}

// 図：フローチャート
function TypeFlowchart() {
  const Q = ({ children }: { children: ReactNode }) => (
    <div className="rounded-md bg-brand-navy px-4 py-3 text-center text-[14px] font-medium text-white">{children}</div>
  )
  const A = ({ label, children }: { label: string; children: ReactNode }) => (
    <div className="flex items-start gap-2">
      <span className={`mt-1 shrink-0 rounded-full px-2 py-0.5 font-inter text-[11px] font-semibold ${label === 'YES' ? 'bg-brand text-white' : 'bg-[#e9ecf3] text-[#555]'}`}>{label}</span>
      <div className="flex-1">{children}</div>
    </div>
  )
  const R = ({ children }: { children: ReactNode }) => (
    <p className="rounded-md bg-white px-3 py-2.5 text-[13.5px] font-medium leading-snug text-brand-navy ring-1 ring-brand/30">→ {children}</p>
  )
  return (
    <Frame>
      <div className="mx-auto max-w-[620px] space-y-3">
        <Q>Q1. 誰に何を伝えるか（戦略）は決まっている？</Q>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <A label="NO">
              <div className="space-y-2">
                <Q>Q2. 実行まで社内でできる体制がある？</Q>
                <A label="YES"><R>戦略コンサルティング会社</R></A>
                <A label="NO"><R>戦略から実行まで担うマーケティング会社</R></A>
              </div>
            </A>
          </div>
          <div className="space-y-3">
            <A label="YES">
              <div className="space-y-2">
                <Q>Q3. 一番伸ばしたいのは？</Q>
                <p className="text-[12.5px] text-[#555]">Web広告の成果 → <b className="font-medium text-brand-navy">広告運用の代行</b></p>
                <p className="text-[12.5px] text-[#555]">SNS・口コミ → <b className="font-medium text-brand-navy">インフルエンサー・SNS運用の会社</b></p>
                <p className="text-[12.5px] text-[#555]">検索からの集客 → <b className="font-medium text-brand-navy">SEO・コンテンツの会社</b></p>
                <p className="text-[12.5px] text-[#555]">全国的な認知 → <b className="font-medium text-brand-navy">総合広告代理店</b></p>
                <p className="text-[12.5px] text-[#555]">制作物だけ → <b className="font-medium text-brand-navy">Web制作・デザイン会社</b></p>
              </div>
            </A>
          </div>
        </div>
      </div>
    </Frame>
  )
}

// 図：複数社に頼むときの体制
function TeamHub() {
  const vendors = ['広告運用の会社', 'SNS・インフルエンサーの会社', 'Web制作の会社', 'SEOの会社']
  return (
    <Frame>
      <div className="mx-auto max-w-[560px] text-center">
        <div className="rounded-md bg-brand-navy px-4 py-3 text-white">
          <p className="text-[14.5px] font-medium">全体を見て判断する役割</p>
          <p className="mt-0.5 text-[11.5px] text-white/75">社内の責任者、または戦略から見るマーケティング会社</p>
        </div>
        <p className="py-1.5 text-[11.5px] text-[#777]">目標の数字・ターゲット・伝えることを共有 ／ 結果をまとめて確認</p>
        <div className="mx-auto h-4 w-px bg-brand/40" />
        <div className="mx-[12.5%] h-px bg-brand/40" />
        <ul className="grid grid-cols-2 gap-2 pt-3 md:grid-cols-4">
          {vendors.map((v) => (
            <li key={v} className="rounded-md bg-white px-2 py-3 text-[12.5px] font-medium leading-snug text-[#333] ring-1 ring-[#e3e2dd]">{v}</li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

// 図：インフルエンサー会社の3タイプ
function InfluencerTypes() {
  const cols = ['設計', '人選・依頼', '投稿管理', 'SNS運用', '広告活用', '効果検証']
  const rows: [string, number[]][] = [
    ['キャスティング中心', [0, 2, 2, 0, 0, 1]],
    ['SNS運用込み', [1, 2, 2, 2, 1, 1]],
    ['戦略〜広告活用まで一貫', [2, 2, 2, 1, 2, 2]],
  ]
  return (
    <Frame className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-separate border-spacing-1.5 text-[12.5px]">
        <thead>
          <tr>
            <th />
            {cols.map((c) => (
              <th key={c} scope="col" className="rounded-sm bg-brand-navy px-1.5 py-2 font-medium text-white">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([n, v]) => (
            <tr key={n}>
              <th scope="row" className="whitespace-nowrap pr-2 text-left text-[13px] font-medium text-[#222]">{n}</th>
              {v.map((x, i) => (
                <td key={i} className={`h-9 rounded-sm ${x === 2 ? 'bg-brand' : x === 1 ? 'bg-brand/25' : 'bg-[#f0f1f4]'}`} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 flex flex-wrap gap-4 text-[11.5px] text-[#666]">
        <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-sm bg-brand" />主に担当</span>
        <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-sm bg-brand/25" />会社によって担当</span>
        <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-sm bg-[#f0f1f4]" />担当しないことが多い</span>
      </p>
    </Frame>
  )
}

// 図：成果につなげるサイクル
function InfluencerCycle() {
  const steps = [
    ['設計', '誰に何を伝えるか'],
    ['キャスティング', '顧客に近い人を選ぶ'],
    ['投稿', '伝えるポイントと表現ルールを共有'],
    ['計測', 'URL・クーポン・LINE登録'],
    ['広告活用', '成果の良い投稿を広告配信'],
    ['改善', 'LP・導線・次の企画へ'],
  ]
  return (
    <Frame>
      <ol className="grid grid-cols-2 gap-2.5 md:grid-cols-6 md:gap-2">
        {steps.map(([t, s], i) => (
          <li key={t} className="relative rounded-md bg-white p-3 text-center ring-1 ring-[#e3e8f2]">
            <Num n={i + 1} className="mx-auto" />
            <p className="mt-2 text-[13.5px] font-medium text-brand-navy">{t}</p>
            <p className="mt-1 text-[11.5px] leading-snug text-[#666]">{s}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center justify-center gap-2 text-[12px] text-[#777]">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        「改善」の結果を次の「設計」に生かして繰り返す
      </p>
    </Frame>
  )
}

// 図：広告表記のOK / NG（架空の投稿イメージ）
function StealthOkNg() {
  const Post = ({ ok }: { ok: boolean }) => (
    <div className={`overflow-hidden rounded-xl bg-white ring-2 ${ok ? 'ring-brand' : 'ring-[#c2412d]'}`}>
      <div className="flex items-center gap-2 border-b border-[#eee] px-3 py-2">
        <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#f5c6d6] to-[#c9d8f5]" />
        <p className="text-[12px] font-medium text-[#222]">creator_sample</p>
        {ok && <span className="ml-auto rounded-sm bg-[#222] px-1.5 py-0.5 text-[10.5px] font-medium text-white">広告</span>}
      </div>
      <div className="flex h-24 items-center justify-center bg-gradient-to-br from-[#eef3fb] to-[#f8eef2] text-[11px] text-[#999]">投稿の画像・動画</div>
      <div className="space-y-1 px-3 py-2.5 text-[12px] leading-[1.7] text-[#333]">
        {ok ? (
          <>
            <p><b className="font-semibold">【PR】○○社の新商品を使ってみました</b></p>
            <p>使ってみて良かったところは…</p>
            <p className="text-brand">#○○ #スキンケア</p>
          </>
        ) : (
          <>
            <p>最近ずっと使ってる、お気に入りのアイテム♡</p>
            <p>使ってみて良かったところは…</p>
            <p className="text-brand">#スキンケア #美容 #コスメ #新作 #おすすめ #毎日 #愛用 #pr</p>
          </>
        )}
      </div>
      <p className={`px-3 py-2 text-[12px] font-medium ${ok ? 'bg-brand-tint text-brand' : 'bg-[#fdf0ed] text-[#c2412d]'}`}>
        {ok ? 'OK：冒頭で、広告だとすぐ分かる' : 'NG：ハッシュタグに埋もれて分かりにくい'}
      </p>
    </div>
  )
  return (
    <Frame>
      <div className="mx-auto grid max-w-[560px] gap-4 sm:grid-cols-2">
        <Post ok />
        <Post ok={false} />
      </div>
    </Frame>
  )
}

// 図：Faise の支援範囲（流れの4段階に5つのサービス）
function FaiseScope() {
  const cols: [string, [string, string][]][] = [
    ['考える', [['戦略・コンセプト設計', '分析・コンセプト・集客計画']]],
    ['つくる', [['広告制作', 'SNS広告の動画・画像、LP'], ['SNS運用', '投稿・ショート動画づくり']]],
    ['届ける', [['インフルエンサーマーケティング', '選定・依頼・投稿管理'], ['SNS運用', 'アカウントの運用・発信']]],
    ['伸ばす', [['広告運用', 'Google・Meta広告、CPA改善']]],
  ]
  return (
    <Frame>
      <ol className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
        {cols.map(([phase, list], i) => (
          <li key={phase} className="overflow-hidden rounded-md bg-white ring-1 ring-[#e3e8f2]">
            <p className="bg-gradient-to-r from-brand-sky to-brand px-3 py-1.5 text-center text-[12.5px] font-medium text-white">
              <span className="font-inter text-[10px] tracking-[0.15em] opacity-80">STEP {i + 1}</span>　{phase}
            </p>
            <ul className="space-y-2 p-3">
              {list.map(([n, d]) => (
                <li key={n}>
                  <p className="text-[13px] font-medium leading-snug text-brand-navy">{n}</p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#666]">{d}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-center text-[12px] text-[#666]">戦略から実行・改善まで一貫して担当（一部のサービスだけのご相談も可能）</p>
    </Frame>
  )
}

const FIGURES: Record<FigureId, () => JSX.Element> = {
  'scope-bar': ScopeBar,
  'five-steps': FiveSteps,
  'purpose-map': PurposeMap,
  'six-points': SixPoints,
  signals: Signals,
  'four-phases': FourPhases,
  'type-matrix': TypeMatrix,
  'type-flowchart': TypeFlowchart,
  'team-hub': TeamHub,
  'influencer-types': InfluencerTypes,
  'influencer-cycle': InfluencerCycle,
  'stealth-ok-ng': StealthOkNg,
  'faise-scope': FaiseScope,
}

export default function GuideFigure({ id, caption }: { id: FigureId; caption: string }) {
  const F = FIGURES[id]
  return (
    <figure className="mt-8">
      <F />
      <figcaption className="mt-2.5 text-center text-[12.5px] tracking-[0.03em] text-[#777]">{caption}</figcaption>
    </figure>
  )
}
