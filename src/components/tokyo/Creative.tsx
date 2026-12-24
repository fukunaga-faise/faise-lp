import Image from 'next/image'
import { INFLUENCER_PATH } from '@/lib/faise-tokyo'
import { influencer } from '@/lib/tokyo-pages'
import Backdrop, { backdropHost } from './Backdrop'
import CreativeWall from './CreativeWall'
import { Head, TextLink, pad, wrap } from './ui'

// ---- クリエイター：代表から受け取った一覧（2026-12-24）。アカウント名・氏名は出さない。動画も出さない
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
            <p className="t-lead max-w-[30em] text-mute">We cast and brief creators in Japanese, check every post, and run the strongest ones as ads.</p>
            <TextLink href={INFLUENCER_PATH} id="creators_more" placement="creators" className="mt-3">How creator campaigns work</TextLink>
          </div>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-2.5 md:mt-12 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {creators.map(([followers, field], i) => (
            <li key={followers} className="flex flex-col gap-3 border border-line bg-white p-4 sm:flex-row sm:items-center sm:gap-4 md:px-5 md:py-7">
              <Image src={`/images/tokyo/creators/${String(i + 1).padStart(2, '0')}.webp`} alt="" width={76} height={76} className="h-[68px] w-[68px] shrink-0 rounded-full border border-line object-cover xl:h-[76px] xl:w-[76px]" />
              <div>
                <p className="font-head text-[clamp(28px,2.6vw,38px)] leading-none">{followers}</p>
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

// ---- 制作物：見出しは上に置き、その下で縦型の広告だけを何も重ねずに流す
export function CreativePortfolio() {
  return (
    <section id="gallery" className="on-dark bg-ink pt-16 text-white md:pt-24">
      <div className={`${wrap} grid gap-5 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-12`}>
        <Head jp="制作" light>Creative that feels native to Japan.</Head>
        <p className="t-lead max-w-[30em] text-white/80">We build content around local consumer behavior, not just translated global assets. Short video ads for beauty, food, travel, fitness, fashion and services.</p>
      </div>
      <CreativeWall />
    </section>
  )
}
