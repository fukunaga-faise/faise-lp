import Home, { homeMetadata } from '@/components/tokyo/Home'

// Faise Japan の英語トップ。URL は検索評価を引き継ぐため /en/faise-japan のまま使う
export const metadata = homeMetadata()

export default function Page() {
  return <Home />
}
