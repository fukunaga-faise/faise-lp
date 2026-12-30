'use client'

import Inquiry, { type InquiryText } from '../Inquiry'
import { zhInquiry } from '@/lib/zh-form'
import type { ZhLocale } from '@/lib/zh-paths'

// 項目の定義（LeadForm）がクライアント側にあるので、中国語の文言もここで組み立てる
export default function ZhInquiry({ l, copy }: { l: ZhLocale; copy: Omit<InquiryText, 'def' | 'form'> }) {
  return <Inquiry t={zhInquiry(l, copy)} />
}
