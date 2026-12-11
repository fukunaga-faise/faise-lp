# ガイド記事の視覚ブロック

`/guide`（日本語）と `/en/launch-ninja/guide`（英語 LAUNCH NINJA）、`/clinic/guide` は、同じ読み方の枠（結論、目次、番号つき見出し、読了時間、記事中と末尾の相談カード、関連記事、ページ上部へ戻る）で表示します。本文はサーバーで描画します。見出しは `h1` / `h2` / `h3`、比較は `<table>` のままです。

数字・体験談・引用は、その記事かサイトに既にある事実だけを使います。新しい統計は足しません。

## 日本語 `/guide`（`src/lib/marketing-guides.ts`）

本文は `sections[].blocks` の配列です。既存の `p` `h3` `ul` `ol` `table` `fig` `point` `note` `check` に加えて、次はすべて任意です。付けない記事も型チェックを通ります。

| `t` | 役割 |
| --- | --- |
| `tip` | ヒント。`text` と `items` はどちらか、または両方 |
| `caution` | 注意。`note` と違い、箇条書きも置ける |
| `steps` | 番号と線でつなぐ流れ。`items` は `{ title, text? }` |
| `quote` | 本文中の一文を引き出す |
| `image` | 記事中の図。`src` `alt` 必須、`caption` 任意。`width` と `height` は任意（画像ファイルのピクセル寸法。省略すると 1200×800）。`creditText` `creditUrl` `licenseUrl` は任意。キャプションの下に小さなクレジット行を出し、文中の `Wikimedia Commons` を `creditUrl`、`CC BY-SA 3.0 de` を `licenseUrl` へリンクする。`height` が `width` より大きいときは最大幅 480px で中央に置く |

```ts
{
  h2: '依頼前に決めておくこと',
  blocks: [
    { t: 'p', text: '条件は書面で共有します。' },
    {
      t: 'steps',
      caption: '進め方',
      items: [
        { title: '目的を決める', text: '誰に、何を届けるか' },
        { title: '条件を書面で共有する' },
      ],
    },
    { t: 'tip', title: 'ヒント', text: '同じ質問を候補の各社に聞く。' },
    { t: 'caution', title: '注意', items: ['広告であることを隠さない。'] },
    { t: 'quote', text: '会社の知名度ではなく、自社の目的に合うかで選ぶ。' },
    {
      t: 'table',
      caption: '費用体系',
      head: ['種類', '仕組み'],
      rows: [['月額固定', '毎月決まった金額で、決めた範囲を担当']],
    },
    { t: 'check', title: '発注前の確認', items: ['担当範囲はどこまでか'] },
    {
      t: 'image',
      src: '/images/guide/example.jpg',
      alt: '図の説明',
      caption: '図のキャプション',
      creditText: '写真：Behn / Wikimedia Commons（CC BY-SA 3.0 de、リサイズ）',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Example.jpg',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
    },
  ],
}
```

`ol` は番号つきの流れ、`ul` は箇条書き、`point` はポイント、`note` は注意の本文、`check` はチェックリストとして描画します。`fig` はこれまでどおり、コードで描いた図（`src/components/guide/Figures.tsx`）です。

## 英語 LAUNCH NINJA と美容クリニック

`src/lib/japan-guides.ts` の `GuideSection` と `src/lib/clinic-guides.ts` の `GuideSection` は、これまでの `body` / `list` / `ordered` / `table` に、次の任意フィールドを足せます。型は `src/lib/guide-blocks.ts` にあります。

| フィールド | 役割 |
| --- | --- |
| `callout` | `{ kind: 'point' \| 'caution' \| 'tip', title?, text?, items? }` |
| `steps` | `{ title, text? }[]`。指定すると、同じ節の `ordered` リストは出さない |
| `checklist` | `{ title?, items }`。指定すると、同じ節の通常リストは出さない |
| `quote` | 本文中の一文 |
| `image` | `{ src, alt, caption?, width?, height?, creditText?, creditUrl?, licenseUrl? }`。英語ガイドのみ。`width` と `height` は画像ファイルのピクセル寸法（省略すると 1200×800）。クレジット行のリンクは日本語と同じ。縦長は最大幅 480px で中央 |
| `images` | `image` と同じ形の配列。英語ガイドのみ。指定すると、同じ節の `image` より前にこの順で出す |

