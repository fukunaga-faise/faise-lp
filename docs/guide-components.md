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
| `facts` | 出典つきの短い事実カード。狭い画面は1列、それ以上は2列。`items` は `{ value, label, source?, href? }`。`href` があると出典名がリンクになる |
| `flow` | 矢印でつなぐ流れ。広い画面は横、768px 未満は縦。`items` は `{ title, text? }`。1つの図は5つまで |
| `lessons` | 番号つきの教訓カード。`items` は `{ title, text }`。`text` は一文の要点 |
| `summary` | 節の中に置くまとめボックス。見た目は冒頭の結論と同じ。`items` は文字列の配列。`variant: 'cards'` で番号つきカード、省略時は従来の箇条書き |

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
    {
      t: 'facts',
      caption: '基本情報',
      items: [{ value: '2017年', label: '日本上陸', source: '公式サイト', href: 'https://example.com' }],
    },
    {
      t: 'flow',
      caption: '飲まれる現場から、買える場所へ',
      items: [
        { title: 'クラブ・バー', text: '飲まれる現場' },
        { title: 'ドン・キホーテ', text: '小売' },
        { title: 'コンビニ', text: '買える場所' },
      ],
    },
    {
      t: 'lessons',
      items: [{ title: '商品選び', text: '写真に撮りたくなる見た目があるか。' }],
    },
    { t: 'p', text: '結論は、**自社の目的に合うか**で決めます。' },
    { t: 'summary', title: 'まとめ', items: ['日本のどの場面で楽しまれるかを先に決める。'], variant: 'cards' },
  ],
}
```

`ol` は番号つきの流れ、`ul` は箇条書き、`point` はポイント、`note` は注意の本文、`check` はチェックリストとして描画します。`fig` はこれまでどおり、コードで描いた図（`src/components/guide/Figures.tsx`）です。

本文（`p`、`lead`、`ul`、`ol`、`steps`、`point`、`note`、`caution`、`tip`、`check`、`quote`、結論、`summary`、記事末の `closing`）では、`**太字**` を強調として描画します。`[ラベル](/path)` のリンクはそのままです。表のセルと `h3` では `**` は解釈しません。記法の無い記事の見た目は変わりません。

記事データの任意フィールド:

| フィールド | 役割 |
| --- | --- |
| `summaryVariant` | `'cards'` のとき、冒頭の「この記事の結論」を番号つきカードにする。省略時は従来の箇条書き |
| `closing` | 記事末（FAQ の前）のまとめ。`{ title?, items, variant? }`。`variant` を省略すると `summaryVariant` に合わせ、それも無ければ箇条書き。タイトルの初期値は「まとめ」 |
| `ctaTopic` | 記事の中ほど（中央付近の h2 のあと）と末尾の相談カードが案内する自社サービス。`'clinic'` はキレイキャストとバズクル（`/clinic`）、`'tourism'` はグループキャスティング割（`/group-casting`）、`'overseas'` は海外ブランドの日本進出支援（Japan Launch `/japan-launch`、英語の案内は LAUNCH NINJA）、`'general'` は会社全体の支援（`/#service`）。省略時は `'general'`。どの件名も、既存の問い合わせモーダル（`#contact-form`）を残す。文言はサイトに既にある事実だけ |

```ts
ctaTopic: 'clinic'
```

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
| `facts` | 出典つきの事実カード。本文の直後。形は日本語の `facts` と同じ |
| `flow` | 矢印フロー。`steps` の直後。形は日本語の `flow` と同じ |
| `lessons` | 教訓カード。表の直前。形は日本語の `lessons` と同じ |
| `takeaways` | 節末のまとめ。表の直後、写真の前。`{ title?, items, variant? }`。`variant` の初期値は箇条書き |

`facts` `flow` `lessons` `takeaways` と、記事の `summaryVariant` `closing` は英語ガイド（`japan-guides.ts`）のフィールドです。美容クリニックの節型には入っていません。

