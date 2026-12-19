import { Inter_Tight, Noto_Sans_JP } from 'next/font/google'

// 英語サイト（Faise Tokyo）の書体：見出しと数字は Inter Tight の極太、本文は Inter、添える日本語は Noto Sans JP の極太
const head = Inter_Tight({ subsets: ['latin'], variable: '--font-head', display: 'swap' })
const jp = Noto_Sans_JP({ weight: '900', variable: '--font-jp', display: 'swap', preload: false })
export const fontsEn = `${head.variable} ${jp.variable}`
