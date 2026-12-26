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
  earbuds: { src: '/images/tokyo/ai-earbuds.webp', alt: 'Wireless translation earbuds in their charging case, next to a phone with a Japanese app screen', pos: 'object-[35%_50%]' },
  studio: { src: P('step-brand'), alt: 'A film crew shooting a skincare product against a red backdrop', pos: 'object-[50%_35%]' },
  storePage: { src: P('step-growth'), alt: 'A person working on a product page on a laptop, with Tokyo Tower outside the window', pos: 'object-[50%_55%]' },
  dusk: { src: P('step-strategy'), alt: 'Tokyo Tower and the city at dusk', pos: 'object-[50%_45%]' },
} satisfies Record<string, Photo>

// 事例ページの「The situation in Japan」に添えるイメージ写真。注記を必ず出す
export const situationPhotos: Record<string, Photo> = {
  luxora: photos.crew,
  'translation-earbuds': photos.gadget,
  'power-station': photos.power,
  'k-beauty-viral-reels': photos.creator,
}

