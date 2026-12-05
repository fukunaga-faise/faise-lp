import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { ClanCards, CompareSection, FounderSection, PromisesFull } from '@/components/ninja/sections'
import { SectionHead, container } from '@/components/ninja/ui'
import { clanSection, ninjaMeta } from '@/lib/japan-ninja'

// About：4人（the clan）・5つの約束・選択肢の比較・代表と会社情報
export const metadata = subPageMetadata('about')

export default function Page() {
  return (
    <SubPage page="about" pageType="AboutPage" lead={ninjaMeta.definition}>
      <section id="clan" className="scroll-mt-16 bg-washi bg-seigaiha py-20 md:py-28">
        <div className={container}>
          <SectionHead en="Clan" label={clanSection.label} title={clanSection.h2} />
          <p data-fx className="mx-auto mt-6 max-w-[44em] text-center text-[15.5px] leading-[1.85] text-[#555]">
            {clanSection.lead}
          </p>
          <div className="mt-12">
            <ClanCards />
          </div>
        </div>
      </section>
      <PromisesFull />
      <CompareSection />
      <FounderSection full />
    </SubPage>
  )
}
