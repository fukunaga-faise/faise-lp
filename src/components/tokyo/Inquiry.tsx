'use client'

import { useEffect, useRef, useState } from 'react'
import { readVisitAttribution, trackLpEvent } from '@/lib/analytics'
import { BOOKING_IS_CALENDLY, BOOKING_URL } from '@/lib/booking'
import LeadForm, { callForm, videoForm } from './LeadForm'

// 最終セクションの問い合わせ：「15分の通話」と「無料の Japan Growth Review」を切り替える。
// #video-review へのリンクで無料レビュー、#book・#scan（旧リンク）で通話を開く。
// 予約カレンダーは NEXT_PUBLIC_BOOKING_URL があるときだけ表示する。ないときは通話の申し込みフォームだけ。
type Mode = 'call' | 'video'
const tabs: { key: Mode; label: string }[] = [
  { key: 'call', label: '15-minute call' },
  { key: 'video', label: 'Free growth review' },
]

function bookingSrc(embed: boolean) {
  const u = new URL(BOOKING_URL!)
  const a = readVisitAttribution()
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const) if (a[k]) u.searchParams.set(k, a[k])
  if (embed) {
    u.searchParams.set('embed_domain', window.location.hostname)
    u.searchParams.set('embed_type', 'Inline')
  }
  return u.toString()
}

function Booking() {
  const [src, setSrc] = useState('')
  const done = useRef(false)
  useEffect(() => {
    if (!src) return
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://calendly.com' || done.current) return
      if ((e.data as { event?: string } | null)?.event !== 'calendly.event_scheduled') return
      done.current = true
      trackLpEvent('booking_completed', { provider: 'calendly' })
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [src])
  const cls = 'inline-flex min-h-[56px] w-full items-center justify-center bg-accent px-8 text-[17px] font-semibold tracking-[-0.02em] text-white transition-colors hover:bg-accent-deep sm:w-auto'
  if (src) return <iframe src={src} title="Choose a time for your 15-minute call with Haruto" className="h-[720px] w-full border border-line bg-white" />
  return (
    <div className="mb-10 border-b border-line pb-10">
      <button
        type="button"
        className={cls}
        onClick={() => {
          trackLpEvent('booking_started', { provider: BOOKING_IS_CALENDLY ? 'calendly' : 'external' })
          if (BOOKING_IS_CALENDLY) setSrc(bookingSrc(true))
          else window.open(bookingSrc(false), '_blank', 'noopener')
        }}
      >
        Choose a time on Haruto’s calendar
      </button>
      <p className="mt-6 text-[16px] text-mute">Prefer email? Send us the details and we’ll suggest times.</p>
    </div>
  )
}

export default function Inquiry() {
  const [mode, setMode] = useState<Mode>('call')
  const [plan, setPlan] = useState('') // 「Ways to work」のどのボタンから来たか。問い合わせと一緒に送る
  useEffect(() => {
    const apply = (hash: string) => {
      if (hash === '#video-review') setMode('video')
      else if (hash === '#book' || hash === '#scan') setMode('call')
    }
    apply(window.location.hash)
    const onHash = () => apply(window.location.hash)
    // Next.js のページ内リンクは hashchange を起こさないので、クリックも見る
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="#"]')
      if (!a) return
      apply(a.hash)
      if (a.dataset.plan) setPlan(a.dataset.plan)
    }
    window.addEventListener('hashchange', onHash)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const next = mode === 'call' ? 'video' : 'call'
    setMode(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label="How would you like to start?" onKeyDown={onKey} className="grid grid-cols-2 border border-ink">
        {tabs.map((t) => (
          <button key={t.key} id={`tab-${t.key}`} type="button" role="tab" aria-selected={mode === t.key} aria-controls={`panel-${t.key}`} tabIndex={mode === t.key ? 0 : -1} onClick={() => setMode(t.key)} className={`min-h-[52px] px-3 text-[15px] font-medium transition-colors sm:text-[16px] ${mode === t.key ? 'bg-ink text-white' : 'bg-transparent text-ink hover:bg-white'}`}>
            {t.label}
          </button>
        ))}
      </div>
      {/* 入力中の内容が切り替えで消えないよう、両方を残して片方を隠す */}
      {plan && (
        <p className="mt-6 flex items-center justify-between gap-4 border-l-4 border-accent bg-white px-4 py-2 text-[15px]">
          <span>You’re asking about: <strong className="font-semibold">{plan}</strong></span>
          <button type="button" onClick={() => setPlan('')} className="min-h-[44px] underline underline-offset-4">Remove</button>
        </p>
      )}
      <div id="panel-call" role="tabpanel" aria-labelledby="tab-call" hidden={mode !== 'call'} className="pt-8">
        {BOOKING_URL && <Booking />}
        <p className="mb-7 max-w-[36em] text-[16px] leading-[1.6] text-mute">After you submit, Haruto will reply by email with times for your 15-minute call.</p>
        <LeadForm def={callForm} extra={{ plan }} labelledBy="tab-call" />
      </div>
      <div id="panel-video" role="tabpanel" aria-labelledby="tab-video" hidden={mode !== 'video'} className="pt-8">
        <p className="mb-7 max-w-[36em] text-[16px] leading-[1.6] text-mute">Send us your website or a product page. We’ll tell you how it reads to a Japanese shopper and what we’d change first.</p>
        <LeadForm def={videoForm} extra={{ plan }} labelledBy="tab-video" />
      </div>
    </div>
  )
}
