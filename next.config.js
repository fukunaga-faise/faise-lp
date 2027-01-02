// 問い合わせページを推測して直接アクセスされる URL（GA4 で 404 を確認済み）を、
// トップの問い合わせフォーム（#contact-form でモーダルが開く）へ転送する。
const contactPaths = [
  '/contact',
  '/contact.html',
  '/contact-us',
  '/contactus',
  '/inquiry',
  '/inquiry.html',
  '/form',
  '/mail',
  '/otoiawase',
  '/toiawase',
  '/お問い合わせ',
  '/%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B',
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  // キレイキャスティングのLP（public/kirei-casting の静的HTML）を /kirei-casting で配信する
  async rewrites() {
    return {
      beforeFiles: [{ source: '/kirei-casting', destination: '/kirei-casting/index.html' }],
    }
  },
  // インフルエンサー投稿のサムネイル（一時非表示中）を検索結果に出さない
  async headers() {
    return [
      { source: '/images/japan-launch/cyspera-reel-:n.jpg', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      { source: '/images/japan-ninja/web/reel-:n.webp', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ]
  },
  async redirects() {
    // 英語サイトは Faise Japan（/en/faise-japan 以下）だけ。旧 URL（/en/japan-launch 以下）は新しい URL へ 301 で恒久転送する。
    // permanent: true は 308 になる。Search Console が旧ガイド URL を正規のまま残しているため、ここでは 301 を明示する。
    // /en/japan-launch/guide/* は :path* に含まれる。末尾スラッシュは middleware が先に 301 する。
    // 以前の英訳ページ（/en、/en/clinic、/en/services/…、/en/works/…）も LP へ 301 する。
    const englishRetired = ['/en', '/en/clinic/:path*', '/en/services/:path*', '/en/works/:path*'].map((source) => ({
      source,
      destination: '/en/faise-japan',
      statusCode: 301,
    }))
    const renamed = [
      // 2026-12-25 ブランド名を出さない URL へ変更
      // 2026-12-24 掲載をやめた事例
      { source: '/en/faise-japan/case-studies/ergonomic-chair', destination: '/en/faise-japan/case-studies', statusCode: 301 },
      { source: '/en/faise-japan/case-studies/makeup-creator-collaboration', destination: '/en/faise-japan/case-studies', statusCode: 301 },
      { source: '/en/faise-japan/case-studies/cyspera', destination: '/en/faise-japan/case-studies/skincare-launch', statusCode: 301 },
      // 独占販売のサービスは終了（2026-12）
      { source: '/en/launch-ninja/services/exclusive-distribution-japan', destination: '/en/faise-japan/services', statusCode: 301 },
      { source: '/en/faise-japan/services/exclusive-distribution-japan', destination: '/en/faise-japan/services', statusCode: 301 },
      { source: '/en/japan-launch/services/exclusive-distribution-japan', destination: '/en/faise-japan/services', statusCode: 301 },
      // 2026-12-20 に /en/launch-ninja から /en/faise-japan へ変更。1回の転送で新しい URL に届くようにする
      { source: '/en/launch-ninja', destination: '/en/faise-japan', statusCode: 301 },
      { source: '/en/launch-ninja/:path*', destination: '/en/faise-japan/:path*', statusCode: 301 },
      { source: '/downloads/:old(faise-tokyo|launch-ninja)-overview.pdf', destination: '/downloads/faise-japan-overview.pdf', statusCode: 301 },
      { source: '/og/faise-tokyo.jpg', destination: '/og/faise-japan.jpg', statusCode: 301 },
      { source: '/en/japan-launch', destination: '/en/faise-japan', statusCode: 301 },
      { source: '/en/japan-launch/:path*', destination: '/en/faise-japan/:path*', statusCode: 301 },
    ]
    // 受付ネコの手は終了。旧URLはトップへ恒久転送（308）。
    const retired = [{ source: '/uketsuke-neko', destination: '/', permanent: true }]
    // 問い合わせ URL の推測アクセス：日本語はトップのフォーム、英語は LP の問い合わせフォームへ
    const contact = contactPaths.flatMap((source) => [
      { source, destination: '/#contact-form', permanent: true },
      { source: `/en${source}`, destination: '/en/faise-japan#book', permanent: true },
    ])
    // 繁体字中国語（台湾・香港）：言語コードだけの URL を中国語トップへ
    const chinese = ['tw', 'hk'].flatMap((l) => [
      { source: `/zh-${l}`, destination: `/zh-${l}/faise-japan`, statusCode: 301 },
      // 2026-12-30 の数時間だけ公開した URL。英語版と同じ構成に作り直した
      { source: `/zh-${l}/faise-japan/japan-market-entry`, destination: `/zh-${l}/faise-japan/services/japan-market-entry-strategy`, statusCode: 301 },
      { source: `/zh-${l}/faise-japan/makuake`, destination: `/zh-${l}/faise-japan/services/japan-pr-crowdfunding`, statusCode: 301 },
    ])
    return [...chinese, ...retired, ...renamed, ...englishRetired, ...contact]
  },
}

module.exports = nextConfig
