import DedicatedPageView, { dedicatedMetadata } from '@/components/tokyo/DedicatedPage'
import { kbeautyPage } from '@/lib/phase1-pages'

export const metadata = dedicatedMetadata(kbeautyPage)

export default function Page() {
  return <DedicatedPageView page={kbeautyPage} />
}
