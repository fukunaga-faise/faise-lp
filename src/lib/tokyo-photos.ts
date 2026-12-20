// AI で生成したイメージ写真（顧客の実績・実在の人物や商品ではない）。作り直しは scripts/generate-tokyo-photos.mjs、実写があれば同名ファイルを置き換える。
const P = (n: string) => `/images/tokyo/photo/${n}.webp`
export type Photo = { src: string; alt: string; pos?: string }
export const photos = {
  // Hero の人物（透過）。赤い円は CSS
  figure: { src: P('figure'), alt: 'A woman in profile wearing large metal headphones, in front of a red circle' },
  city: { src: P('city'), alt: 'Pedestrians with umbrellas crossing Shibuya at night', pos: 'object-[50%_65%]' },
  tower: { src: P('tower'), alt: 'Tokyo at night with Tokyo Tower lit in red', pos: 'object-[90%_50%]' },
  shop: { src: P('shop'), alt: 'Shoppers walking down a tree-lined street in Tokyo', pos: 'object-[60%_60%]' },
  power: { src: P('power'), alt: 'A man filming a portable power station at a campsite', pos: 'object-[50%_60%]' },
  gadget: { src: P('gadget'), alt: 'Wireless earbuds on brushed metal', pos: 'object-[50%_55%]' },
  creator: { src: P('creator'), alt: 'A creator filming a skincare video with a phone and ring light', pos: 'object-[60%_30%]' },
  crew: { src: P('crew'), alt: 'A film crew shooting a skincare commercial', pos: 'object-[70%_40%]' },
  desk: { src: P('desk'), alt: 'Two people reviewing printed creative at a table', pos: 'object-[35%_40%]' },
  set: { src: P('set'), alt: 'A cinema camera and lights on a film set', pos: 'object-[60%_45%]' },
} satisfies Record<string, Photo>
