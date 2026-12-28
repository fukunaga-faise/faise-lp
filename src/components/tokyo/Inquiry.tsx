'use client'

import { useEffect, useState } from 'react'
import { scrollInquiryFormIntoView } from '@/lib/inquiry-scroll'
import LeadForm, { InquirySteps, contactForm } from './LeadForm'

// 最終セクションのご相談フォーム。#book・#scan・#video-review（旧リンク）のどれから来ても同じフォームが開く。
export default function Inquiry() {
  const [plan, setPlan] = useState('') // 「Ways to work」のどのボタンから来たか。問い合わせと一緒に送る
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-plan]')
      if (a?.dataset.plan) setPlan(a.dataset.plan)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  useEffect(() => {
    const go = () => {
      // ハッシュ移動の直後はブラウザの着地を待ってから、スマホだけフォーム位置へ合わせる
      window.setTimeout(scrollInquiryFormIntoView, 50)
    }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [])

  return (
    <div>
      <h3 id="contact-form-title" className="t-h3 mb-5 scroll-mt-20">Tell us about your brand</h3>
      <InquirySteps className="mb-7" />
      <p className="mb-6 text-[15px] leading-[1.55] text-mute">
        Name and work email are enough. If Japan status, budget, or timing is still undecided, leave those blank. A short note about your brand helps if you have one.
      </p>
      {plan && (
        <p className="mb-7 flex items-center justify-between gap-4 border-l-4 border-accent bg-white px-4 py-2 text-[15px]">
          <span>You’re asking about: <strong className="font-semibold">{plan}</strong></span>
          <button type="button" onClick={() => setPlan('')} className="min-h-[44px] underline underline-offset-4">Remove</button>
        </p>
      )}
      <LeadForm def={contactForm} extra={{ plan }} labelledBy="contact-form-title" />
    </div>
  )
}
