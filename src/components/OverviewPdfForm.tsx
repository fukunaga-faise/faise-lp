'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Download, Loader2 } from 'lucide-react'
import { contactContext, trackGenerateLead } from '@/lib/analytics'
import { useFormStart, useFormVisible } from '@/lib/form-analytics'

// 「まだ相談するほどではない人」向けの2つ目の入口：3分でわかる資料（PDF）。
// 送信先は /api/contact（form_name: overview_pdf）。送信後すぐにダウンロードでき、同じリンクをメールでも送る。
export const OVERVIEW_PDF = '/downloads/launch-ninja-overview.pdf'
const empty = { name: '', email: '', company: '' }

const inputClass =
  'w-full rounded-sm border border-[#e3e6ec] bg-white px-4 py-3.5 text-base text-[#0f0f0f] placeholder:text-[#aab] transition-colors focus:border-beni focus:outline-none'
const labelClass = 'mb-1.5 block text-[12.5px] font-medium tracking-[0.03em] text-[#555]'

export default function OverviewPdfForm() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const root = useRef<HTMLElement>(null)
  useFormVisible('overview_pdf', root)
  const onStart = useFormStart('overview_pdf', 'overview')
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, form_name: 'overview_pdf', inquiryType: 'overview-pdf', ...contactContext() }),
      })
      if (!res.ok) return setStatus('error')
      setStatus('success')
      trackGenerateLead({ form_name: 'overview_pdf', lead_source_page: window.location.pathname, lead_category: 'japan_launch', lead_language: 'en' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="get-pdf" ref={root} aria-labelledby="get-pdf-title" className="scroll-mt-24 rounded-2xl border-2 border-sumi bg-white p-6 shadow-[5px_5px_0_#1D1B1A] md:p-8">
      <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.28em] text-beni">Free PDF</p>
      <h2 id="get-pdf-title" className="mt-2 font-mincho text-[24px] font-bold leading-[1.35] text-sumi md:text-[28px]">
        Get the 3-minute overview as a PDF
      </h2>
      <p className="mt-3 text-[15px] leading-[1.8] text-[#555]">
        Easy to share with your team. Enter your name and work email to download it now — we’ll email you the link too. No sales call unless you ask for one.
      </p>
      {status === 'success' ? (
        <div role="status" className="mt-6 flex flex-col items-center gap-4 rounded-xl bg-washi px-6 py-8 text-center">
          <p className="text-lg font-bold text-sumi">Thank you — here is your PDF</p>
          <a href={OVERVIEW_PDF} target="_blank" rel="noopener" data-cta="overview_pdf_download" className="inline-flex items-center gap-2 rounded-sm bg-beni px-7 py-3.5 text-[14px] font-bold tracking-[0.06em] text-white hover:bg-beni-deep">
            <Download size={16} aria-hidden="true" /> Download the overview (PDF)
          </a>
          <p className="text-[13.5px] text-[#666]">
            Want to talk about your product?{' '}
            <Link href="/en/launch-ninja#scan" className="font-bold text-beni underline underline-offset-4">
              Get a free Japan Scan
            </Link>
          </p>
        </div>
      ) : (
        <form onSubmit={submit} onFocus={onStart} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pdf-name" className={labelClass}>
              Name <span className="text-beni">*</span>
            </label>
            <input id="pdf-name" name="name" required autoComplete="name" value={form.name} onChange={set('name')} className={inputClass} />
          </div>
          <div>
            <label htmlFor="pdf-email" className={labelClass}>
              Work email <span className="text-beni">*</span>
            </label>
            <input id="pdf-email" name="email" type="email" required autoComplete="email" placeholder="name@brand.com" value={form.email} onChange={set('email')} className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="pdf-company" className={labelClass}>
              Company or brand <span className="font-normal text-[#888]">(optional)</span>
            </label>
            <input id="pdf-company" name="company" autoComplete="organization" value={form.company} onChange={set('company')} className={inputClass} />
          </div>
          {status === 'error' && (
            <p role="alert" className="text-sm text-red-600 sm:col-span-2">
              Something went wrong. Please try again in a moment.
            </p>
          )}
          <p className="text-[12.5px] leading-relaxed text-[#777] sm:col-span-2">
            By sending, you agree to our{' '}
            <Link href="/en/launch-ninja/privacy" className="underline underline-offset-2 hover:text-beni">
              Privacy policy
            </Link>
            .
          </p>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="group inline-flex items-center justify-center gap-3 rounded-sm bg-beni px-8 py-4 text-[14px] font-bold tracking-[0.06em] text-white transition-colors hover:bg-beni-deep disabled:opacity-60 sm:col-span-2"
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={15} className="animate-spin" aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                Get the PDF <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>
      )}
    </section>
  )
}
