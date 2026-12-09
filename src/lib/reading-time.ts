// 読了時間の目安。日本語は約500字/分、英語は約230語/分。表示用の概算で、成果や統計ではない。

export function readingMinutes(text: string, lang: 'ja' | 'en'): number {
  if (lang === 'ja') {
    const chars = text.replace(/\s/g, '').length
    return Math.max(1, Math.round(chars / 500))
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 230))
}
