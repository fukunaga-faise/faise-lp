'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { contactContext, trackFormOpen, trackFormStart, trackGenerateLead, trackLpEvent, type LpEvent } from '@/lib/analytics'
import { LAST_CTA_KEY } from '@/components/TrackedAnchor'
import { CTA, LP_PATH, inquirySteps } from '@/lib/faise-tokyo'
import { useZh } from '@/lib/zh/context'
import { zhDef, zhFormText, zhSteps } from '@/lib/zh/form'
import { zhHref } from '@/lib/zh-paths'

// 英語サイトの問い合わせフォーム（ご相談・代理店・記事・資料請求）を、項目の定義だけ変えて1つの部品で作る。
// 送信先は既存の /api/contact（Resend で通知）。ハニーポット・二重送信の防止・入力保持・流入元の送付は以前のフォームから引き継ぐ。
// GA4 には個人情報を送らない。完了イベント（done）と generate_lead は、送信に成功したときに1回だけ送る。
export type Field = {
  name: string
  label: string
  type: 'text' | 'email' | 'url' | 'textarea' | 'select'
  required?: boolean
  options?: string[]
  optionLabels?: string[] // 中国語ページ用。画面の表示だけを変え、送る値は options（英語）のまま
  placeholder?: string
  hint?: string
  autoComplete?: string
  half?: boolean
}
export type FormDef = {
  id: 'growth_call' | 'video_review' | 'agency_partner' | 'article_scan' | 'overview_pdf'
  fields: Field[]
  submit: string
  done: LpEvent
  thanks: { title: string; body: string; link?: { label: string; href: string } }
}

// 画面の文言。中国語ページでは zh/form.ts の文言に替わる
export type FormText = {
  required: string; choose: string; emailEmpty: string; urlEmpty: string; emailBad: string; urlBad: string
  optional: string; chooseOne: string; failed: string; network: string; sending: string; hp: string; next: string; lang: string
  privacy: [string, string, string]; pdfNote: string; replyNote: string
}
const EN_TEXT: FormText = {
  required: 'Please fill this in.', choose: 'Please choose one.', emailEmpty: 'Please enter your work email.', urlEmpty: 'Please enter a web address.',
  emailBad: 'This email doesn’t look right. Example: name@brand.com', urlBad: 'Please enter a valid address. Example: brand.com',
  optional: '(optional)', chooseOne: 'Choose one', sending: 'Sending…', hp: 'Leave this field empty', next: 'What happens next', lang: 'en',
  failed: 'Your message was not sent. Please check the fields and try again, or email fukunaga@faise-inc.com.',
  network: 'We couldn’t reach our server. Please check your connection and try again. Your answers are still here.',
  privacy: ['See our ', 'privacy policy', '.'], pdfNote: 'We’ll also email you the link. ', replyNote: 'We reply within 2 business days. ',
}

