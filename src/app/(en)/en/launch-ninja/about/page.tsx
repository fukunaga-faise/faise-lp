import Image from 'next/image'
import SubPage, { Block, Facts, Lines, LinkRows, subPageMetadata } from '@/components/tokyo/SubPage'
import { TextLink, wrap } from '@/components/tokyo/ui'
import { IMG, LP_PATH, company, founder, lpMeta, model } from '@/lib/faise-tokyo'
import { compare, pages } from '@/lib/tokyo-pages'

export const metadata = subPageMetadata(pages.about)

export default function Page() {
  return (
    <SubPage page={pages.about} pageType="AboutPage" lead={lpMeta.definition}>
      <section className="on-dark bg-ink py-16 text-white md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
          <Image src={IMG('founder')} alt={`${founder.name}, ${founder.title}`} width={1120} height={1400} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full lg:col-span-5" />
          <div className="lg:col-span-7">
            <h2 className="t-h2">{founder.h2}</h2>
            <p className="mt-7 text-[18px] font-medium">
              {founder.name}
              <span className="block font-normal text-white/70">{founder.title}</span>
            </p>
            <div className="mt-7 max-w-[36em] space-y-5 text-[18px] leading-[1.6] text-white/85 md:text-[20px]">
              {founder.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <TextLink href={`${LP_PATH}/founder`} light id="about_founder" placement="about" className="mt-8">
              Haruto’s full profile
            </TextLink>
          </div>
        </div>
      </section>
      <Block title="The team in Tokyo">
        <Lines
          items={[
            'Strategy and client communication in English, led by Haruto',
            'An in-house shooting crew led by a former film director',
            'Ad specialists who previously worked at Meta and Google',
            'Creator casting across a network of 5,000+ Japanese influencers',
            'E-commerce and social media management in Japanese',
          ]}
        />
      </Block>
      <Block title={model.h2} tint>
        <p className="t-lead mb-8 text-ink">{model.body}</p>
        <div className="grid gap-10 sm:grid-cols-2">
          {[
            { h: 'Your team', l: model.yours },
            { h: 'Faise Tokyo', l: model.ours },
          ].map((s) => (
            <div key={s.h}>
              <h3 className="t-h3 mb-4">{s.h}</h3>
              <Lines items={s.l} />
            </div>
          ))}
        </div>
        <p className="mt-6 text-[15px] text-mute">{model.note}</p>
      </Block>
      <section className="bg-white py-14 md:py-24">
        <div className={wrap}>
          <h2 className="t-h2">Your options in Japan, compared.</h2>
          <div tabIndex={0} role="region" aria-label="Comparison table" className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left text-[16px]">
              <thead>
                <tr className="border-b border-ink">
                  <td />
                  {compare.cols.map((c, i) => (
                    <th key={c} scope="col" className={`p-4 font-semibold ${i === 3 ? 'bg-accent text-white' : ''}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((r) => (
                  <tr key={r.k} className="border-b border-line align-top">
                    <th scope="row" className="w-[24%] py-4 pr-4 font-medium">
                      {r.k}
                    </th>
                    {r.v.map((v, i) => (
                      <td key={i} className={`p-4 ${i === 3 ? 'bg-accent font-medium text-white' : 'text-mute'}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] text-mute">{compare.note}</p>
        </div>
      </section>
      <Block title="Company" tint>
        <Facts items={company} />
        <div className="mt-10">
          <LinkRows
            items={[
              { title: 'What you can verify', body: 'Company registration, our founder and named results.', href: pages.reviews.path },
              { title: '3-minute overview', body: 'Everything on one page, with a PDF for your team.', href: pages.overview.path },
            ]}
          />
        </div>
      </Block>
    </SubPage>
  )
}
