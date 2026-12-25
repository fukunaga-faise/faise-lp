import Image from 'next/image'
import { INFLUENCER_PATH } from '@/lib/faise-tokyo'
import { influencer } from '@/lib/tokyo-pages'
import Backdrop, { backdropHost } from './Backdrop'
import CreativeWall from './CreativeWall'
import { Head, TextLink, pad, wrap } from './ui'

// ---- クリエイター：代表から受け取った一覧（2026-12-24）。アカウント名・氏名は出さない。動画も出さない。アイコンは同日に受け取ったイメージ画像（本人の写真ではないので注記する）
const creators: [string, string][] = [
  ['484K', 'Food'], ['346K', 'Beauty'], ['318K', 'Fashion'], ['388K', 'Lifestyle'],
  ['557K', 'Gadget'], ['475K', 'Food'], ['340K', 'Beauty'], ['299K', 'Fashion'],
  ['185K', 'Lifestyle'], ['286K', 'Beauty'], ['97K', 'Gadget'], ['54K', 'AI'],
]
export function CreatorNetwork() {
  return (
    <section id="creators" className={`bg-paper ${pad} ${backdropHost}`}>
      <Backdrop name="sakura" className="left-0 top-0 w-[115%] opacity-25 md:w-[58%] md:opacity-35" />
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
          <h2 className="max-w-[12em] font-head text-[clamp(38px,4.3vw,66px)] leading-[0.97]">Connect with the creators Japan trusts.</h2>
          <div>
            <p className="t-lead max-w-[30em] text-mute">We choose creators to fit your brand and audience, direct the content in native Japanese, and manage the campaign from end to end. We also coordinate content licensing and run the strongest posts as paid ads.</p>
            <TextLink href={INFLUENCER_PATH} id="creators_more" placement="creators" className="mt-3">How creator campaigns work</TextLink>
          </div>
        </div>
        {/* ネットワークの規模。数字は influencer.stats（5,000+ と 9M+）だけを使う */}
        <dl className="mt-9 flex flex-wrap items-end gap-x-12 gap-y-8 border-t-2 border-ink pt-7 md:mt-12 md:gap-x-12 lg:gap-x-20 md:pt-9">
          {influencer.stats.slice(0, 2).map((s, i) => (
            <div key={s.label} className={i ? '' : 'sm:flex sm:items-end sm:gap-6 md:gap-5 lg:gap-6'}>
              <dt className="sr-only">{s.label}</dt>
              <dd className={`t-num ${i ? 'text-[clamp(44px,5vw,76px)]' : 'text-[clamp(68px,22.5vw,120px)] text-accent md:text-[clamp(84px,11.5vw,184px)]'}`}>{s.value}</dd>
              <dd aria-hidden="true" className={`leading-[1.25] ${i ? 'mt-3 text-[16px] text-mute' : 'mt-6 max-w-[11em] text-[20px] font-bold tracking-[-0.02em] sm:mt-0 md:text-[24px]'}`}>{i ? s.label : 'Japanese creators in our network'}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-[16px] font-semibold md:mt-12">A few of the creators we work with <span className="block text-[14px] font-normal text-mute sm:ml-2 sm:inline">Profile images are illustrative, not photos of the creators.</span></p>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {creators.map(([followers, field], i) => (
            <li key={followers} className="flex flex-col gap-3 border border-line bg-white p-4 sm:flex-row sm:items-center sm:gap-4 md:px-5 md:py-5 xl:gap-6">
              <Image src={`/images/tokyo/creators/v2-${String(i + 1).padStart(2, '0')}.webp`} alt="" width={240} height={240} sizes="120px" quality={90} className="h-[84px] w-[84px] shrink-0 rounded-full object-cover xl:h-[112px] xl:w-[112px]" />
              <div>
                <p className="font-head text-[clamp(28px,2.8vw,42px)] leading-none">{followers}</p>
                <p className="mt-1 text-[15px] leading-[1.3] text-mute">followers</p>
                <p className="mt-1 text-[16px] font-semibold leading-[1.3] text-accent-deep">{field}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[16px] leading-[1.5] text-mute">{influencer.categories}</p>
      </div>
    </section>
  )
}

// ---- 制作物：見出しは上に置き、その下で縦型の画像だけを何も重ねずに流す
export function CreativePortfolio() {
  return (
    <section id="gallery" className="on-dark bg-ink pt-16 text-white md:pt-24">
      <div className={`${wrap} grid gap-5 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-12`}>
        <Head jp="制作" light>Creative built for Japanese consumers, not simply translated for them.</Head>
        <p className="t-lead max-w-[30em] text-white/80">We plan around how people here shop and what is trending on social media. From short-form videos and UGC to performance ads and product visuals, we create content designed to connect and convert in Japan.</p>
      </div>
      <CreativeWall />
    </section>
  )
}
