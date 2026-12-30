import Image from 'next/image'
import TrackedAnchor from '@/components/TrackedAnchor'
import { INFLUENCER_PATH, casePath } from '@/lib/faise-tokyo'
import { influencer } from '@/lib/tokyo-pages'
import Backdrop, { backdropHost } from './Backdrop'
import CreativeWall from './CreativeWall'
import { TextLink, wrap } from './ui'

// ---- クリエイター：代表から受け取った一覧（2026-12-24）。アカウント名・氏名は出さない。動画も出さない。アイコンは同日に受け取ったイメージ画像（本人の写真ではないので注記する）
export const creators: [string, string][] = [
  ['484K', 'Food'], ['346K', 'Beauty'], ['318K', 'Fashion'], ['388K', 'Lifestyle'],
  ['557K', 'Gadget'], ['475K', 'Food'], ['340K', 'Beauty'], ['299K', 'Fashion'],
  ['185K', 'Lifestyle'], ['286K', 'Beauty'], ['97K', 'Gadget'], ['54K', 'AI'],
]
// 制作物の横に出す成果。数字は faise-tokyo.ts の事例と同じもの。流れる画像はイメージなので、画像には重ねず事例へリンクする
const proofs = [
  { value: '100M+', label: 'views on 7 Instagram Reels', slug: 'k-beauty-viral-reels' },
  { value: '−28%', label: 'CPA with creator-led ads', slug: 'power-station' },
]

export function CreatorNetwork() {
  return (
    <section id="creators" className={`bg-paper pt-16 md:pt-24 ${backdropHost}`}>
      <Backdrop name="sakura" className="left-0 top-0 w-[115%] opacity-25 md:w-[58%] md:opacity-35" />
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
          <h2 className="max-w-[12em] font-head text-[clamp(38px,4.3vw,66px)] leading-[0.97]">Connect with the creators Japan trusts.</h2>
          <div>
            <p className="t-lead max-w-[30em] text-mute">We choose creators to fit your brand and audience, direct the content in native Japanese, and manage the campaign from end to end. We also coordinate content licensing and run the strongest posts as paid ads.</p>
            <TextLink href={INFLUENCER_PATH} id="creators_more" placement="creators" className="mt-3">How creator campaigns work</TextLink>
          </div>
        </div>
        {/* ネットワークの規模。数字は influencer.stats（5,000+ と 90M+）だけを使う */}
        <dl className="mt-9 flex flex-wrap items-end gap-x-12 gap-y-8 border-t-2 border-ink pt-7 md:mt-12 md:gap-x-12 lg:gap-x-20 md:pt-9">
          {influencer.stats.slice(0, 2).map((s, i) => (
            <div key={s.label} className={i ? '' : 'sm:flex sm:items-end sm:gap-6 md:gap-5 lg:gap-6'}>
              <dt className="sr-only">{s.label}</dt>
              <dd className={`t-num ${i ? 'text-[clamp(44px,5vw,76px)]' : 'text-[clamp(68px,22.5vw,120px)] text-accent md:text-[clamp(84px,11.5vw,184px)]'}`}>{s.value}</dd>
              <dd aria-hidden="true" className={`leading-[1.25] ${i ? 'mt-3 text-[16px] text-mute' : 'mt-6 max-w-[11em] text-[20px] font-bold tracking-[-0.02em] sm:mt-0 md:text-[24px]'}`}>{i ? s.label : 'Japanese creators in our network'}</dd>
            </div>
          ))}
        </dl>
        {/* 人数の厚みを見せたいので、枠もスクロールも付けず12人を一度に並べる（PC 6列×2段、スマホ 3列×4段） */}
        <ul aria-label="Creators in our network" className="mt-10 grid grid-cols-3 gap-x-3 gap-y-7 sm:grid-cols-4 md:mt-12 md:gap-x-6 md:gap-y-9 lg:grid-cols-6">
          {creators.map(([followers, field], i) => (
            <li key={followers} className="text-center">
              <Image src={`/images/tokyo/creators/v2-${String(i + 1).padStart(2, '0')}.webp`} alt="" width={240} height={240} sizes="(min-width: 640px) 176px, 30vw" quality={90} className="mx-auto aspect-square w-full max-w-[176px] rounded-full object-cover" />
              <p className="mt-3 font-head text-[clamp(26px,2.6vw,38px)] leading-none md:mt-4">{followers}</p>
              <p className="mt-1.5 text-[15px] leading-[1.3] text-mute"><span className="sr-only">followers, </span><span className="font-semibold text-accent-deep">{field}</span></p>
            </li>
          ))}
        </ul>
        <p className="mt-9 text-[16px] leading-[1.5] text-mute md:mt-10">Follower counts of 12 creators in our network. {influencer.categories}</p>
      </div>

      {/* 制作物：黒い帯の左に見出しと成果、右に縦型の画像を流す（スマホは上下）。画像は代表から受け取ったイメージ */}
      <div id="gallery" data-anchor className="on-dark mt-14 grid bg-ink text-white md:mt-20 lg:grid-cols-2">
        <div className="px-5 pb-10 pt-12 md:px-10 md:pt-16 lg:py-16 lg:pr-12 min-[1480px]:pl-[calc((100vw-1480px)/2+40px)]">
          <h3 className="t-h2 max-w-[11em] lg:text-[clamp(44px,4.3vw,72px)]">Creative built for Japanese consumers, not simply translated for them.</h3>
          <p className="t-lead mt-5 max-w-[32em] text-white/80">Short-form videos, UGC, performance ads and product visuals, planned around how people here shop and what is trending on social media.</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 border-t border-white/30 pt-6 md:max-w-[560px]">
            {proofs.map((x) => (
              <li key={x.slug}>
                <TrackedAnchor href={casePath(x.slug)} ctaId={`creative_${x.slug}`} ctaText={x.label} placement="creative" className="group block">
                  <span className="t-num block text-[clamp(42px,4.4vw,68px)] text-accent">{x.value}</span>
                  <span className="mt-3 block text-[16px] leading-[1.35] text-white/85 underline decoration-white/35 underline-offset-[5px] group-hover:decoration-white">{x.label} <span aria-hidden="true">↗</span></span>
                </TrackedAnchor>
              </li>
            ))}
          </ul>
        </div>
        <CreativeWall className="h-[340px] md:h-[440px] lg:h-auto lg:min-h-[560px]" />
      </div>
    </section>
  )
}
