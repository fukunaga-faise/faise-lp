// AI で生成したイメージ写真（顧客の実績・実在の人物や商品ではない）。作り直しは scripts/generate-tokyo-photos.mjs、実写があれば同名ファイルを置き換える。
const P = (n: string) => `/images/tokyo/photo/${n}.webp`
export type Photo = { src: string; alt: string; pos?: string }
export const photos = {
  // ブランドの世界観：モノクロに赤だけ。Hero の赤い円と見出しは CSS・HTML
  hero: { src: P('hero-samurai'), alt: 'A samurai in red and black armor wearing headphones at Shibuya crossing, with the same headphones on a giant red street screen', pos: 'object-[62%_22%]' },
  heroMobile: { src: P('hero-samurai-m'), alt: 'A samurai in red and black armor wearing headphones at Shibuya crossing, with the same headphones on a giant red street screen', pos: 'object-[50%_62%]' },
  city: { src: P('city'), alt: 'Pedestrians with umbrellas crossing Shibuya at night', pos: 'object-[50%_65%]' },
  tower: { src: P('tower'), alt: 'Tokyo at night with Tokyo Tower lit in red', pos: 'object-[90%_50%]' },
  shop: { src: P('shop'), alt: 'Shoppers walking down a tree-lined street in Tokyo', pos: 'object-[60%_60%]' },
  board: { src: P('board'), alt: 'Two people studying a wall of printed skincare layouts held with red tape', pos: 'object-[50%_35%]' },
  // サービスと利用シーン：カラー
  // 代表から受け取った画像（2026-12-24）。根拠のない「+300%」は消してある
  desk: { src: '/images/tokyo/growth-strategy.webp', alt: 'A team discussing a Japan growth strategy on a screen in a Tokyo office with a view of Tokyo Tower', pos: 'object-[38%_50%] sm:object-center' },
  creator: { src: P('scene-creator'), alt: 'A creator filming a skincare video with a phone and ring light', pos: 'object-[50%_30%]' },
  // 代表から受け取った画像（2026-12-24）。実績の CPA −28% だけ残し、根拠のない数字（金額・ROAS・件数・配分％）は消してある
  paid: { src: '/images/tokyo/paid-media.webp', alt: 'Illustration of a paid media dashboard on a laptop, next to phones showing Instagram, TikTok and YouTube ads', pos: 'object-[4%_50%] sm:object-center' },
  crew: { src: P('scene-crew'), alt: 'A film crew shooting a skincare commercial against a pink backdrop', pos: 'object-[70%_40%]' },
  // 代表から受け取った画像（2026-12-24）。根拠のない数字（フォロワー数・+132%）と認証バッジは消してある
  social: { src: '/images/tokyo/social-luxora.webp', alt: 'Illustration of a Luxora social media profile on a phone, next to Instagram, TikTok, YouTube and X icons', pos: 'object-[33%_50%] sm:object-center' },
  power: { src: P('scene-power'), alt: 'A man filming friends at a campsite at dusk', pos: 'object-[50%_60%]' },
  gadget: { src: P('scene-gadget'), alt: 'Two travellers talking at a small coffee shop in Tokyo', pos: 'object-[60%_40%]' },
  // 実績カード用のイメージ（実際の商品・クリエイター・院内ではない）
  casePower: { src: '/images/tokyo/power-station.webp', alt: 'A portable power station on a wooden table at a lakeside campsite at sunset', pos: 'object-[45%_55%]' } /* 代表から受け取った画像（2026-12-24） */,
  caseReel: { src: P('case-reel'), alt: 'A man making a surprised face while filming a funny body cream video at home', pos: 'object-[50%_35%]' },
  caseLip: { src: P('case-lip'), alt: 'Two people comparing lip color swatches at a meeting table', pos: 'object-center' },
  caseChair: { src: P('case-chair'), alt: 'A black mesh ergonomic chair at a desk in a bright Tokyo home office', pos: 'object-center' },
} satisfies Record<string, Photo>

// 事例のスラッグ → 写真
export const casePhotos: Record<string, Photo> = {
  'translation-earbuds': { src: '/images/tokyo/ai-earbuds.webp', alt: 'Black wireless earbuds in an open charging case, next to a phone showing real-time translation in Japanese', pos: 'object-[28%_50%]' },
  'ergonomic-chair': photos.caseChair,
  'power-station': photos.casePower,
  'k-beauty-viral-reels': photos.caseReel,
  'makeup-creator-collaboration': photos.caseLip,
  'skincare-launch': photos.crew,
}

// ヒーロー直下の3ステップ。斜めに切り抜いて小さく出すので、src と pos だけ変えれば差し替えられる
export const stepPhotos: Record<string, Photo> = {
  understand: { ...photos.tower, pos: 'object-[93%_50%]' },
  connect: { ...photos.creator, pos: 'object-[70%_30%] grayscale' },
  scale: { ...photos.paid, pos: 'object-[14%_50%] grayscale' },
}
