// 既存の Faise の F マーク（public/logo-mark.png）と、FAISE TOKYO の文字の組み合わせ
export default function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/tokyo/mark.webp" alt="" width={24} height={28} className="h-6 w-auto md:h-7" />
      <span className={`whitespace-nowrap text-[15px] font-semibold leading-none tracking-[0.02em] md:text-[17px] ${light ? 'text-white' : 'text-ink'}`}>FAISE TOKYO</span>
    </span>
  )
}