const FULL_NAME: Field = { name: 'name', label: 'Full name', type: 'text', required: true, autoComplete: 'name', half: true }
const EMAIL: Field = { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@brand.com', half: true }

// ご相談フォーム：必須は名前とメールだけ。日本での状況と予算は、返信の前に状況をつかむための任意の選択式。id は以前の「通話の申し込み」のまま（GA4 と毎日の件数集計を途切れさせないため）
const CONSULT: Field[] = [
  { ...FULL_NAME, label: 'Name' },
  EMAIL,
  { name: 'website', label: 'Company website', type: 'url', autoComplete: 'url', placeholder: 'brand.com' },
  { name: 'japan_status', label: 'Where are you in Japan today?', type: 'select', options: ['Not yet in Japan', 'Selling on Amazon or other online stores', 'Working with a distributor', 'Other'] },
  { name: 'japan_budget', label: 'Estimated marketing budget', type: 'select', options: ['Under $10,000', '$10,000–$25,000', '$25,000–$50,000', 'Over $50,000', 'Not sure yet'], hint: 'For one project or your first three months, including our fee, creators and ads. A rough idea is fine.' },
  { name: 'challenge', label: 'How can we help?', type: 'textarea', placeholder: 'Tell us about your brand and what you’d like to do in Japan.' },
]
export const contactForm: FormDef = {
  id: 'growth_call',
  submit: CTA.send,
  done: 'contact_form_submit',
  thanks: { title: 'Thank you.', body: 'We’ve received your message and will reply by email within 2 business days.' },
  fields: CONSULT,
}
// 英語ガイドの末尾に置く同じフォーム。どの記事から来たかを分けて数える
export const articleForm: FormDef = { ...contactForm, id: 'article_scan', done: 'video_review_submit' }
export const overviewForm: FormDef = {
  id: 'overview_pdf',
  submit: 'Get the PDF',
  done: 'overview_pdf_submit',
  thanks: { title: 'Here is your PDF.', body: 'We’ll email you the link too, so it’s easy to share with your team.', link: { label: 'Download the overview (PDF)', href: '/downloads/faise-japan-overview.pdf' } },
  fields: [{ ...FULL_NAME, label: 'Name' }, EMAIL, { name: 'company', label: 'Company or brand', type: 'text', autoComplete: 'organization' }],
}
export const agencyForm: FormDef = {
  id: 'agency_partner',
  submit: CTA.client,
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
// サーバー（/api/contact の isWebUrl）と同じ条件にそろえる。片方だけ通ると、理由を出せないまま送信に失敗する
function isUrl(v: string) {
  if (v.length > 500 || /\s/.test(v)) return false
  try {
    return new URL(v).hostname.includes('.')
  } catch {
    return false
  }
}
function check(f: Field, raw: string, t: FormText) {
  const v = raw.trim()
  if (!v) return f.required ? (f.type === 'select' ? t.choose : f.type === 'email' ? t.emailEmpty : f.type === 'url' ? t.urlEmpty : t.required) : ''
  if (f.type === 'email' && (v.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))) return t.emailBad
  // 任意の URL 欄は「N/A」「Not yet」などと書かれても止めない。書かれたまま届ける
  if (f.type === 'url' && f.required && !isUrl(normalizeUrl(v))) return t.urlBad
  return ''
}

// 送信後の流れ。ご相談フォームの見出しのすぐ下に置く（スマホは縦、PC は横に3つ）
export function InquirySteps({ className = '' }: { className?: string }) {
  const zh = useZh()
  const steps = zh ? zhSteps(zh) : inquirySteps
  const label = zh ? zhFormText(zh).next : EN_TEXT.next
  return (
    <ol aria-label={label} className={`grid gap-x-5 gap-y-3 border-y border-line py-5 sm:grid-cols-3 ${className}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[22px_1fr] sm:block">
          <span aria-hidden="true" className="font-head text-[18px] leading-[1.35] text-accent-deep sm:text-[22px]">{i + 1}</span>
          <p className="text-[15px] leading-[1.4]"><span className="font-semibold">{s.title}</span>{s.body && <span className="text-mute"> {s.body}</span>}</p>
        </li>
      ))}
    </ol>
  )
}

export default function LeadForm({ def: enDef, extra = {}, labelledBy }: { def: FormDef; extra?: Record<string, string>; labelledBy?: string }) {
  const zh = useZh()
  const t = zh ? zhFormText(zh) : EN_TEXT
  const def = zh ? zhDef(enDef, zh) : enDef
  const [v, setV] = useState<Record<string, string>>({})
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [hp, setHp] = useState('') // スパム対策のハニーポット（人には見えない）
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [fail, setFail] = useState('')
  const busy = useRef(false)
  const started = useRef(false)
  const counted = useRef(false) // 入力漏れのエラーは、1回の表示につき1件だけ数える（押し直しで増やさない）
  const root = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const key = (n: string) => `${def.id}-${n}`

  // 画面に実際に入っている値を読む。読み込みが終わる前の入力や自動入力は onChange が届かず、state だけでは空に見える
  const read = () => {
    const el = root.current
    if (!el) return {}
    return Object.fromEntries(
      def.fields.map((f) => [f.name, (el.elements.namedItem(f.name) as HTMLInputElement | null)?.value ?? '']).filter(([, value]) => value),
    ) as Record<string, string>
  }
  useEffect(() => {
    const typed = read()
    if (Object.keys(typed).length) setV((p) => ({ ...typed, ...p }))
    // 最初の表示のときだけ
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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

  // error_type：validation＝入力漏れ、rejected＝サーバーが受け付けなかった、server＝送信の失敗、network＝通信。field は止まった欄の名前だけ（入力内容は送らない）
  const error = (type: 'validation' | 'rejected' | 'server' | 'network', msg: string, field = '') => {
    busy.current = false
    setStatus('error')
    setFail(msg)
    if (type === 'validation') {
      if (counted.current) return
      counted.current = true
    }
    trackLpEvent('contact_form_error', { form_name: def.id, error_type: type, ...(field && { error_field: field }) })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy.current) return
    const now = { ...v, ...read() }
    setV(now)
    const bad = Object.fromEntries(def.fields.map((f) => [f.name, check(f, now[f.name] ?? '', t)]).filter(([, m]) => m))
    setErrs(bad)
    const first = def.fields.find((f) => bad[f.name])
    if (first) {
      document.getElementById(key(first.name))?.focus()
      return error('validation', '', first.name)
    }
    busy.current = true
    setStatus('loading')
    setFail('')
    let cta = ''
    try {
      cta = sessionStorage.getItem(LAST_CTA_KEY) ?? ''
    } catch {}
    const site = (now.website ?? '').trim()
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...now, ...extra, cta, website: isUrl(normalizeUrl(site)) ? normalizeUrl(site) : site, hp_field: hp, form_name: def.id, ...contactContext() }),
      })
      if (!res.ok) return error(res.status === 400 ? 'rejected' : 'server', t.failed)
      setStatus('success')
      trackLpEvent(def.done, { form_name: def.id })
      trackGenerateLead({ form_name: def.id, lead_source_page: window.location.pathname, lead_category: def.id === 'agency_partner' ? 'agency' : 'brand', lead_language: t.lang })
    } catch {
      error('network', t.network)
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
        if (msg) setErrs((p) => ({ ...p, [f.name]: check(f, value, t) }))
      },
    }
    return (
      <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
        <label htmlFor={props.id} className="mb-2 block text-[15px] font-medium text-ink">
          {f.label} {!f.required && <span className="font-normal text-mute">{t.optional}</span>}
        </label>
        {f.type === 'textarea' ? (
          <textarea {...props} rows={5} placeholder={f.placeholder} className={`${box} resize-y`} />
        ) : f.type === 'select' ? (
          <select {...props} className={`${box} tokyo-select appearance-none pr-12`}>
            <option value="">{t.chooseOne}</option>
            {f.options!.map((o, i) => (
              <option key={o} value={o}>{f.optionLabels?.[i] ?? o}</option>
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
      id={`form-${def.id}`}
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
      {def.fields.map(row)}
      {/* ハニーポット：画面にも読み上げにも出さない */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={key('hp')}>{t.hp}</label>
        <input id={key('hp')} name="hp_field" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>
      {status === 'error' && fail && (
        <p role="alert" className="border-l-2 border-[#B42318] bg-[#FDF1F0] px-4 py-3 text-[15px] text-[#7A1A12] sm:col-span-2">
          {fail}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === 'loading'} aria-busy={status === 'loading'} className="inline-flex min-h-[56px] w-full items-center justify-center bg-accent px-8 text-[17px] font-semibold tracking-[-0.02em] text-white transition-colors hover:bg-accent-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto">
          {status === 'loading' ? t.sending : def.submit}
        </button>
        <p className="mt-4 text-[14px] leading-[1.6] text-mute">
          {def.id === 'overview_pdf' ? t.pdfNote : def.id === 'agency_partner' ? t.replyNote : ''}{t.privacy[0]}
          <Link href={zh ? zhHref(`${LP_PATH}/privacy`, zh) : `${LP_PATH}/privacy`} className="underline underline-offset-2 hover:text-ink">
            {t.privacy[1]}
          </Link>
          {t.privacy[2]}
        </p>
      </div>
    </form>
  )
}
