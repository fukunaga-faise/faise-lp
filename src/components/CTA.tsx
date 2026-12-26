'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ContactModal from './ContactModal'
import { trackCtaClick } from '@/lib/analytics'
import { useLanguage } from '@/lib/language'
import { copyrightYear } from '@/lib/site'
import { Label, Reveal, container } from './ui'

const t = {
  h2: { ja: ['まずは、お気軽に', 'ご相談ください。'], en: ['Get in touch', 'with any questions.'] },
  lead: { ja: '各種お問い合わせはこちらから。', en: 'Get in touch for any inquiries.' },
  button: { ja: 'お問い合わせフォーム', en: 'Contact form' },
  clinicLink: { ja: 'バズクル（美容クリニックの集客支援）', en: 'Marketing support for beauty clinics' },
  address: { ja: '株式会社Faise　東京都品川区大井4-18-25', en: 'Faise Inc. — 4-18-25 Oi, Shinagawa-ku, Tokyo' },
}

export default function CTA() {
  const [modalOpen, setModalOpen] = useState(false)
  const { lang } = useLanguage()

  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-brand-sky via-brand to-brand-navy py-16 md:py-32">
        {/* Slowly drifting light + brand mark (transform only) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="faise-anim absolute -right-[10vmax] -top-[18vmax] h-[56vmax] w-[56vmax] rounded-full will-change-transform"
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,.22) 0%, rgba(255,255,255,.07) 40%, rgba(255,255,255,0) 70%)', animation: 'faiseWashA 32s ease-in-out infinite' }}
          />
          <div
            className="faise-anim absolute -bottom-[24vmax] -left-[12vmax] h-[52vmax] w-[52vmax] rounded-full will-change-transform"
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(31,172,224,.45) 0%, rgba(31,172,224,.12) 42%, rgba(31,172,224,0) 70%)', animation: 'faiseWashB 40s ease-in-out infinite' }}
          />
          <img src="/logo-mark.png" alt="" width={276} height={322} className="absolute -left-[3%] top-1/2 hidden h-[120%] w-auto -translate-y-1/2 opacity-[0.07] brightness-0 invert md:block" />
        </div>

        <div className={`${container} relative`}>
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <Label tone="light" className="justify-center">Contact</Label>
            <h2 className="mt-6 text-[clamp(26px,3vw,42px)] font-medium leading-[1.6] tracking-[0.03em] text-white">
              {t.h2[lang][0]}
              <br />
              {t.h2[lang][1]}
            </h2>
            <p className="mt-5 text-[14.5px] md:text-[14px] leading-[2] tracking-[0.05em] text-white/80">{t.lead[lang]}</p>
            <button
              onClick={() => {
                trackCtaClick({ cta_id: 'page_contact', cta_text: t.button[lang], page_path: window.location.pathname, placement: 'page_end' })
                setModalOpen(true)
              }}
              className="group relative mt-10 inline-flex items-center gap-4 overflow-hidden rounded-full bg-white pl-9 pr-8 py-4 font-inter text-[12px] font-medium tracking-[0.22em] uppercase text-brand-navy transition-all duration-500 hover:shadow-[0_14px_36px_-12px_rgba(0,0,0,0.45)]"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-brand-sky/25 opacity-0 group-hover:opacity-100 group-hover:[animation:faiseShine_.9s_ease]" />
              {t.button[lang]}
              <ArrowRight size={16} strokeWidth={1.25} className="text-brand transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      <Footer />

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export function Footer() {
  const { lang, localize } = useLanguage()
  return (
    <footer className="bg-white py-10">
      <div className={`${container} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>
        <div className="flex flex-col gap-3">
          <a href="#" className="flex items-center gap-2.5" aria-label="Faise">
            <img src="/logo-mark.png" alt="" width={276} height={322} className="h-7 w-auto" />
            <span className="font-inter text-[18px] font-semibold tracking-[0.14em] text-[#111]">Faise</span>
          </a>
          <p className="text-[11px] tracking-[0.04em] text-[#5f5f5f]">{t.address[lang]}</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          {/* 英語サイト（Japan Launch LP）では、日本進出ガイドへのリンク */}
          {lang === 'en' && (
            <Link href="/en/faise-japan/guide" className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
              Japan market entry guides
            </Link>
          )}
          {/* 英語サイトは Japan Launch LP のみなので、クリニック集客の案内は日本語サイトだけ */}
          {lang === 'ja' && (
            <Link href="/guide" className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
              マーケティングガイド（依頼先の選び方）
            </Link>
          )}
          {lang === 'ja' && (
            <Link href="/why-faise" className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
              なぜFaiseか
            </Link>
          )}
          {lang === 'ja' && (
            <Link href="/industries/beauty-cosmetics-brand" className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
              美容・コスメブランドの支援
            </Link>
          )}
          {lang === 'ja' && (
            <Link href="/clinic" className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
              {t.clinicLink[lang]}
            </Link>
          )}
          {lang === 'ja' && (
            <Link href="/group-casting" className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
              グループキャスティング割（観光・施設PR）
            </Link>
          )}
          <Link href="/company" className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
            {lang === 'ja' ? '会社概要' : 'Company'}
          </Link>
          <Link href={lang === 'ja' ? '/privacy' : '/en/faise-japan/privacy'} className="text-[12.5px] tracking-[0.04em] text-[#555] transition-colors hover:text-brand">
            {lang === 'ja' ? '個人情報保護方針' : 'Privacy policy'}
          </Link>
          <p className="text-[10.5px] tracking-[0.04em] text-[#666]">© {copyrightYear()} Faise Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
