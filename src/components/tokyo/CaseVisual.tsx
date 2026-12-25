import Image from 'next/image'
import type { Photo } from '@/lib/tokyo-photos'

// 写真を枠いっぱいに敷く
export function PhotoFill({ p, sizes, priority = false, decorative = false }: { p: Photo; sizes: string; priority?: boolean; decorative?: boolean }) {
  return <Image src={p.src} alt={decorative ? '' : p.alt} fill priority={priority} sizes={sizes} className={`object-cover ${p.pos ?? 'object-center'}`} />
}
