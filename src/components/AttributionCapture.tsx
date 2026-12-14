'use client'

import { useEffect } from 'react'
import { captureVisitAttribution } from '@/lib/analytics'

// 全ページの最初の表示で、UTM・着地ページ・参照元を sessionStorage に残す。
export default function AttributionCapture() {
  useEffect(() => {
    captureVisitAttribution()
  }, [])
  return null
}
