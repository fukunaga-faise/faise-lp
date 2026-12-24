import { INFLUENCER_PATH, workItem, type Work } from '@/lib/faise-tokyo'
import { PREVIEW } from '@/lib/preview'
import { influencer } from '@/lib/tokyo-pages'
import Backdrop, { backdropHost } from './Backdrop'
import CreativeWall from './CreativeWall'
import Gallery, { type Tile } from './Gallery'
import { MissingSlot } from './Placeholder'
import { Head, TextLink, pad, wrap } from './ui'

// 仮素材。プレビューにだけ出す（ファイルも公開版のビルドには入らない）。実物が届いたら work（faise-tokyo.ts）に追加してここから消す
const ph = (key: string, title: string, w: number, h: number): Work => ({ key: `ph-${key}`, title, category: 'Not real work', img: `/placeholders/${key}.webp`, w, h, alt: `Illustrative placeholder: ${title}. Not real work.`, cleared: false, placeholder: true })
const real = (key: string, box: string, title: string, category: string): Tile[] => {
  const work = workItem(key)
  return work ? [{ work: { ...work, title, category }, box }] : []
}

// ---- クリエイター：実際の投稿だけを出す。名前・人数・フォロワー数は書かない
const V = 'h-[400px] w-[225px] md:h-[462px] md:w-[260px]'
export function CreatorNetwork() {
  const tiles: Tile[] = [
    ...real('reel-2', V, 'Skincare review', 'Beauty, Instagram Reel'),
    ...real('reel-1', V, 'How to apply', 'Beauty, Instagram Reel'),
    ...real('reel-3', V, 'Talking to camera', 'Beauty, Instagram Reel'),
    ...(PREVIEW ? ['Tech', 'Food', 'Travel', 'Fashion'].map((t) => ({ work: ph(`creator-${t.toLowerCase()}`, t, 300, 480), box: V })) : []),
  ]
  return (
    <section id="creators" className={`bg-paper ${pad} ${backdropHost}`}>
      <Backdrop name="sakura" className="left-0 top-0 w-[115%] opacity-25 md:w-[58%] md:opacity-35" />
      <div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14`}>
        <div className="lg:self-center">
          <h2 className="font-head text-[clamp(38px,4.3vw,66px)] leading-[0.97]">Connect with the creators Japan trusts.</h2>
          <p className="t-lead mt-5 max-w-[30em] text-mute">We cast and brief creators in Japanese, check every post, and run the strongest ones as ads.</p>
          <p className="mt-5 max-w-[30em] border-t border-line pt-4 text-[16px] leading-[1.5]">{influencer.categories}</p>
          <TextLink href={INFLUENCER_PATH} id="creators_more" placement="creators" className="mt-3">How creator campaigns work</TextLink>
          <MissingSlot id="creators" className="mt-4">Needs 8 to 12 real posts with permission, across beauty, tech, lifestyle, food, travel and fashion.</MissingSlot>
        </div>
        <Gallery tiles={tiles} label="Posts by Japanese creators" light rail="-mr-5 pr-5 md:-mr-10 md:pr-10 lg:self-center" />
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
