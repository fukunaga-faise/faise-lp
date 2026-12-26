import Image from 'next/image'

// セクションの背景に薄く重ねる和の絵（AI 生成、scripts/generate-japan-backdrops.mjs）。飾りなので読み上げない。
// 親の section には backdropHost を付ける（絵は背景色の上、本文の下に入る）。位置・大きさ・濃さは className で決める。
export const backdropHost = 'relative isolate overflow-hidden'
export type BackdropName = 'fuji' | 'tokyo' | 'pine' | 'sakura' | 'alley' | 'waves' | 'waves-light' | 'alley-light'
export default function Backdrop({ name, className, sizes = '(min-width: 1024px) 60vw, 120vw' }: { name: BackdropName; className: string; sizes?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute print:hidden -z-10 aspect-[3/2] select-none ${className}`}>
      <Image src={`/images/tokyo/backdrop/${name}.webp`} alt="" fill sizes={sizes} quality={60} className="object-cover" />
    </div>
  )
}
