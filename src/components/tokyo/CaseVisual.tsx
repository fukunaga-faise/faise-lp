import type { Visual } from '@/lib/faise-tokyo'

// 事例の数字を、実際の比率どおりの面積・長さで描く図。公開済みの比較（前後・目標比・旧広告比）だけを使い、途中の推移は描かない。
// 生成画像やダッシュボード風の絵の代わりに使う。
export default function CaseVisual({ visual, className = '' }: { visual: Visual; className?: string }) {
  if (visual === 'revenue')
    return (
      <figure className={`flex flex-col bg-accent p-6 text-white md:p-10 ${className}`}>
        <figcaption className="text-[15px]">Monthly revenue, before and 12 months later</figcaption>
        {/* 2本は同じ幅。高さだけを 1:10 にする（30px と 300px、42px と 420px） */}
        <div className="mt-auto grid grid-cols-2 items-end gap-4 pt-8 md:gap-6">
          <div>
            <p className="t-num mb-3 text-[clamp(32px,4.4vw,64px)]">¥3M</p>
            <div className="h-[30px] bg-white md:h-[42px]" />
          </div>
          <div className="flex h-[300px] items-start bg-white p-4 md:h-[420px] md:p-6">
            <p className="t-num text-[clamp(44px,6vw,88px)] text-accent">¥30M</p>
          </div>
        </div>
      </figure>
    )
  if (visual === 'goal')
    return (
      <figure className={`flex flex-col justify-between bg-ink p-6 text-white md:p-10 ${className}`}>
        <div aria-hidden="true" className="grid grid-cols-12 gap-[5px] md:gap-2">
          {Array.from({ length: 108 }, (_, i) => (
            <span key={i} className={`aspect-square ${i === 0 ? 'bg-white' : 'bg-accent'}`} />
          ))}
        </div>
        <figcaption className="mt-6 text-[15px] leading-[1.5] text-white/80">The white square is the funding goal. All 108 are what Japanese backers pledged.</figcaption>
      </figure>
    )
  if (visual === 'cpa')
    return (
      <figure className={`flex flex-col justify-between bg-[#E6E6E1] p-6 text-ink md:p-10 ${className}`}>
        <figcaption className="text-[15px] text-[#4A4A4A]">Cost per acquisition, compared</figcaption>
        <div className="mt-10 space-y-3">
          <div className="flex h-20 items-center bg-ink px-4 text-[15px] font-medium text-white md:h-28 md:px-6 md:text-[17px]">The brand’s previous ads</div>
          <div className="flex items-center">
            <div className="flex h-20 w-[72%] items-center bg-accent px-4 text-[15px] font-medium text-white md:h-28 md:px-6 md:text-[17px]">Creator-led ads</div>
            <p className="t-num w-[28%] pl-3 text-[clamp(26px,3.4vw,48px)] md:pl-4">−28%</p>
          </div>
        </div>
      </figure>
    )
  if (visual === 'product')
    return (
      <figure className={`relative flex items-center justify-center overflow-hidden bg-[#E6DDDA] p-8 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/japan-ninja/web/case-cyspera.webp" alt="Cyspera Intensive Pigment Corrector by scientis, 50 g tube" width={302} height={800} loading="lazy" decoding="async" className="h-full max-h-[440px] w-auto object-contain mix-blend-multiply" />
      </figure>
    )
  return null
}
