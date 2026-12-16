'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, CheckCircle, Loader2 } from 'lucide-react'
import { contactContext, trackFormOpen, trackFormStart, trackGenerateLead, trackLpEvent } from '@/lib/analytics'

// 英語LP の無料診断フォーム（Free Japan Market Assessment）。項目は4つだけ。
// 送信先は既存の /api/contact（inquiryType: japan-launch / form_name: japan_assessment）なので、通知メール・自動返信はそのまま。
// GA4 には個人情報を送らない（フォーム名・場所・エラーの種類だけ）。generate_lead は送信成功時に1回だけ。
const FORM = 'japan_assessment'
const empty = { name: '', email: '', website: '', message: '' }
type Key = keyof typeof empty

const inputClass =
  'w-full rounded-md border border-[#cfd3db] bg-white px-4 py-3.5 text-base text-[#0f0f0f] placeholder:text-[#8a8f9c] transition-colors focus:border-beni focus:outline-none focus:ring-2 focus:ring-beni/20'
const labelClass = 'mb-1.5 block text-[13.5px] font-semibold text-[#333]'

// 「brand.com」のような入力も受け付ける（https:// を補う）
function normalizeUrl(v: string) {
  const t = v.trim()
  if (!t) return t
  return /^https?:\/\//i.test(t) ? t : `https://${t}`
}
function isUrl(v: string) {
  try {
    const u = new URL(v)
    return (u.protocol === 'http:' || u.protocol === 'https:') && u.hostname.includes('.')
  } catch {
    return false
  }
}

export default function AssessmentForm() {
  const [form, setForm] = useState(empty)
  const [hp, setHp] = useState('') // スパム対策のハニーポット（人には見えない）
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const busy = useRef(false)
  const started = useRef(false)
  const leadSent = useRef(false)
  const root = useRef<HTMLFormElement>(null)

  // 表示を1回だけ計測（contact_form_view と、既存レポート用の form_open）
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        trackLpEvent('contact_form_view', { form_name: FORM })
        trackFormOpen(FORM)
        io.disconnect()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const onStart = () => {
    if (started.current) return
    started.current = true
    trackLpEvent('contact_form_start', { form_name: FORM })
    trackFormStart(FORM)
  }

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const fail = (type: string, message: string) => {
    setStatus('error')
    setError(message)
    trackLpEvent('contact_form_error', { form_name: FORM, error_type: type })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy.current) return // 二重送信を防ぐ
    const website = normalizeUrl(form.website)
    if (!isUrl(website)) return fail('invalid_url', 'Please enter a valid product or company URL, for example brand.com.')
    busy.current = true
    setStatus('loading')
    setError('')
    trackLpEvent('contact_form_submit', { form_name: FORM })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website, hp_field: hp, inquiryType: 'japan-launch', form_name: FORM, ...contactContext() }),
      })
      if (!res.ok) {
        busy.current = false
        return fail(res.status === 400 ? 'validation' : 'server', 'Something went wrong and your message was not sent. Please check the fields and try again.')
      }
      setStatus('success')
      if (!leadSent.current) {
        leadSent.current = true
        trackGenerateLead({ form_name: FORM, lead_source_page: window.location.pathname, lead_category: 'japan_launch', lead_language: 'en' })
      }
    } catch {
      busy.current = false
      fail('network', 'We couldn’t reach our server. Please check your connection and try again — your answers are still here.')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-2xl bg-white px-6 py-14 text-center text-sumi">
        <CheckCircle size={44} className="text-beni" aria-hidden="true" />
        <p className="font-mincho text-[24px] font-bold">Thank you for sharing your product!</p>
        <p className="max-w-[28em] text-[15.5px] leading-[1.75] text-[#444]">Our Tokyo-based team will review your product and get back to you within 2 business days.</p>
      </div>
    )
  }

  const loading = status === 'loading'
  return (
    <form ref={root} onSubmit={submit} onFocus={onStart} noValidate={false} aria-labelledby="assessment-form-title" className="rounded-2xl bg-white p-5 text-sumi shadow-[0_24px_60px_-36px_rgba(20,24,92,0.6)] sm:p-8">
      <h3 id="assessment-form-title" className="font-mincho text-[24px] font-bold leading-[1.3] md:text-[28px]">
        Get Your Free Japan Market Assessment
      </h3>
      <p className="mt-2 text-[15px] leading-[1.7] text-[#555]">Share your product with us and discover its potential in Japan.</p>
      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor="as-name" className={labelClass}>
            Your Name <span className="text-beni">*</span>
          </label>
          <input id="as-name" name="name" required autoComplete="name" value={form.name} onChange={set('name')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="as-email" className={labelClass}>
            Business Email <span className="text-beni">*</span>
          </label>
          <input id="as-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder="name@brand.com" value={form.email} onChange={set('email')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="as-website" className={labelClass}>
            Product or Company URL <span className="text-beni">*</span>
          </label>
          <input id="as-website" name="website" required autoComplete="url" inputMode="url" placeholder="brand.com/product" value={form.website} onChange={set('website')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="as-message" className={labelClass}>
            Anything else you’d like us to know? <span className="font-normal text-[#666]">(optional)</span>
          </label>
          <textarea id="as-message" name="message" rows={3} value={form.message} onChange={set('message')} placeholder="Where it sells today, your goals for Japan, timing…" className={`${inputClass} resize-y`} />
        </div>
        {/* ハニーポット：画面にも読み上げにも出さない */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="as-hp">Leave this field empty</label>
          <input id="as-hp" name="hp_field" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
        </div>
        {status === 'error' && (
          <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-[14px] text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-beni px-8 py-4 text-[15.5px] font-bold text-white transition-colors hover:bg-beni-deep disabled:cursor-wait disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Get My Free Assessment <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-[#444]">
          {['No commitment', 'Free of charge', 'Response within 2 business days', 'Your information is kept confidential'].map((t) => (
            <li key={t} className="flex gap-2">
              <Check size={16} strokeWidth={2.5} aria-hidden="true" className="mt-[0.15em] shrink-0 text-beni" />
              {t}
            </li>
          ))}
        </ul>
        <p className="text-[12.5px] leading-relaxed text-[#666]">
          By sending, you agree to our{' '}
          <Link href="/en/launch-ninja/privacy" className="underline underline-offset-2 hover:text-beni">
            Privacy policy
          </Link>
          . NDA available on request.
        </p>
      </div>
    </form>
  )
}
