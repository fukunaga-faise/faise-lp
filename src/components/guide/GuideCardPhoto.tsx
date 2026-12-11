import Image from 'next/image'

// 英語ガイドの一覧と More guides 用。16:9 の写真を object-cover で載せる。
// 代替テキストは空にする。同じリンクの中に見出しがあるため。
export default function GuideCardPhoto({ src, sizes }: { src: string; sizes: string }) {
  return (
    <span className="relative block aspect-[16/9] overflow-hidden bg-[#f3f1ec]">
      <Image src={src} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
    </span>
  )
}
