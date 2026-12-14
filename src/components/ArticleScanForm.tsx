'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Loader2 } from 'lucide-react'
import { contactContext, trackGenerateLead } from '@/lib/analytics'
import { useFormStart, useFormVisible } from '@/lib/form-analytics'

// 英語ガイドの末尾に置く短い Japan Scan。送信先は /api/contact。記事を離れずに送れる。
const empty = { name: '', email: '', website: '', message: '' }

const inputClass =
  'w-full rounded-sm border border-[#e3e6ec] bg-white px-4 py-3.5 text-base text-[#0f0f0f] placeholder:text-[#aab] transition-colors focus:border-beni focus:outline-none'
const labelClass = 'mb-1.5 block text-[12.5px] font-medium tracking-[0.03em] text-[#555]'

export default function ArticleScanForm({ slug }: { slug: string }) {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const root = useRef<HTMLElement>(null)
  useFormVisible('article_scan', root)
  const onStart = useFormStart('article_scan', slug)
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const page = window.location.pathname
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          form_name: 'article_scan',
          article_slug: slug,
          inquiryType: 'article-scan',
          ...contactContext(),
        }),
      })
      if (!res.ok) return setStatus('error')
      setStatus('success')
      trackGenerateLead({
        form_name: 'article_scan',
        lead_source_page: page,
        lead_category: 'japan_launch',
        lead_language: 'en',
      })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="article-scan" ref={root} aria-labelledby="article-scan-title" className="mt-12 scroll-mt-28 rounded-md bg-[#F8F1EF] px-5 py-7 md:px-8">
      <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.28em] text-beni">Japan Scan</p>
      <h2 id="article-scan-title" className="mt-2 font-mincho text-[22px] font-bold leading-[1.4] text-sumi md:text-[26px]">
        Get a free Japan Scan
      </h2>
      <p className="mt-3 text-[14.5px] leading-[1.8] text-[#555]">
        Send your name, work email and a brand or product URL. Within 2 business days we’ll reply with a one-page Japan Scan. Free. NDA on request.
      </p>

      {status === 'success' ? (
        <div role="status" className="mt-6 flex flex-col items-center gap-3 rounded-sm bg-white px-6 py-10 text-center">
          <CheckCircle size={36} className="text-beni" aria-hidden="true" />
          <p className="text-lg font-bold text-[#111]">Thank you — we’ll be in touch</p>
          <p className="text-sm leading-relaxed text-[#666]">We’ll reply within 2 business days with your free Japan Scan.</p>
        </div>
      ) : (
        <form onSubmit={submit} onFocus={onStart} className="mt-6 grid gap-4">
          <div>
            <label htmlFor="scan-name" className={labelClass}>
              Name <span className="text-beni">*</span>
            </label>
            <input id="scan-name" name="name" required autoComplete="name" value={form.name} onChange={set('name')} className={inputClass} />
          </div>
          <div>
            <label htmlFor="scan-email" className={labelClass}>
              Work email <span className="text-beni">*</span>
            </label>
            <input id="scan-email" name="email" type="email" required autoComplete="email" placeholder="name@brand.com" value={form.email} onChange={set('email')} className={inputClass} />
          </div>
          <div>
            <label htmlFor="scan-website" className={labelClass}>
              Brand or product URL <span className="text-beni">*</span>
            </label>
            <input id="scan-website" name="website" type="url" required autoComplete="url" placeholder="https://" value={form.website} onChange={set('website')} className={inputClass} />
          </div>
          <div>
            <label htmlFor="scan-message" className={labelClass}>
              Message <span className="font-normal text-[#888]">(optional)</span>
            </label>
            <textarea id="scan-message" name="message" rows={4} value={form.message} onChange={set('message')} placeholder="Where it sells today, and what you want to know about Japan." className={`${inputClass} resize-none`} />
          </div>
          {status === 'error' && (
            <p role="alert" className="text-sm text-red-600">
              Something went wrong. Please try again in a moment.
            </p>
          )}
          <p className="text-[12.5px] leading-relaxed text-[#777]">
            By sending, you agree to our{' '}
            <Link href="/en/launch-ninja/privacy" className="underline underline-offset-2 hover:text-beni">
              Privacy policy
            </Link>
            .
          </p>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="group inline-flex items-center justify-center gap-3 rounded-sm bg-beni px-8 py-4 text-[14px] font-bold tracking-[0.06em] text-white transition-colors hover:bg-beni-deep disabled:opacity-60"
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={15} className="animate-spin" aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                Send message <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>
      )}
    </section>
  )
}
