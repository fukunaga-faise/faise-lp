'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { trackFormOpen, trackFormStart } from '@/lib/analytics'

// モーダルは開いたとき、ページ内フォームは画面に入ったとき。同じ表示では1回。
export function useFormOpen(formName: string, open: boolean) {
  const seen = useRef(false)
  useEffect(() => {
    if (!open) {
      seen.current = false
      return
    }
    if (seen.current) return
    seen.current = true
    trackFormOpen(formName)
  }, [open, formName])
}

export function useFormVisible(formName: string, ref: RefObject<HTMLElement | null>) {
  const seen = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || seen.current) return
        seen.current = true
        trackFormOpen(formName)
        io.disconnect()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [formName, ref])
}

// そのフォーム表示での最初の入力だけ。モーダルを閉じると viewKey を変えてリセットする。
export function useFormStart(formName: string, viewKey: boolean | string) {
  const started = useRef(false)
  useEffect(() => {
    started.current = false
  }, [viewKey, formName])
  return () => {
    if (started.current) return
    started.current = true
    trackFormStart(formName)
  }
}
