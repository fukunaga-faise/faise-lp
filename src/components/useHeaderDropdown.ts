'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'

const CLOSE_DELAY_MS = 280
const VIEWPORT_PAD = 16

export function useHeaderDropdown() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLLIElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number>()
  const pinned = useRef(false)
  const skipFocusOpen = useRef(false)
  const panelId = useId()

  const openNow = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      if (!pinned.current) setOpen(false)
    }, CLOSE_DELAY_MS)
  }
  const closeNow = (restoreFocus = false) => {
    window.clearTimeout(closeTimer.current)
    pinned.current = false
    setOpen(false)
    if (restoreFocus) {
      skipFocusOpen.current = true
      triggerRef.current?.focus()
    }
  }

  const onMouseEnter = () => {
    openNow()
  }
  const onMouseLeave = () => {
    closeSoon()
  }
  const onTriggerClick = () => {
    if (pinned.current) {
      closeNow()
      return
    }
    // ホバーで既に開いているときは、同じクリックで閉じない
    pinned.current = true
    openNow()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !open) return
      const active = document.activeElement
      const restore = !!wrapRef.current?.contains(active)
      closeNow(restore)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.clearTimeout(closeTimer.current)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) closeNow()
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [open])

  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const clamp = () => {
      const wrap = wrapRef.current
      if (!wrap) return
      panel.style.right = 'auto'
      panel.style.left = '0px'
      panel.style.marginLeft = '0px'
      const wrapRect = wrap.getBoundingClientRect()
      const rect = panel.getBoundingClientRect()
      if (rect.width === 0) return
      let viewportLeft = rect.left
      const maxLeft = window.innerWidth - VIEWPORT_PAD - rect.width
      if (viewportLeft < VIEWPORT_PAD) viewportLeft = VIEWPORT_PAD
      if (viewportLeft > maxLeft) viewportLeft = Math.max(VIEWPORT_PAD, maxLeft)
      panel.style.left = `${viewportLeft - wrapRect.left}px`
    }
    clamp()
    window.addEventListener('resize', clamp)
    return () => window.removeEventListener('resize', clamp)
  }, [open])

  return {
    open,
    panelId,
    wrapRef,
    panelRef,
    triggerRef,
    openNow,
    closeSoon,
    onMouseEnter,
    onMouseLeave,
    onTriggerClick,
    onFocus: () => {
      if (skipFocusOpen.current) {
        skipFocusOpen.current = false
        return
      }
      openNow()
    },
    onBlur: (related: EventTarget | null) => {
      if (!wrapRef.current?.contains(related as Node)) closeSoon()
    },
  }
}
