import type { ReactNode } from 'react'
import TrackedAnchor from '@/components/TrackedAnchor'
import { CTA, LP_PATH, keyResults, partner } from '@/lib/faise-tokyo'
import { stepPhotos } from '@/lib/tokyo-photos'
import { PhotoFill } from './CaseVisual'
import { MissingSlot } from './Placeholder'
import { Button, keepHyphens, wrap } from './ui'

// ヒーロー直下：Faise が何者か（メッセージ）→ どう支援するか（3ステップ）→ 成果（数字）。
// 文言と数字は faise-tokyo.ts、写真は tokyo-photos.ts の stepPhotos を差し替える。
const icons: Record<string, ReactNode> = {
  understand: <><circle cx="14" cy="14" r="9.5" /><path d="m21 21 8 8" /></>,
  connect: <><circle cx="16" cy="11" r="4.5" /><path d="M7.5 27v-1.5a8.5 8.5 0 0 1 17 0V27M8.5 14.5a3.5 3.5 0 1 1 1-6.6M23.5 14.5a3.5 3.5 0 1 0-1-6.6M1.5 24v-.5a6 6 0 0 1 4.5-5.8M30.5 24v-.5a6 6 0 0 0-4.5-5.8" /></>,
  scale: <path d="M4 28v-6h5v6zM13.5 28V15h5v13zM23 28V5h5v23z" />,
}

export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="bg-white">
      <div className={`${wrap} pt-10 md:pt-14 lg:pt-16`}>
        <p className="flex items-center gap-4 whitespace-nowrap text-[14px] font-semibold uppercase leading-none tracking-[0.01em] text-accent-deep md:text-[17px]">
          {partner.eyebrow}
          <span aria-hidden="true" className="hidden h-px w-10 bg-accent min-[360px]:block md:w-16" />
        </p>
        <div className="mt-5 grid gap-6 md:mt-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <h2 id="partner-title" className="font-head text-[clamp(36px,12vw,84px)] leading-[0.98] !tracking-[-0.045em] lg:text-[clamp(72px,7vw,108px)]">
            {partner.h2.map((l) => <span key={l} className="block">{l} </span>)}
          </h2>
          <div className="lg:pt-2">
            <p className="max-w-[34em] text-[17px] leading-[1.5] tracking-[-0.01em] text-[#2B2B2A] md:text-[19px] lg:text-[clamp(18px,1.45vw,21px)]">{keepHyphens(partner.body)}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8 lg:flex-col xl:flex-row">
              <Button id="hero_book" placement="hero" lpEvent="hero_book_call_click" tone="ink" arrow>{CTA.bookHero}</Button>
              <Button id="hero_work" placement="hero" href={`${LP_PATH}#work`} tone="outline">{CTA.explore}</Button>
            </div>
          </div>
        </div>

        <ol className="mt-10 divide-y divide-line border-t border-ink md:mt-12 lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:py-7">
          {partner.steps.map((s, i) => (
            <li key={s.id} className={`flex items-center gap-3 py-4 md:gap-8 lg:items-stretch lg:gap-2 lg:py-0 ${i ? 'lg:pl-7' : ''} ${i < 2 ? 'lg:pr-7' : ''}`}>
              <div className="relative z-10 flex min-w-0 flex-1 items-center gap-3 md:gap-8 lg:flex-col lg:items-start lg:gap-6 lg:pt-2">
                <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-8 w-8 shrink-0 text-accent md:h-11 md:w-11">{icons[s.id]}</svg>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-bold leading-[1.15] tracking-[-0.03em] md:text-[26px] lg:text-[clamp(20px,1.55vw,23px)] min-[1360px]:whitespace-nowrap">
                    <span className="text-accent-deep">{`0${i + 1}.`}</span> {s.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.35] text-mute md:text-[17px] lg:mt-2 lg:text-[16px]">{keepHyphens(s.body)}</p>
                </div>
              </div>
              <div className="relative hidden h-[80px] w-[72px] shrink-0 overflow-hidden bg-sand [clip-path:polygon(36%_0,100%_0,100%_100%,0_100%)] min-[360px]:block md:h-[120px] md:w-[180px] lg:h-[176px] lg:w-[clamp(104px,11vw,164px)]">
                <PhotoFill p={stepPhotos[s.id]} sizes="(min-width: 768px) 320px, 160px" />
              </div>
            </li>
          ))}
        </ol>

        <ul id="results" data-anchor aria-label="Key results" className="divide-y divide-line border-y border-ink md:grid md:grid-cols-[1fr_1.15fr_1.15fr] md:divide-x md:divide-y-0 lg:grid-cols-3">
          {keyResults.map((r, i) => (
            <li key={r.id}>
              <TrackedAnchor href={r.href} ctaId={`result_${r.id}`} ctaText={r.title} placement="results" className={`group flex items-center gap-3 py-4 md:h-full md:flex-col md:items-start md:gap-2 md:py-6 md:pr-3 min-[1360px]:flex-row min-[1360px]:items-center min-[1360px]:gap-5 ${i ? 'md:pl-6 lg:pl-7' : ''}`}>
                <span className="t-num w-[3.4em] shrink-0 text-[clamp(35px,11.3vw,50px)] group-hover:text-accent-deep md:w-auto md:text-[clamp(46px,4.4vw,66px)]">{r.value}</span>
                <span className="max-w-[9.6em] text-[15px] font-semibold leading-[1.25] tracking-[-0.015em] md:max-w-none md:text-[16px] min-[1360px]:max-w-[9.5em]">{keepHyphens(r.title)}</span>
              </TrackedAnchor>
            </li>
          ))}
        </ul>
        <MissingSlot id="client-logos" className="mt-5">Client logos appear here once each brand has approved the use of its logo.</MissingSlot>
      </div>
    </section>
  )
}
