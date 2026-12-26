import DedicatedPageView, { dedicatedMetadata } from '@/components/tokyo/DedicatedPage'
import { growSalesPage } from '@/lib/phase1-pages'

export const metadata = dedicatedMetadata(growSalesPage)

export default function Page() {
  return <DedicatedPageView page={growSalesPage} />
}
