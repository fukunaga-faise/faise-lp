'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { contactContext, trackFormOpen, trackFormStart, trackGenerateLead, trackLpEvent, type LpEvent } from '@/lib/analytics'
import { LAST_CTA_KEY } from '@/components/TrackedAnchor'
import { LP_PATH } from '@/lib/faise-tokyo'

// 英語サイトの問い合わせフォーム（通話・無料レビュー・代理店・記事）を、項目の定義だけ変えて1つの部品で作る。
// 送信先は既存の /api/contact（Resend で通知）。ハニーポット・二重送信の防止・入力保持・流入元の送付は以前のフォームから引き継ぐ。
// GA4 には個人情報を送らない。完了イベント（done）と generate_lead は、送信に成功したときに1回だけ送る。
export type Field = {
  name: string
  label: string
  type: 'text' | 'email' | 'url' | 'textarea' | 'select'
  required?: boolean
  options?: string[]
  placeholder?: string
  hint?: string
  autoComplete?: string
  half?: boolean
  more?: boolean // 任意の項目。「Add details」にたたんでおく
}
export type FormDef = {
  id: 'growth_call' | 'video_review' | 'agency_partner' | 'article_scan' | 'overview_pdf'
  fields: Field[]
  submit: string
  done: LpEvent
  thanks: { title: string; body: string; link?: { label: string; href: string } }
}

