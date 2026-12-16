'use client'

import { useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { trackLpEvent } from '@/lib/analytics'
import { sampleReport } from '@/lib/lp-assessment'

// 無料診断レポートのサンプル（架空の商品）。クリックで拡大（<dialog>）。必ず「Illustrative Sample」を表示する。

function Report({ large = false }: { large?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-[#d9d4cc] bg-[#FFFDF8] text-left text-sumi ${large ? 'p-6 md:p-8' : 'p-4 pb-12 md:p-5 md:pb-12'}`}>
      <div className="flex items-start justify-between gap-3 border-b border-[#e6e1da] pb-3">
        <div>
          <p className="font-inter text-[10px] font-bold uppercase tracking-[0.22em] text-beni">Japan Market Assessment</p>
          <p className={`mt-1 font-mincho font-bold leading-tight ${large ? 'text-[24px]' : 'text-[17px]'}`}>{sampleReport.product}</p>
        </div>
        <span className="shrink-0 rounded-full border border-beni bg-white px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-beni">{sampleReport.badge}</span>
      </div>
      <dl className={`divide-y divide-[#eee7dc] ${large ? 'text-[16px]' : 'text-[13px]'}`}>
        {sampleReport.rows.map((r) => (
          <div key={r.k} className={`grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 ${large ? 'py-3.5' : 'py-2'}`}>
            <dt className="text-[#666]">{r.k}</dt>
            <dd className={r.strong ? 'font-bold text-[#1F7A4D]' : 'font-semibold'}>{r.v}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-2 border-t border-[#e6e1da] pt-2 italic text-[#777] ${large ? 'text-[13px]' : 'text-[10.5px]'}`}>{sampleReport.disclaimer}</p>
    </div>
  )
}

export default function SampleReport({ placement, className = '' }: { placement: string; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true)
          trackLpEvent('assessment_sample_view', { placement })
        }}
        aria-haspopup="dialog"
        className={`group relative block w-full rounded-xl text-left shadow-[0_24px_50px_-28px_rgba(0,0,0,0.65)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-beni motion-reduce:transition-none ${className}`}
      >
        <Report />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-sumi px-3 py-1.5 text-[11.5px] font-semibold text-white">
          <Maximize2 size={12} aria-hidden="true" /> View sample
        </span>
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current) setOpen(false)
        }}
        aria-label="Illustrative sample of a Japan market assessment"
        className="w-[min(640px,calc(100vw-32px))] rounded-2xl bg-transparent p-0 backdrop:bg-black/60"
      >
        <div className="mb-3 flex justify-end">
          <button type="button" onClick={() => setOpen(false)} aria-label="Close sample" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sumi">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <Report large />
      </dialog>
    </>
  )
}
