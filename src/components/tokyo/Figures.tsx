// 写真（Illustrative）と組み合わせて使う。split は写真と左右に並べるとき。
// ブランド名も商品写真も出せない事例の見せ方：資料の数字だけを大きく置く。1つ目の数字を主役にする。
export type Figure = { value: string; label: string }
export type Compare = { label: string; pct: number }[]
export default function Figures({ items, compare, dark = false, card = false, split = false, className = '' }: { items: Figure[]; compare?: Compare; dark?: boolean; card?: boolean; split?: boolean; className?: string }) {
  const [main, ...rest] = items
  const sub = dark ? 'text-white/80' : 'text-mute'
  return (
    <dl className={`flex flex-col justify-between gap-8 ${dark ? 'on-dark bg-ink text-white' : 'bg-sand text-ink'} ${card ? 'p-6 md:p-7' : 'p-6 md:p-10'} ${className}`}>
      <div className={compare ? `grid gap-6 ${card ? 'lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-9' : ''}` : ''}>
        <div className="flex flex-col-reverse justify-end">
          <dt className={`mt-3 max-w-[22em] text-[17px] leading-[1.35] ${sub}`}>{main.label}</dt>
          <dd className={`t-num ${dark ? 'text-accent' : 'text-accent-deep'} ${card ? 'text-[clamp(64px,19vw,84px)] md:text-[clamp(64px,7vw,108px)]' : 'text-[clamp(52px,17.5vw,150px)] ' + (split ? ' lg:text-[clamp(84px,8.6vw,132px)]' : ' lg:text-[clamp(96px,11vw,168px)]')}`}>{main.value}</dd>
        </div>
        {compare && (
          <div className="space-y-2.5">
            {compare.map((b, i) => (
              <div key={b.label}>
                <dt className={`text-[15px] leading-[1.35] ${sub}`}>{b.label}</dt>
                <dd className="mt-1">
                  <span className="sr-only">{b.pct} on a scale of 100</span>
                  <span aria-hidden="true" className={`block h-4 ${i ? (dark ? 'bg-accent' : 'bg-accent-deep') : dark ? 'bg-white/45' : 'bg-ink/45'}`} style={{ width: `${b.pct}%` }} />
                </dd>
              </div>
            ))}
          </div>
        )}
      </div>
      {rest.length > 0 && (
        <div className={`grid gap-x-5 gap-y-6 border-t pt-5 ${dark ? 'border-white/30' : 'border-ink/25'} ${rest.length === 1 ? '' : rest.length === 2 ? 'grid-cols-2' : card ? 'grid-cols-2 lg:grid-cols-3' : split ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'}`}>
          {rest.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className={`mt-2 max-w-[16em] text-[15px] leading-[1.35] ${sub}`}>{f.label}</dt>
              <dd className={`t-num ${card ? 'text-[clamp(34px,3.4vw,50px)]' : split ? 'text-[clamp(38px,3.6vw,54px)]' : 'text-[clamp(38px,4.6vw,68px)]'}`}>{f.value}</dd>
            </div>
          ))}
        </div>
      )}
    </dl>
  )
}