const FULL_NAME: Field = { name: 'name', label: 'Full name', type: 'text', required: true, autoComplete: 'name', half: true }
const EMAIL: Field = { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@brand.com', half: true }

// 必須は3項目だけ。任意の3項目はたたんでおき、書きたい人だけが開く
const DETAILS: Field[] = [
  { name: 'selling', label: 'Where are you in Japan today?', type: 'select', more: true, options: ['Selling, and we want to grow faster', 'Selling, but only a little', 'Not yet, planning to launch', 'We are an agency'] },
  { name: 'budget', label: 'Monthly marketing budget for Japan', type: 'select', more: true, hint: 'Your total for Japan, including ads, creators and outside partners.', options: ['Under $5,000', '$5,000–$15,000', '$15,000–$30,000', '$30,000–$100,000', '$100,000+', 'Still exploring'] },
  { name: 'challenge', label: 'Current challenges', type: 'textarea', more: true },
]
export const callForm: FormDef = {
  id: 'growth_call',
  submit: 'Request my 15-minute call',
  done: 'contact_form_submit',
  thanks: { title: 'Thank you. Your request is in.', body: 'Haruto will reply by email within 2 business days with times for your 15-minute call.' },
  fields: [{ ...FULL_NAME, label: 'Name' }, EMAIL, { name: 'website', label: 'Company website or product URL', type: 'url', required: true, autoComplete: 'url', placeholder: 'brand.com' }, ...DETAILS],
}
// 無料の Japan Growth Review。id とイベント名は以前の「動画レビュー」のまま（GA4 の計測を途切れさせないため）
export const videoForm: FormDef = {
  id: 'video_review',
  submit: 'Get my free growth review',
  done: 'video_review_submit',
  thanks: { title: 'Thank you. We have your product.', body: 'We’ll look at it through the eyes of a Japanese shopper and reply by email within 2 business days.' },
  fields: [{ ...FULL_NAME, label: 'Name' }, EMAIL, { name: 'website', label: 'Company website or product URL', type: 'url', required: true, autoComplete: 'url', placeholder: 'brand.com/product' }, ...DETAILS],
}
export const articleForm: FormDef = { ...videoForm, id: 'article_scan', fields: videoForm.fields.filter((f) => f.name !== 'selling' && f.name !== 'budget') }
export const overviewForm: FormDef = {
  id: 'overview_pdf',
  submit: 'Get the PDF',
  done: 'overview_pdf_submit',
  thanks: { title: 'Here is your PDF.', body: 'We’ll email you the link too, so it’s easy to share with your team.', link: { label: 'Download the overview (PDF)', href: '/downloads/faise-tokyo-overview.pdf' } },
  fields: [{ ...FULL_NAME, label: 'Name' }, EMAIL, { name: 'company', label: 'Company or brand', type: 'text', autoComplete: 'organization' }],
}
export const agencyForm: FormDef = {
  id: 'agency_partner',
  submit: 'Start the conversation',
  done: 'agency_partner_inquiry',
  thanks: { title: 'Thank you for reaching out.', body: 'Haruto will reply by email within 2 business days.' },
  fields: [
    FULL_NAME,
    EMAIL,
    { name: 'website', label: 'Agency website', type: 'url', required: true, autoComplete: 'url', placeholder: 'agency.com' },
    { name: 'challenge', label: 'What do your clients need in Japan?', type: 'textarea', hint: 'A rough outline is enough. We can sign an NDA before you share client details.' },
  ],
}

const box = 'w-full border border-[#8C8C88] bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-[#767672] hover:border-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 aria-[invalid=true]:border-[#B42318]'

function normalizeUrl(v: string) {
  const t = v.trim()
  return !t || /^https?:\/\//i.test(t) ? t : `https://${t}`
}
function isUrl(v: string) {
  try {
    return new URL(v).hostname.includes('.')
  } catch {
    return false
  }
}
function check(f: Field, raw: string) {
  const v = raw.trim()
  if (!v) return f.required ? (f.type === 'select' ? 'Please choose one.' : f.type === 'email' ? 'Please enter your work email.' : f.type === 'url' ? 'Please enter a web address.' : 'Please fill this in.') : ''
  if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'This email doesn’t look right. Example: name@brand.com'
  if (f.type === 'url' && !isUrl(normalizeUrl(v))) return 'Please enter a valid address. Example: brand.com'
  return ''
}

export default function LeadForm({ def, extra = {}, labelledBy }: { def: FormDef; extra?: Record<string, string>; labelledBy?: string }) {
  const [v, setV] = useState<Record<string, string>>({})
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [hp, setHp] = useState('') // スパム対策のハニーポット（人には見えない）
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [fail, setFail] = useState('')
  const busy = useRef(false)
  const started = useRef(false)
  const root = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const key = (n: string) => `${def.id}-${n}`

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        trackLpEvent('contact_form_view', { form_name: def.id })
        trackFormOpen(def.id)
        io.disconnect()
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [def.id])
  useEffect(() => {
    if (status === 'success') done.current?.focus()
  }, [status])

  const error = (type: string, msg: string) => {
    busy.current = false
    setStatus('error')
    setFail(msg)
    trackLpEvent('contact_form_error', { form_name: def.id, error_type: type })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy.current) return
    const bad = Object.fromEntries(def.fields.map((f) => [f.name, check(f, v[f.name] ?? '')]).filter(([, m]) => m))
    setErrs(bad)
    const first = def.fields.find((f) => bad[f.name])
    if (first) {
      document.getElementById(key(first.name))?.focus()
      return error('validation', '')
    }
    busy.current = true
    setStatus('loading')
    setFail('')
    let cta = ''
    try {
      cta = sessionStorage.getItem(LAST_CTA_KEY) ?? ''
    } catch {}
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, ...extra, cta, website: normalizeUrl(v.website ?? ''), hp_field: hp, form_name: def.id, ...contactContext() }),
      })
      if (!res.ok) return error(res.status === 400 ? 'validation' : 'server', 'Your message was not sent. Please check the fields and try again, or email fukunaga@faise-inc.com.')
      setStatus('success')
      trackLpEvent(def.done, { form_name: def.id })
      trackGenerateLead({ form_name: def.id, lead_source_page: window.location.pathname, lead_category: def.id === 'agency_partner' ? 'agency' : 'brand', lead_language: 'en' })
    } catch {
      error('network', 'We couldn’t reach our server. Please check your connection and try again. Your answers are still here.')
    }
  }

  if (status === 'success') {
    return (
      <div ref={done} tabIndex={-1} role="status" className="border-t-2 border-accent py-12 outline-none">
        <p className="t-h3">{def.thanks.title}</p>
        <p className="mt-3 max-w-[32em] text-[17px] leading-[1.6] text-mute">{def.thanks.body}</p>
        {def.thanks.link && (
          <a href={def.thanks.link.href} target="_blank" rel="noopener" data-cta={`${def.id}_download`} className="mt-7 inline-flex min-h-[56px] items-center bg-accent px-7 text-[17px] font-semibold tracking-[-0.02em] text-white hover:bg-accent-deep">
            {def.thanks.link.label}
          </a>
        )}
      </div>
    )
  }

  const more = def.fields.filter((f) => f.more)
  const row = (f: Field) => {
    const msg = errs[f.name]
    const props = {
      id: key(f.name),
      name: f.name,
      required: f.required,
      value: v[f.name] ?? '',
      'aria-invalid': msg ? true : undefined,
      'aria-describedby': [msg && `${key(f.name)}-err`, f.hint && `${key(f.name)}-hint`].filter(Boolean).join(' ') || undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const value = e.target.value
        setV((p) => ({ ...p, [f.name]: value }))
        if (msg) setErrs((p) => ({ ...p, [f.name]: check(f, value) }))
      },
    }
    return (
      <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
        <label htmlFor={props.id} className="mb-2 block text-[15px] font-medium text-ink">
          {f.label} {!f.required && <span className="font-normal text-mute">(optional)</span>}
        </label>
        {f.type === 'textarea' ? (
          <textarea {...props} rows={3} placeholder={f.placeholder} className={`${box} resize-y`} />
        ) : f.type === 'select' ? (
          <select {...props} className={`${box} tokyo-select appearance-none pr-12`}>
            <option value="">Choose one</option>
            {f.options!.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input {...props} type={f.type === 'email' ? 'email' : 'text'} inputMode={f.type === 'text' ? undefined : f.type} autoComplete={f.autoComplete} placeholder={f.placeholder} className={box} />
        )}
        {f.hint && <p id={`${key(f.name)}-hint`} className="mt-2 text-[14px] leading-[1.5] text-mute">{f.hint}</p>}
        {msg && <p id={`${key(f.name)}-err`} className="mt-2 text-[14px] font-medium text-[#B42318]">{msg}</p>}
      </div>
    )
  }

  return (
    <form
      ref={root}
      onSubmit={submit}
      onFocus={() => {
        if (started.current) return
        started.current = true
        trackLpEvent('contact_form_start', { form_name: def.id })
        trackFormStart(def.id)
      }}
      noValidate
      aria-labelledby={labelledBy}
      className="grid grid-cols-1 gap-x-5 gap-y-6 text-left sm:grid-cols-2"
    >
      {def.fields.filter((f) => !f.more).map(row)}
      {more.length > 0 && (
        <details className="group sm:col-span-2">
          <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-[15px] font-medium underline decoration-ink/35 underline-offset-[6px] hover:decoration-accent [&::-webkit-details-marker]:hidden">
            Add details (optional)
            <span aria-hidden="true" className="group-open:rotate-45">+</span>
          </summary>
          <div className="mt-4 grid grid-cols-1 gap-x-5 gap-y-6">{more.map(row)}</div>
        </details>
      )}
      {/* ハニーポット：画面にも読み上げにも出さない */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={key('hp')}>Leave this field empty</label>
        <input id={key('hp')} name="hp_field" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>
      {status === 'error' && fail && (
        <p role="alert" className="border-l-2 border-[#B42318] bg-[#FDF1F0] px-4 py-3 text-[15px] text-[#7A1A12] sm:col-span-2">
          {fail}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === 'loading'} aria-busy={status === 'loading'} className="inline-flex min-h-[56px] w-full items-center justify-center bg-accent px-8 text-[17px] font-semibold tracking-[-0.02em] text-white transition-colors hover:bg-accent-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto">
          {status === 'loading' ? 'Sending…' : def.submit}
        </button>
        <p className="mt-4 text-[14px] leading-[1.6] text-mute">
          {def.id === 'overview_pdf' ? 'We’ll also email you the link.' : 'We reply within 2 business days.'} See our{' '}
          <Link href={`${LP_PATH}/privacy`} className="underline underline-offset-2 hover:text-ink">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  )
}
