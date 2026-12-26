import DedicatedPageView, { dedicatedMetadata } from '@/components/tokyo/DedicatedPage'
import { marketEntryPage } from '@/lib/phase1-pages'

export const metadata = dedicatedMetadata(marketEntryPage)

export default function Page() {
  return <DedicatedPageView page={marketEntryPage} />
}
