// 決まった形の短い文（日付・読了時間・写真の出典など）は1つずつ訳を書かず、ここの規則で訳す
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTH = MONTHS.join('|')

const PHOTO: [RegExp, string][] = [
  [/Three Kleiner Feigling mini bottles \(manufacturer product photo\)/, '三瓶 Kleiner Feigling 迷你瓶（製造商商品照）'],
  [/30-bottle retail display box \(manufacturer product photo\)/, '30 瓶裝零售陳列盒（製造商商品照）'],
  [/Hero image \(the three-bottle photo scaled onto a white 16:9 canvas\)/, '主視覺（將三瓶照片縮放至 16:9 白底）'],
  [/green cocktail being poured into a glass/, '將綠色調酒倒入杯中'],
  [/Bar backbar shelf/, '酒吧後方酒櫃'],
  [/Retail spirits shelf/, '零售店的烈酒貨架'],
  [/smartphone charging from a power bank/, '用行動電源為手機充電'],
  [/Customer support desk/, '客服座位'],
  [/Anker Store Sakae Chika, Nagoya/, '名古屋 Anker Store 榮地下街店'],
  [/bean bag lounge/, '懶骨頭沙發休息區'],
  [/Furniture store in Jiyugaoka, Tokyo/, '東京自由之丘的家具店'],
  [/Glamping dome in Esashi, Hokkaido/, '北海道的豪華露營圓頂帳篷'],
  [/this adapted image is shared under the same license/, '改作後的圖片以相同授權釋出'],
  [/Cropped and resized; the adapted image is available under the same license\./, '已裁切並調整大小；改作後的圖片以相同授權提供。'],
  [/TV screen blurred/, '電視畫面已模糊處理'],
  [/cropped and resized/, '已裁切並調整大小'],
  [/color-adjusted/, '已調整色彩'],
  [/cropped/, '已裁切'],
  [/resized/, '已調整大小'],
  [/Pexels License/, 'Pexels 授權'],
  [/\(license: /, '（授權：'],
  [/^Photo credits — /, '圖片來源：'],
  [/^Body photo (\d): /, '內文照片 $1：'],
  [/^(Hero photo|Hero image): /, '主視覺：'],
  [/^(Thumbnail photo|Thumbnail): /, '縮圖：'],
  [/Hero image: /, '主視覺：'],
  [/Thumbnail: /, '縮圖：'],
  [/Photo: /, '照片：'],
]

export function pattern(s: string): string | undefined {
  const day = s.match(new RegExp(`^(${MONTH}) (\\d{1,2}), (\\d{4})$`))
  if (day) return `${day[3]} 年 ${MONTHS.indexOf(day[1]) + 1} 月 ${day[2]} 日`
  const meta = s.match(/^Published (\{1\}.*?)(?:Updated (.*?))?(\d+) min read(\{\d\})By (\{\d\}), CEO, Faise Inc\.$/)
  if (meta) return `發布於 ${meta[1]}${meta[2] ? `更新於 ${meta[2]}` : ''}閱讀時間 ${meta[3]} 分鐘${meta[4]}作者：${meta[5]}，Faise Inc. 執行長`
  const sources = s.match(/^Show (\d+) sources$/)
  if (sources) return `顯示 ${sources[1]} 個資料來源`
  const guides = s.match(/^(\d+) guides$/)
  if (guides) return `${guides[1]} 篇文章`
  if (s === 'One more point') return '再看 1 個重點'
  const more = s.match(/^(\d+) more points$/)
  if (more) return `再看 ${more[1]} 個重點`
  if (s === 'Show less') return '收合'
  // 出典の「発行元 (日付): 記事名」。{1} は記事名へのリンク
  const cite = s.match(/^([^{}]+) \((updated )?([A-Z][a-z]{2})[a-z]* (\d{1,2}), (\d{4})\): (?:\{1\}(?: \((PR TIMES), Japanese\))?)?$/)
  const month = cite ? MONTHS.findIndex((m) => m.startsWith(cite[3])) + 1 : 0
  if (cite && month) {
    const at = `${cite[2] ? '更新於 ' : ''}${cite[5]} 年 ${month} 月 ${cite[4]} 日`
    return `${cite[1].replace('press release', '新聞稿')}（${at}）：${s.includes('{1}') ? '{1}' : ''}${cite[6] ? '（PR TIMES，日文）' : ''}`
  }
  if (/^(Photo|Photo credits|Body photo|Hero photo|Thumbnail photo)\b.*(:|—) /.test(s)) {
    return PHOTO.reduce((t, [a, b]) => t.replace(a, b), s)
  }
  return undefined
}

// 訳さなくてよい文字列（商品名・人名・ライセンス名・見出しのid・スラッグなど）
export const asIs = (s: string) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) || /^CC(0| BY)/.test(s) || / \/ (Pexels|Wikimedia Commons)$|^(Pexels|Wikimedia Commons|Pakutaso|Amazon|Yogibo|Anker|Kleiner Feigling|EFDELTA|DELTA Pro|X-Boost|Reedle Shot|IKEA Japan|Blue Bottle Coffee|The Lounge -Kyoto-|20 ml)$|^\(min-width/.test(s)
