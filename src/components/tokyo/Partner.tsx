import { CTA, LP_PATH, lpMeta, partner } from '@/lib/faise-tokyo'
import Backdrop, { backdropHost } from './Backdrop'
import { Button, keepHyphens, wrap } from './ui'

// ヒーローとロゴのすぐ下：Faise が何者か。文言は faise-tokyo.ts。成果の数字は次の Case studies だけに出す
export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" className={`bg-white ${backdropHost}`}>
      <Backdrop name="tokyo" sizes="(min-width: 768px) 100vw, 170vw" className="bottom-0 left-1/2 w-[170%] -translate-x-1/2 opacity-25 md:w-full md:opacity-35 lg:[mask-image:linear-gradient(to_right,black_48%,rgba(0,0,0,.5)_60%)]" />
      <div className={`${wrap} pb-24 pt-10 md:pb-28 md:pt-14 lg:pb-32 lg:pt-16`}>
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
            <p className="mt-4 max-w-[34em] text-[16px] leading-[1.5] text-[#2B2B2A]">{lpMeta.definition}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8 lg:flex-col xl:flex-row">
              <Button id="partner_book" placement="partner" tone="ink" arrow>{CTA.contact}</Button>
              <Button id="hero_work" placement="partner" href={`${LP_PATH}#work`} tone="outline" className="bg-white">{CTA.explore}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
