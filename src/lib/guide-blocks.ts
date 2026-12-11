// ガイド記事の任意ビジュアルブロック。既存の本文（段落・リスト・表）に足すだけで、古い記事はそのまま型チェックを通る。
// 文言は記事に既にある事実だけを入れる。数字・体験談・引用の創作はしない。

export type CalloutKind = 'point' | 'caution' | 'tip'

/** ポイント / 注意 / ヒント。text と items はどちらか、または両方。 */
export type GuideCallout = {
  kind: CalloutKind
  title?: string
  text?: string
  items?: string[]
}

/** 番号つきの流れ。title がステップ名、text が補足。 */
export type GuideStep = { title: string; text?: string }

export type GuideChecklist = { title?: string; items: string[] }

/** 記事中の画像。src はサイト内のパス。alt は必須。width と height はファイルのピクセル寸法（省略時は 1200×800）。
 * creditText はキャプションの下の小さなクレジット行。creditUrl は文中の "Wikimedia Commons"、licenseUrl は "CC BY-SA 3.0 de" のリンク。 */
export type GuideImageBlock = {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
  creditText?: string
  creditUrl?: string
  licenseUrl?: string
}

export type GuideTable = { caption: string; head: string[]; rows: string[][] }
