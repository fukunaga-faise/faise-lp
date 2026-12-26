import JaDecisionView, { jaDecisionMetadata } from '@/components/views/JaDecisionView'
import { whyFaisePage } from '@/lib/ja-decision-pages'

export const metadata = jaDecisionMetadata(whyFaisePage)

export default function Page() {
  return <JaDecisionView page={whyFaisePage} />
}
