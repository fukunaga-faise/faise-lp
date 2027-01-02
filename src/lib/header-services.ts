// ヘッダーのサービスメニュー。リンクは初期HTMLに出し、検索エンジンとAIクローラーが辿れるようにする。
import { INFLUENCER_PATH, LP_PATH, SERVICES_PATH } from './faise-tokyo'

export type HeaderMenuLink = { label: string; href: string }

export const jaHeaderServices = {
  parentLabel: 'サービス',
  parentHref: '#service',
  services: [
    { label: '戦略・コンセプト設計', href: '/services/strategy' },
    { label: '広告制作', href: '/services/ad-creative' },
    { label: 'インフルエンサーマーケティング', href: '/services/influencer-marketing' },
    { label: 'SNS運用', href: '/services/sns' },
    { label: '広告運用', href: '/services/digital-ads' },
  ] satisfies HeaderMenuLink[],
  related: [
    { label: '美容・コスメブランド向け', href: '/industries/beauty-cosmetics-brand' },
    { label: '海外ブランドの日本上陸支援', href: '/japan-launch' },
    { label: 'なぜFaiseか', href: '/why-faise' },
  ] satisfies HeaderMenuLink[],
}

export const enHeaderServices = {
  parentLabel: 'Services',
  parentHref: SERVICES_PATH,
  services: [
    { label: 'Market Entry Strategy', href: `${SERVICES_PATH}/japan-market-entry-strategy` },
    { label: 'Influencer Marketing', href: INFLUENCER_PATH },
    { label: 'Paid Media & Ads', href: `${SERVICES_PATH}/japan-ads-management` },
    { label: 'Social Media Marketing', href: `${SERVICES_PATH}/social-media-marketing-japan` },
    { label: 'Localization & E-Commerce', href: `${SERVICES_PATH}/japanese-localization` },
    { label: 'Amazon Japan & Rakuten', href: `${SERVICES_PATH}/amazon-japan-rakuten` },
    { label: 'PR & Crowdfunding / Makuake', href: `${SERVICES_PATH}/japan-pr-crowdfunding` },
  ] satisfies HeaderMenuLink[],
  related: [
    { label: 'K-Beauty & Cosmetics', href: `${LP_PATH}/industries/k-beauty-cosmetics-marketing` },
    { label: 'Grow Sales in Japan', href: `${LP_PATH}/grow-sales-in-japan` },
    { label: 'View all services', href: SERVICES_PATH },
  ] satisfies HeaderMenuLink[],
}
