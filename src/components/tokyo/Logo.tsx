// FAISE JAPAN のロゴタイプ。英語サイトでは青い F マークを使わず、文字だけで組む
export default function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return <span className={`inline-block whitespace-nowrap text-[16px] min-[360px]:text-[18px] font-black leading-none tracking-[-0.02em] [font-stretch:125%] transition-colors md:text-[21px] ${light ? 'text-white' : 'text-ink'} ${className}`}>FAISE JAPAN</span>
}
