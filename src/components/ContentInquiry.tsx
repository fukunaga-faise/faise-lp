'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import ContactModal from './ContactModal'
import type { Lang } from '@/lib/locale'

const copy = {
  ja: {
    title: 'この内容について相談する',
    body: '内容を確認のうえ、2営業日以内にご連絡します。',
    button: 'お問い合わせフォーム',
  },
  en: {
    title: 'Ask us about this',
    body: 'We’ll review your message and respond within 2 business days.',
    button: 'Contact form',
  },
}

// サービス詳細・実績ページの本文中にある問い合わせボタン。ページ末尾の Contact セクションとは別に置く。
export default function ContentInquiry({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false)
  const t = copy[lang]
  return (
    <>
      <div className="mt-14 rounded-sm bg-brand-tint px-6 py-7 md:px-8">
        <p className="text-[16px] font-medium leading-[1.7] text-brand-navy">{t.title}</p>
        <p className="mt-2 text-[14.5px] leading-[1.85] text-[#555]">{t.body}</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group mt-5 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-sky via-brand to-brand-navy px-7 py-3.5 font-inter text-[12px] font-medium uppercase tracking-[0.18em] text-white"
        >
          {t.button}
          <ArrowRight size={15} strokeWidth={1.25} className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      <ContactModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}
