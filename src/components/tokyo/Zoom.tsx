'use client'

import Image from 'next/image'
import { useRef, type ReactNode } from 'react'
import { trackCtaClick } from '@/lib/analytics'
import { useZhText } from '@/lib/zh/context'

// 実績の画面写真（掲載してよいものだけ）：押すと加工していない原本を全画面で開く。日本語の画面なので、主要な数字の英訳を横に添える。
export type Evidence = { id: string; title: string; src: string; alt: string; w: number; h: number; labels: { k: string; v: string }[]; note?: string }

export default function Zoom({ item, children, label, className = '' }: { item: Evidence; children: ReactNode; label?: string; className?: string }) {
  const tx = useZhText()
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={`group block w-full text-left ${className}`}
        onClick={() => {
          trackCtaClick({ cta_id: `evidence_${item.id}`, cta_text: item.title, page_path: window.location.pathname, placement: 'evidence' })
          dialog.current?.showModal()
          document.body.style.overflow = 'hidden'
        }}
      >
        {children}
        <span className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold underline decoration-ink/35 underline-offset-[6px] group-hover:text-accent-deep group-hover:decoration-accent">
          {label ?? tx('View the original', '查看原圖')} <span aria-hidden="true">+</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={item.title}
        onClose={() => {
          document.body.style.overflow = ''
        }}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-paper p-0 text-ink backdrop:bg-ink"
      >
        <div className="mx-auto flex min-h-full max-w-[1480px] flex-col px-5 pb-8 md:px-10">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-paper py-4">
            <p className="text-[17px] font-semibold tracking-[-0.015em]">{item.title}</p>
            <button type="button" onClick={() => dialog.current?.close()} className="inline-flex h-12 shrink-0 items-center border border-ink px-5 text-[16px] font-semibold hover:bg-ink hover:text-white">{tx('Close', '關閉')}</button>
          </div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
            {/* スマホでは縮めず、横にスクロールして読めるようにする */}
            <div tabIndex={0} role="group" aria-label={`${item.title}${tx(', scrollable image', '，可捲動的圖片')}`} className="min-w-0 self-start overflow-x-auto border border-line bg-white">
              <Image src={item.src} alt={item.alt} width={item.w} height={item.h} unoptimized className="h-auto w-[860px] max-w-none lg:w-full" />
            </div>
            <div>
              <p className="text-[15px] font-semibold">{tx('What the screen says', '畫面內容')}</p>
              <dl className="mt-3 border-t border-ink">
                {item.labels.map((l) => (
                  <div key={l.k} className="border-b border-line py-3">
                    <dt className="text-[15px] leading-[1.4] text-mute">{l.k}</dt>
                    <dd className="mt-0.5 text-[20px] font-bold tracking-[-0.02em]">{l.v}</dd>
                  </div>
                ))}
              </dl>
              {item.note && <p className="mt-4 text-[14px] leading-[1.55] text-mute">{item.note}</p>}
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
