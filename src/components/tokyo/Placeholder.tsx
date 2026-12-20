import { PREVIEW } from '@/lib/preview'

// 差し替え待ちの枠。プレビューにだけ出し、公開版では何も描かない。
export function PlaceholderTag({ children = 'Illustrative placeholder' }: { children?: string }) {
  return PREVIEW ? <span className="inline-block bg-[#FFE45C] px-2 py-1 text-[13px] font-semibold leading-tight text-ink">{children}</span> : null
}
export function MissingSlot({ id, children, dark = false, className = '' }: { id: string; children: string; dark?: boolean; className?: string }) {
  if (!PREVIEW) return null
  return (
    <p data-slot={id} className={`border border-dashed px-4 py-3 text-[14px] leading-[1.5] ${dark ? 'border-white/50 text-white/80' : 'border-ink/50 text-mute'} ${className}`}>
      <PlaceholderTag>Preview only</PlaceholderTag> <span className="ml-1">{children}</span>
    </p>
  )
}
