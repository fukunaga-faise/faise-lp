import { Inter_Tight, Noto_Sans_HK } from 'next/font/google'

// 見出しだけ Noto Sans HK の極太を読み込む。本文は端末の中国語書体（globals.css の .font-zh）を使い、表示を速くする
const head = Inter_Tight({ subsets: ['latin'], variable: '--font-head', display: 'swap' })
const zh = Noto_Sans_HK({ weight: '900', variable: '--font-zh', display: 'swap', preload: false })
export const fontsZhHK = `${head.variable} ${zh.variable}`
