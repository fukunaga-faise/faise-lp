import type { ReactNode } from 'react'
import { CTA, LP_PATH, partner } from '@/lib/faise-tokyo'
import { stepPhotos } from '@/lib/tokyo-photos'
import { PhotoFill } from './CaseVisual'
import { MissingSlot } from './Placeholder'
import { Button, keepHyphens, wrap } from './ui'

// ヒーロー直下：Faise が何者か（メッセージ）→ どう支援するか（3ステップ）。成果の数字は下の Case Studies だけに出す。
// 文言と数字は faise-tokyo.ts、写真は tokyo-photos.ts の stepPhotos を差し替える。
const icons: Record<string, ReactNode> = {
  strategy: <><circle cx="14" cy="14" r="10" /><path d="m21.5 21.5 7.5 7.5M9.5 17.5v-3M14 17.5v-7M18.5 17.5V13" /></>,
  creators: <><circle cx="16" cy="11" r="4.5" /><path d="M7.5 27v-1.5a8.5 8.5 0 0 1 17 0V27M8.5 14.5a3.5 3.5 0 1 1 1-6.6M23.5 14.5a3.5 3.5 0 1 0-1-6.6M1.5 24v-.5a6 6 0 0 1 4.5-5.8M30.5 24v-.5a6 6 0 0 0-4.5-5.8" /></>,
  growth: <><path d="M2.5 4.5h4l4 16h14l4-11.5H7.8" /><circle cx="12.5" cy="26" r="2.2" /><circle cx="22.5" cy="26" r="2.2" /></>,
}

export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="bg-white">
      <div className={`${wrap} pt-10 md:pt-14 lg:pt-16`}>
        <p className="flex items-center gap-4 text-[clamp(12px,3.7vw,14px)] font-semibold uppercase leading-none tracking-[0.01em] text-accent-deep md:text-[17px]">
          {partner.eyebrow}
          <span aria-hidden="true" className="hidden h-px w-10 bg-accent sm:block md:w-16" />
        </p>
        <div className="mt-5 grid gap-6 md:mt-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <h2 id="partner-title" className="font-head text-[clamp(36px,12vw,84px)] leading-[0.98] !tracking-[-0.045em] lg:text-[clamp(72px,7vw,108px)]">
            {partner.h2.map((l) => <span key={l} className="block">{l} </span>)}
          </h2>
          <div className="lg:pt-2">
            <p className="max-w-[34em] text-[17px] leading-[1.5] tracking-[-0.01em] text-[#2B2B2A] md:text-[19px] lg:text-[clamp(18px,1.45vw,21px)]">{keepHyphens(partner.body)}</p>
            <p className="mt-4 max-w-[34em] text-[17px] leading-[1.5] tracking-[-0.01em] text-mute md:text-[18px]">{partner.audience}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8 lg:flex-col xl:flex-row">
              <Button id="partner_book" placement="partner" tone="ink" arrow>{CTA.strategy}</Button>
              <Button id="hero_work" placement="partner" href={`${LP_PATH}#work`} tone="outline">{CTA.explore}</Button>
            </div>
          </div>
        </div>

        {/* PC は3列、それ以外は縦並び。どちらも左が文章、右が斜めに切り抜いた写真 */}
        <ol id="results" data-anchor aria-label="How we help" className="mt-10 divide-y divide-line border-y border-ink md:mt-12 lg:grid lg:grid-cols-[1fr_1.075fr_1fr] lg:divide-x lg:divide-y-0 lg:py-9">
          {partner.steps.map((s, i) => (
            <li key={s.id} className={`flex items-stretch gap-3 py-6 md:gap-10 md:py-8 lg:gap-3 lg:py-0 xl:gap-4 ${i ? 'lg:pl-6 xl:pl-8' : ''} ${i < 2 ? 'lg:pr-6 xl:pr-8' : ''}`}>
              <div className="min-w-0 flex-1 md:self-center lg:self-start lg:pt-1">
                <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9 text-accent md:h-12 md:w-12">{icons[s.id]}</svg>
                <h3 className="mt-3 text-[20px] font-bold leading-[1.15] tracking-[-0.035em] md:mt-5 md:text-[30px] lg:min-h-[3.45em] lg:text-[clamp(20px,1.64vw,24px)] min-[1360px]:min-h-[2.3em]">
                  <span className="text-accent">{`0${i + 1}.`}</span> {s.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.45] text-mute md:mt-3 md:max-w-[30em] md:text-[17px] lg:text-[15px] xl:text-[16px]">{keepHyphens(s.body)}</p>
              </div>
              <div className="relative min-h-[190px] w-[32%] max-w-[150px] shrink-0 overflow-hidden bg-sand [clip-path:polygon(30%_0,100%_0,100%_100%,0_100%)] md:h-[260px] md:w-[270px] md:max-w-none lg:h-auto lg:min-h-[320px] lg:w-[41%]">
                <PhotoFill p={stepPhotos[s.id]} sizes="(min-width: 1024px) 16vw, (min-width: 768px) 270px, 150px" />
              </div>
            </li>
          ))}
        </ol>
        <MissingSlot id="client-logos" className="mt-5">Client logos appear here once each brand has approved the use of its logo.</MissingSlot>
      </div>
    </section>
  )
}
