import Image from 'next/image'
import SubPage, { Block, LinkRows, Lines, Stats, Steps, faqLd, subPageMetadata } from '@/components/tokyo/SubPage'
import { FaqRows, wrap } from '@/components/tokyo/ui'
import { GUIDES_PATH, casePath, visibleWork } from '@/lib/faise-tokyo'
import { influencer, influencerFaq, pages } from '@/lib/tokyo-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'

// インフルエンサーマーケティング（検索で最も多いテーマ）の詳細ページ
export const metadata = subPageMetadata(pages.influencer)

export default function Page() {
  const url = `${SITE_URL}${pages.influencer.path}`
  const reels = visibleWork.filter((w) => w.key.startsWith('reel-'))
  const ld = [
    { '@type': 'Service', '@id': `${url}#service`, name: 'Influencer marketing in Japan by Faise Japan', serviceType: ['Influencer marketing agency in Japan', 'Influencer casting', 'Creator content for ads'], description: influencer.answer, url, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Japan' }, availableLanguage: ['English', 'Japanese'] },
    faqLd(url, influencerFaq),
  ]
  return (
    <SubPage page={pages.influencer} ld={ld} lead={influencer.answer}>
      <Block title="Our creator network">
        <Stats items={influencer.stats} />
        <p className="mt-9 text-mute">{influencer.categories}</p>
      </Block>
      {reels.length > 0 && (
        <section className="bg-paper py-14 md:py-24">
          <div className={wrap}>
            <h2 className="t-h2">Recent creator content.</h2>
            <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {reels.map((w) => {
                const img = <Image src={w.img} alt={w.alt} width={w.w} height={w.h} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-[9/14] w-full object-cover" />
                return (
                  <li key={w.key} className="last:hidden md:last:block">
                    {w.href ? <a href={w.href} target="_blank" rel="noopener" className="block">{img}</a> : img}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}
      <Block title="How we run a campaign">
        <Steps items={influencer.steps} />
      </Block>
      <Block title="Campaign types" tint>
        <Lines items={influencer.types} />
      </Block>
      <Block title="Ways to start">
        <p className="t-lead max-w-[38em]">{influencer.fee}</p>
      </Block>
      <Block title="Results and guides" tint>
        <LinkRows
          items={[
            { title: 'K-beauty brand', body: '100M+ views across 7 Instagram Reels by one ambassador creator.', href: casePath('k-beauty-viral-reels') },
            { title: 'Portable power station', body: '28% lower CPA, with 100+ creators and 50M+ views.', href: casePath('power-station') },
            { title: 'Korean makeup brand', body: 'A Japanese creator advised on a new lip line.', href: casePath('makeup-creator-collaboration') },
            { title: 'Influencer marketing in Japan: the guide', body: 'How it works and what to check before you start.', href: `${GUIDES_PATH}/influencer-marketing-japan` },
          ]}
        />
      </Block>
      <Block title="Common questions">
        <FaqRows items={influencerFaq} />
      </Block>
    </SubPage>
  )
}
