'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { ZhLocale } from '@/lib/zh-paths'
import { toHk } from './terms'

// クライアント部品（ヘッダー・フォーム・スライドなど）が、いま中国語ページにいるかを知るため。英語ページでは null
const Zh = createContext<ZhLocale | null>(null)
export const ZhProvider = ({ l, children }: { l: ZhLocale; children: ReactNode }) => <Zh.Provider value={l}>{children}</Zh.Provider>
export const useZh = () => useContext(Zh)
// 英語と中国語の文言を並べて書くための小さな関数。香港は用語だけ置き換える
export function useZhText() {
  const l = useZh()
  return (en: string, tw: string) => (l === null ? en : l === 'hk' ? toHk(tw) : tw)
}
