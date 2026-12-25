'use client'

import { useEffect, useState } from 'react'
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

  return (
    <div>
      <h3 id="contact-form-title" className="t-h3 mb-5">Tell us about your brand</h3>
      <InquirySteps className="mb-7" />
      {plan && (
        <p className="mb-7 flex items-center justify-between gap-4 border-l-4 border-accent bg-white px-4 py-2 text-[15px]">
          <span>You’re asking about: <strong className="font-semibold">{plan}</strong></span>
          <button type="button" onClick={() => setPlan('')} className="min-h-[44px] underline underline-offset-4">Remove</button>
        </p>
      )}
      <p className="mb-7 max-w-[36em] text-[16px] leading-[1.6] text-mute">After you submit, Haruto will reply by email.</p>
      <LeadForm def={contactForm} extra={{ plan }} labelledBy="contact-form-title" />
    </div>
  )
}