`ordered: true` の `list` は、`steps` が無いときに番号つきの流れとして描画します。

```ts
{
  h2: '6. A simple way to choose',
  body: ['These questions usually narrow the choice quickly:'],
  quote: 'Compare offers on who sells, and who creates demand, before comparing fees.',
  callout: {
    kind: 'tip',
    title: 'Tip',
    text: 'Ask every partner the same questions.',
  },
  steps: [
    { title: 'Do you already sell in Japan?', text: 'If yes, marketing-only may be enough.' },
    { title: 'What would a good exit look like?', text: 'Decide this before signing.' },
  ],
  checklist: {
    title: 'Before you sign',
    items: ['Who sells the product in Japan?'],
  },
}
```

上の文は形の見本です。公開記事に足す文は、その記事に既にある文だけにしてください。

## 英語ガイドの表紙

`cover` が `{ type: 'typographic' }` の記事は、OGP と Twitter 画像に `public/images/guide/en/<slug>.png` を使います。文言を変えたら `scripts/render-guide-covers.mjs` のタイトルを揃えて再生成します。ページ上のヒーローとカードは、下の `thumbnail` があるときはその写真です。`thumbnail` が無いときだけ、タイトルと LAUNCH NINJA の配色で描きます。`cover` が写真キーの記事も、`thumbnail` が無いときはこれまでどおり Japan Launch の写真をヒーローに使います。

## 英語ガイドのサムネイル

`src/lib/japan-guides.ts` の `Guide.thumbnail` は任意です。ある記事は一覧（`/en/launch-ninja/guide`）、記事末尾の More guides、記事タイトル直下のヒーローにこの写真を出します。無い記事は上のとおり `cover` の見た目に戻ります。OGP と Twitter 画像は `cover` のままです。サムネイルには切り替えません。

| フィールド | 役割 |
| --- | --- |
| `src` | `public/images/guide/en/thumbs/<slug>.jpg` のパス |
| `alt` | ヒーロー画像の代替テキスト。カードでは見出しがリンク名になるため、写真の alt は空にする |
| `credit` | ヒーロー下の短いクレジット。例: `Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de` |
| `sourceLabel` | `credit` の中で原典へリンクする語（`Wikimedia Commons` または `Pexels`） |
| `sourceUrl` | 原典のファイルページ、または Pexels の写真ページ |
| `licenseLabel` | 任意。`credit` の中でライセンスへリンクする語。帰属が必要なときだけ |
| `licenseUrl` | 任意。ライセンスページ。帰属が必要なときだけ |

```ts
thumbnail: {
  src: '/images/guide/en/thumbs/localize-brand-japan.jpg',
  alt: 'Three gift boxes wrapped in colourful Japanese furoshiki cloths on a white table in a fabric shop',
  credit: 'Photo: Culture Japon / Wikimedia Commons, CC BY-SA 4.0 (cropped)',
  sourceLabel: 'Wikimedia Commons',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Furoshiki,_traditional_japanese_wrapping_technique_with_cloths_(1).jpg',
  licenseLabel: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
}
```

新しい英語記事には `public/images/guide/en/thumbs/<slug>.jpg`（1600×900。実在のストック写真を優先）を置き、`thumbnail` を埋めてください。CC BY-SA のように帰属が必要な写真は、ヒーロー下のクレジット（出典とライセンスへのリンク）に加え、記事の Sources にもクレジット行を書きます。Pexels は表示上のクレジット義務はありません。ヒーロー下には他の写真と同じ小さな `Photo: <name> / Pexels` を出します。

## 相談カード

記事の途中と末尾に、既存の相談導線へのカードを出します。日本語は `#contact-form`（既存の問い合わせモーダル）、英語は LAUNCH NINJA の `#scan` です。フォームの処理と GA4 の `generate_lead` は変えていません。
