// クライアント一覧（CLIENTS のスライダーと、ヒーロー直下のロゴ帯の両方で使用）。
// 増やすときは clients に追記するだけでよい（新しいものを後ろに）。
// 既存3社は掲載順・表記・ロゴとも現行サイトのまま。logoClass はロゴごとの表示サイズ調整用。
export type Client = {
  name: string
  nameEn: string
  reading?: string
  category: string
  categoryEn: string
  logo: string
  logoWidth: number
  logoHeight: number
  logoClass?: string // CLIENTS セクションでのロゴサイズ
  stripClass?: string // ヒーロー直下のロゴ帯でのロゴサイズ
}

export const clients: Client[] = [
  { name: 'ソニーミュージック', nameEn: 'Sony Music', category: '音楽・エンタメ', categoryEn: 'Music & Entertainment', logo: '/images/logo-sonymusic.png', logoWidth: 960, logoHeight: 219, logoClass: 'h-[34px] md:h-[36px]', stripClass: 'h-6 md:h-7' },
  { name: '吉本興業', nameEn: 'Yoshimoto Kogyo', category: 'お笑い・芸能', categoryEn: 'Comedy & Talent', logo: '/images/logo-yoshimoto-new.svg', logoWidth: 918, logoHeight: 273 },
  { name: 'ラポエルクリニック', nameEn: 'RAPPOEL CLINIC', category: '韓国美容クリニック', categoryEn: 'Korean Beauty Clinic', logo: '/images/logo-rappoel.png', logoWidth: 764, logoHeight: 782, logoClass: 'h-[72px]', stripClass: 'h-12 md:h-14' },
  { name: 'AVAN TOKYO 銀座脂肪吸引クリニック', nameEn: 'AVAN TOKYO Ginza Liposuction Clinic', category: '美容クリニック', categoryEn: 'Beauty Clinic', logo: '/images/logo-avan.png', logoWidth: 696, logoHeight: 362, logoClass: 'h-[64px]', stripClass: 'h-11 md:h-12' },
  { name: 'HALILON Oral Studio', nameEn: 'HALILON Oral Studio', reading: 'ハリロンオーラルスタジオ', category: '医療ホワイトニング', categoryEn: 'Medical Whitening Clinic', logo: '/images/logo-halilon.png', logoWidth: 358, logoHeight: 291, logoClass: 'h-[68px] md:h-[72px]', stripClass: 'h-12 md:h-[52px]' },
  { name: 'AQUATECH', nameEn: 'AQUATECH', reading: 'アクアテック', category: 'エネルギー、生活・健康', categoryEn: 'Energy, Lifestyle & Health', logo: '/images/logo-aquatech.png', logoWidth: 564, logoHeight: 99, logoClass: 'h-[22px] md:h-[24px]', stripClass: 'h-4 md:h-[18px]' },
]
