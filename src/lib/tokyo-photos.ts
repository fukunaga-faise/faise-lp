// 街・撮影風景のイメージ写真（顧客の実績ではない）。実写が用意できたら public/images/tokyo/photo/ の同名ファイルを置き換える。
const P = (n: string) => `/images/tokyo/photo/${n}.webp`
export type Photo = { src: string; alt: string; pos?: string }
export const photos = {
  // Hero の人物（透過）。赤い円は CSS
  figure: { src: P('figure'), alt: 'A woman in profile wearing large metal headphones, in front of a red circle' },
  city: { src: P('city'), alt: 'Central Tokyo at night', pos: 'object-center' },
  tower: { src: P('tower'), alt: 'Tokyo Tower glowing at night across the water', pos: 'object-[64%_50%]' },
  shop: { src: P('shop'), alt: 'Shoppers browsing a small lifestyle store in Japan', pos: 'object-[34%_50%]' },
  power: { src: P('power'), alt: 'A creator filming a product with a phone on a tripod', pos: 'object-center' },
  gadget: { src: P('gadget'), alt: 'Wireless earbuds on a wooden table beside a paper screen', pos: 'object-[35%_70%]' },
  creator: { src: P('creator'), alt: 'A Japanese creator recording a skincare video at home', pos: 'object-[45%_40%]' },
  crew: { src: P('crew'), alt: 'A small crew filming short-form video on location', pos: 'object-center' },
  desk: { src: P('desk'), alt: 'Two people reviewing creative and results at a desk', pos: 'object-center' },
  set: { src: P('set'), alt: 'A cinema camera and lights on a film set', pos: 'object-center' },
} satisfies Record<string, Photo>
