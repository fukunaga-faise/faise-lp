import { testimonials } from '@/lib/faise-tokyo'
import { PREVIEW } from '@/lib/preview'
import { Head, keepHyphens, pad, wrap } from './ui'

// お客様の声。本物のコメントは faise-tokyo.ts の testimonials に入れる。
// 1件もないあいだ、公開版では欄ごと出さない。プレビューにだけ、差し替え用の枠を3つ出す
const slots = Array.from({ length: 3 }, () => ({ quote: '[CLIENT QUOTE]', name: '[Name]', title: '[Title, Company / Country]' }))

export default function Testimonials() {
  const items = testimonials.length ? testimonials : PREVIEW ? slots : []
  if (!items.length) return null
  return (
    <section id="testimonials" className={`bg-paper ${pad}`}>
      <div className={wrap}>
        <Head jp="お客様の声">What our clients say</Head>
        <ul className="mt-8 grid gap-10 md:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((t, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col border-t-2 border-ink pt-6">
                <blockquote className="text-[20px] font-medium leading-[1.4] tracking-[-0.02em] md:text-[22px]">
                  <p>“{keepHyphens(t.quote)}”</p>
                </blockquote>
                <figcaption className="mt-auto pt-6 text-[16px] leading-[1.4]">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-mute">{t.title}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
