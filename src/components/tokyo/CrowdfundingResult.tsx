import Image from 'next/image'
import { crowdfunding as d } from '@/lib/faise-tokyo'

// AI 翻訳イヤホンの Makuake の結果。写真と数字を1枚のパネルにまとめる。下の棒は目標額（1/108 の位置）と実績の実際の比率。
// 写真は代表から受け取ったイメージ画像（2026-12-24）。実際の商品ではないので注記を必ず出し、クライアント名・商品名は出さない。
// compact は事例一覧などの狭い枠用で、写真を上に置く。
export default function CrowdfundingResult({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const [main, ...rest] = d.kpis
  return (
    <div className={`on-dark bg-ink text-white ${compact ? '' : 'lg:grid lg:grid-cols-2'} ${className}`}>
      <figure className={`relative aspect-[3/2] overflow-hidden ${compact ? 'lg:aspect-[16/9]' : 'lg:order-2 lg:aspect-auto'}`}>
        <Image
          src="/images/tokyo/ai-earbuds.webp"
          alt="Black wireless earbuds in an open charging case, next to a phone showing real-time translation and voice memo features in Japanese"
          fill
          sizes={compact ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 50vw, 100vw'}
          className="object-cover object-[28%_50%]"
        />
        <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-3 py-1.5 text-[13px] text-white">Illustrative image. Client is confidential.</figcaption>
      </figure>
      <div className={compact ? 'p-6 md:p-9' : 'p-6 md:p-10 lg:p-12'}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
          <div className="col-span-2 flex flex-col-reverse justify-end">
            <dt className="mt-3 text-[16px] text-white/80 md:text-[18px]">{main.label}</dt>
            <dd className="t-num text-[clamp(60px,20vw,132px)] text-accent lg:text-[clamp(72px,9vw,140px)]">{main.value}</dd>
          </div>
          {rest.map((k) => (
            <div key={k.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 text-[16px] text-white/80 md:text-[18px]">{k.label}</dt>
              <dd className={`t-num ${compact ? 'text-[clamp(46px,5vw,76px)]' : 'text-[clamp(46px,5.6vw,88px)]'}`}>{k.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 md:mt-10">
          <div aria-hidden="true" className="relative h-5 bg-accent">
            <span className="absolute -bottom-2 -top-2 w-[3px] bg-white" style={{ left: `${100 / 108}%` }} />
          </div>
          <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[15px] md:text-[16px]">
            <p><strong className="font-semibold">Funding goal</strong> <span className="text-white/75">(100%)</span></p>
            <p><strong className="font-semibold">¥32.4M raised</strong> <span className="text-white/75">(10,800% of goal)</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}
