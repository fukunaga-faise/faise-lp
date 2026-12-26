import JaDecisionView, { jaDecisionMetadata } from '@/components/views/JaDecisionView'
import { beautyBrandPage } from '@/lib/ja-decision-pages'

export const metadata = jaDecisionMetadata(beautyBrandPage)

export default function Page() {
  return <JaDecisionView page={beautyBrandPage} />
}
