import { INFLUENCER_PATH, workItem, type Work } from '@/lib/faise-tokyo'
import { PREVIEW } from '@/lib/preview'
import { influencer } from '@/lib/tokyo-pages'
import Backdrop, { backdropHost } from './Backdrop'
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

// ---- 制作物：種類ごとに成果物の幅を見せる。縦型は縦のまま、画面はスマホ表示を中心に
const CATS = { photo: 'Product photography & brand films', ads: 'Paid social ad creative', pages: 'Landing pages & e-commerce', ugc: 'UGC & creator videos', social: 'Social media content', loc: 'Japanese localization' }
export function CreativePortfolio() {
  const H = 'h-[400px] md:h-[560px]'
  const tiles: Tile[] = [
    ...real('ad-portrait', `${H} aspect-[2/3]`, 'Vertical ad', CATS.ads),
    ...real('mobile', `${H} aspect-[640/1313]`, 'Mobile product page', CATS.pages),
    ...real('store', 'h-[220px] md:h-[400px] aspect-[16/10]', 'Product page in Japanese', CATS.loc),
    ...real('texture', 'h-[300px] md:h-[400px] aspect-square', 'Product page image', CATS.ads),
    ...real('store-list', 'h-[200px] md:h-[400px] aspect-[1673/940]', 'Online store', CATS.pages),
    ...real('ad-howto', 'h-[300px] md:h-[400px] aspect-square', 'How-to creative', CATS.ads),
    ...(PREVIEW
      ? [
          { work: ph('video-2', CATS.ugc, 242, 430), box: `${H} aspect-[9/16]` },
          { work: ph('video-3', CATS.social, 233, 414), box: `${H} aspect-[9/16]` },
          { work: ph('banner-1', CATS.photo, 431, 160), box: 'h-[130px] md:h-[210px] aspect-[431/160]' },
          { work: ph('banner-2', CATS.photo, 404, 160), box: 'h-[130px] md:h-[210px] aspect-[404/160]' },
        ]
      : []),
  ]
  return (
    <section id="gallery" className={`on-dark bg-ink py-16 text-white md:py-24 ${backdropHost}`}>
      <Backdrop name="alley-light" className="-right-[30%] -top-[6%] w-[130%] opacity-20 md:right-0 md:-top-[12%] md:w-[58%] md:opacity-35" />
      <div className={wrap}>
        <Head jp="制作" light className="max-w-[12em]">Creative that feels native to Japan.</Head>
        <p className="t-lead mt-4 max-w-[38em] text-white/80">We build content around local consumer behavior, not just translated global assets.</p>
        <MissingSlot id="localization-compare" dark className="mt-6 max-w-[52em]">A side-by-side of the global original and the Japanese version appears here once a real pair is supplied.</MissingSlot>
      </div>
      <Gallery tiles={tiles} label="Ads and store pages made for Japan" />
    </section>
  )
}
