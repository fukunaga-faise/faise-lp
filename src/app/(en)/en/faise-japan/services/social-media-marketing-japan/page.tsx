import DedicatedPageView, { dedicatedMetadata } from '@/components/tokyo/DedicatedPage'
import { socialPage } from '@/lib/phase1-pages'

export const metadata = dedicatedMetadata(socialPage)

export default function Page() {
  return <DedicatedPageView page={socialPage} />
}
