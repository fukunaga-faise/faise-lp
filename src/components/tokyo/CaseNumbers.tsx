import type { CaseStudy } from '@/lib/faise-tokyo'

// 事例ページの数字の帯。1つ目の数字を主役にして、比較の棒と残りの数字を右に並べる
export default function CaseNumbers({ stats, compare }: Pick<CaseStudy, 'stats' | 'compare'>) {
  const [main, ...rest] = stats
  return (
    <section aria-label="Results" className="on-dark bg-ink text-white">
      <dl className="mx-auto grid w-full max-w-[1480px] gap-10 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:py-20">
        <div className="flex flex-col-reverse justify-end lg:col-span-5">
          <dt className="mt-5 max-w-[18em] text-[18px] leading-[1.35] text-white/80 md:text-[20px]">{main.label}</dt>
          <dd className="t-num whitespace-nowrap text-[clamp(72px,21vw,150px)] text-accent lg:text-[clamp(80px,8.3vw,128px)]">{main.value}</dd>
        </div>
        <div className="space-y-9 lg:col-span-7">
          {compare && (
            <div className="space-y-4">
              {compare.map((b, i) => (
                <div key={b.label}>
                  <dt className="text-[16px] leading-[1.35] text-white/85">{b.label}</dt>
                  <dd className="mt-2">
                    <span className="sr-only">{b.pct} on a scale of 100</span>
                    <span aria-hidden="true" className={`block h-6 min-w-[4px] md:h-8 ${i ? 'bg-accent' : 'bg-white/45'}`} style={{ width: `${b.pct}%` }} />
                  </dd>
                </div>
              ))}
            </div>
          )}
          <div className={`grid gap-x-6 gap-y-8 border-t border-white/30 pt-7 ${rest.length > 2 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
            {rest.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 max-w-[15em] text-[16px] leading-[1.4] text-white/80">{f.label}</dt>
                <dd className="t-num text-[clamp(44px,5vw,76px)]">{f.value}</dd>
              </div>
            ))}
          </div>
        </div>
      </dl>
    </section>
  )
}