英語ガイド全体の任意フィールド（`src/lib/japan-guides.ts` の `Guide`）:

| フィールド | 役割 |
| --- | --- |
| `summaryVariant` | `'cards'` のとき、冒頭の “Key takeaways” を番号つきカードにする。省略時は従来の箇条書き |
| `closing` | 記事末（FAQ の前）のまとめ。`{ title?, items, variant? }`。`variant` を省略すると `summaryVariant` に合わせる。タイトルの初期値は “Key takeaways” |

本文（`lead`、`body`、`list`、`steps`、`callout`、`quote`、`checklist`、結論、`takeaways`、`closing`）では `**太字**` を強調として描画します。`[ラベル](/path)` もリンクになります。表のセルでは解釈しません。記法の無い記事の見た目は変わりません。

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
  facts: {
    items: [{ value: '2017', label: 'Arrival in Japan', source: 'Company site', href: 'https://example.com' }],
  },
  flow: {
    caption: 'From where it is drunk to where it is bought',
    items: [
      { title: 'Clubs and bars', text: 'Where it was drunk' },
      { title: 'Don Quijote', text: 'Retail stores' },
      { title: 'Convenience stores', text: 'Easier to buy' },
    ],
  },
  lessons: {
    items: [{ title: 'Product selection', text: 'The product itself can carry part of the marketing.' }],
  },
  takeaways: { title: 'Key takeaways', items: ['Decide the Japanese occasion first.'], variant: 'cards' },
}
```

上の文は形の見本です。公開記事に足す文は、その記事に既にある文だけにしてください。数字や出典は、その記事に既にあるものだけを書きます。

## 英語ガイドの表紙

`cover` が `{ type: 'typographic' }` の記事は、OGP と Twitter 画像に `public/images/guide/en/<slug>.png` を使います。文言を変えたら `scripts/render-guide-covers.mjs` のタイトルを揃えて再生成します。

`thumbnail` がある記事は、見出しと日付のあと、導入の前にその写真を出します。この位置は PNG アイキャッチと同じで、写真があるときは PNG をページ上に出しません。OGP は PNG のままです。

`thumbnail` が無く PNG がある記事は、見出しと日付のあと、導入の前にその PNG を出します。ページ上の CSS 表紙は、PNG も `thumbnail` も無いときの予備です。`cover` が写真キーで `thumbnail` も無い記事は、これまでどおり Japan Launch の写真を見出しの下に出します。

## 英語ガイドのサムネイル

`src/lib/japan-guides.ts` の `Guide.thumbnail` は任意です。ある記事は一覧（`/en/launch-ninja/guide`）、記事末尾の More guides、記事の見出しと日付のあと（導入の前）にこの写真を出します。無い記事は上のとおり `cover` の見た目に戻ります。OGP と Twitter 画像は `cover` のままです。サムネイルには切り替えません。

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

## スマホの目次

`/guide` と `/en/launch-ninja/guide` の狭い画面（`lg` 未満）では、目次を閉じた状態の `details` にします。開くと従来と同じリストです。デスクトップのサイド目次は開いたままです。`/clinic/guide` の目次は変えていません。

## 相談カード

記事の途中と末尾に、既存の相談導線へのカードを出します。日本語の `/guide` は `ctaTopic` ごとに見出しと、既存のサービスページへのリンクを出し、あわせて `#contact-form`（既存の問い合わせモーダル）を残します。英語は LAUNCH NINJA の `#scan` に加え、記事末に短い Japan Scan フォーム（`ArticleScanForm`、`/api/contact` の `form_name: article_scan`）を出します。送信成功時の GA4 は従来どおり `generate_lead` です。相談カードとスティッキーのクリックは `cta_click`、モーダルを開いたときは `form_open`、最初の入力は `form_start` です。

スマホでは、ページの約30%を過ぎると下部に閉じられる相談ボタンを出します。デスクトップには出しません。日本語は問い合わせモーダル、英語は記事末の Japan Scan フォームへ移動します。
