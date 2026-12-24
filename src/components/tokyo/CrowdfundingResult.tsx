import { crowdfunding as d } from '@/lib/faise-tokyo'

// AI 翻訳イヤホンの Makuake の結果。数字を大きく見せ、下の棒は目標額（1/108 の位置）と実績の実際の比率。
// クライアント名・商品名・商品写真は出さない。compact は事例一覧などの狭い枠用。
export default function CrowdfundingResult({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const [main, ...rest] = d.kpis
  return (
    <div className={`on-dark bg-ink text-white ${compact ? 'p-6 md:p-9' : 'p-6 md:p-12 lg:p-14'} ${className}`}>
      <dl className={compact ? 'grid grid-cols-2 gap-x-6 gap-y-8' : 'grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-[1.75fr_1.15fr_1fr] lg:items-end lg:gap-x-10'}>
        <div className={`flex flex-col-reverse justify-end ${compact ? 'col-span-2' : 'col-span-2 lg:col-span-1'}`}>
          <dt className="mt-3 text-[16px] text-white/80 md:text-[18px]">{main.label}</dt>
          <dd className={`t-num text-accent ${compact ? 'text-[clamp(60px,20vw,110px)] lg:text-[clamp(72px,9vw,132px)]' : 'text-[clamp(60px,20vw,132px)] lg:text-[clamp(78px,11.4vw,176px)]'}`}>{main.value}</dd>
        </div>
        {rest.map((k) => (
          <div key={k.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-3 text-[16px] text-white/80 md:text-[18px]">{k.label}</dt>
            <dd className={`t-num ${compact ? 'text-[clamp(50px,5vw,76px)]' : 'text-[clamp(54px,7.4vw,116px)]'}`}>{k.value}</dd>
          </div>
        ))}
      </dl>
      <div className={compact ? 'mt-8' : 'mt-10 md:mt-12'}>
        <div aria-hidden="true" className="relative h-5 bg-accent">
          <span className="absolute -bottom-2 -top-2 w-[3px] bg-white" style={{ left: `${100 / 108}%` }} />
        </div>
        <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[15px] md:text-[16px]">
          <p><strong className="font-semibold">Funding goal</strong> <span className="text-white/75">(100%)</span></p>
          <p><strong className="font-semibold">¥32.4M raised</strong> <span className="text-white/75">(10,800% of goal)</span></p>
        </div>
      </div>
    </div>
  )
}
