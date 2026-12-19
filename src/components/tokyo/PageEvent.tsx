'use client'

import { useEffect } from 'react'
import { trackLpEvent, type LpEvent } from '@/lib/analytics'

// ページの表示を1回だけ計測する（例：case_study_view）
export default function PageEvent({ event, id }: { event: LpEvent; id: string }) {
  useEffect(() => trackLpEvent(event, { item_id: id }), [event, id])
  return null
}
