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

/** 結論ボックスの見た目。未指定は従来の箇条書き。cards は番号つきカード。 */
export type GuideSummaryVariant = 'list' | 'cards'

/** 出典つきの短い事実。value が見出しの数字や一言、label が説明、source が出典名。href があると出典がリンクになる。 */
export type GuideFact = { value: string; label: string; source?: string; href?: string }

/** 矢印でつなぐ流れ。スマホでは縦、広い画面では横。 */
export type GuideFlowItem = { title: string; text?: string }

/** 教訓カード。title が教訓名、text が一文の要点。 */
export type GuideLesson = { title: string; text: string }

/** 記事末や節末のまとめ。見た目は結論ボックスと同じ。variant を省略したときは list。 */
export type GuideSummaryBox = { title?: string; items: string[]; variant?: GuideSummaryVariant }
