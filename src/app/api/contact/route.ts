import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site'

// ドメイン認証前のフォールバック。Resend のテスト送信元はアカウント所有者にしか届かない。
const TEST_SENDER = 'onboarding@resend.dev'
const FALLBACK_FROM = `Faise LP <${TEST_SENDER}>`

const CATEGORY_LABEL: Record<string, string> = {
  beauty: '美容・スキンケア',
  lifestyle: 'ライフスタイル',
  gadgets: 'ガジェット・ハードウェア',
  other: 'その他',
}

const TIMING_LABEL: Record<string, string> = {
  asap: 'できるだけ早く',
  '3-6m': '3〜6か月以内',
  '6-12m': '6〜12か月以内',
  exploring: '情報収集中',
}

function text(v: unknown, max = 2000) {
  if (typeof v !== 'string') return ''
  return v.replace(/\r\n/g, '\n').trim().slice(0, max)
}

function oneLine(v: unknown, max = 200) {
  return text(v, max).replace(/[\r\n]+/g, ' ')
}

function orBlank(v: unknown, max = 2000) {
  const t = text(v, max).replace(/[\r\n]+/g, ' ')
  return t || '未記入'
}

function block(v: unknown) {
  const t = text(v, 4000)
  return t || '未記入'
}

function labeled(v: unknown, map: Record<string, string>) {
  const t = oneLine(v, 80)
  if (!t) return '未記入'
  return map[t] ?? t
}

function isEmail(v: string) {
  return v.length <= 200 && !/[\r\n]/.test(v) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function isWebUrl(v: string) {
  if (!v || v.length > 500 || /[\s\r\n]/.test(v)) return false
  try {
    const u = new URL(v)
    return (u.protocol === 'http:' || u.protocol === 'https:') && !!u.hostname.includes('.')
  } catch {
    return false
  }
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const

function sourceLines(body: Record<string, unknown>, fromPage: string, pageUrl: string) {
  const landing = oneLine(body.landing_page, 500) || '不明'
  const ref = oneLine(body.referrer, 500) || 'なし（直接・不明）'
  return [
    `問い合わせページ: ${fromPage}`,
    `ページURL: ${pageUrl}`,
    `着地ページ: ${landing}`,
    `参照元: ${ref}`,
    ...UTM_KEYS.map((k) => `${k}: ${oneLine(body[k], 200) || 'なし'}`),
  ]
}

// RESEND_FROM が未設定ならテスト送信元。自動返信は認証済みの送信元が設定されているときだけ。
function resolveFrom() {
  const configured = process.env.RESEND_FROM?.replace(/[\r\n]/g, '').trim()
  if (!configured) return { from: FALLBACK_FROM, autoReply: false }
  const autoReply = !configured.toLowerCase().includes(TEST_SENDER)
  return { from: configured, autoReply }
}

// 英語サイト（Faise Japan）の自動返信。フォームごとに「次に何が届くか」だけを変える
const TOKYO_NEXT: Record<string, { subject: string; next: string }> = {
  growth_call: { subject: 'We received your message', next: 'Thank you for contacting Faise Japan.\nWe’ve received your message and will reply by email within 2 business days. If we can help, we’ll arrange an online meeting to discuss your goals.' },
  agency_partner: { subject: 'We received your message', next: 'Thank you for your interest in working with Faise Japan as an agency partner.\nHaruto will reply within 2 business days.' },
}
TOKYO_NEXT.video_review = TOKYO_NEXT.growth_call // 以前のフォーム（開いたままのページからの送信用）
TOKYO_NEXT.article_scan = TOKYO_NEXT.growth_call
const TOKYO_SIGN = `You can reply to this email if you would like to add anything.
Privacy policy: ${SITE_URL}/en/faise-japan/privacy

Faise Japan
Faise Inc.
4-18-25 Oi, Shinagawa-ku, Tokyo
${SITE_URL}/en/faise-japan`

// 中国語ページ（/zh-tw・/zh-hk）からのご相談への自動返信。以後のやり取りは英語になることを書いておく
function zhReply(name: string, page: string) {
  const hk = page.startsWith('/zh-hk')
  return {
    subject: hk ? '我們已收到您的查詢 | Faise Japan' : '我們已收到您的諮詢 | Faise Japan',
    text: `${name} 您好：

感謝您聯絡 Faise Japan。
我們已收到您的訊息，會在 2 個工作天內以英文電郵回覆。如果我們能提供協助，會安排線上會議討論您的目標。

如需補充資料，可直接回覆此郵件。
${hk ? '私隱政策' : '隱私權政策'}（英文）：${SITE_URL}/en/faise-japan/privacy

Faise Japan
Faise Inc.
4-18-25 Oi, Shinagawa-ku, Tokyo
${SITE_URL}/${hk ? 'zh-hk' : 'zh-tw'}/faise-japan`,
  }
}

function tokyoReply(name: string, formName: string) {
  const t = TOKYO_NEXT[formName] ?? { subject: 'We received your message', next: 'Thank you for contacting Faise Japan.\nWe will reply within 2 business days.' }
  return { subject: `${t.subject} | Faise Japan`, text: `Hello ${name},\n\n${t.next}\n\n${TOKYO_SIGN}` }
}

// 通知メールの件名に使う種別名
const TOKYO_FORMS: Record<string, string> = {
  growth_call: 'ご相談',
  video_review: 'ご相談（旧フォーム）',
  agency_partner: '代理店パートナーの問い合わせ',
}

function autoReply(opts: { name: string; isEnglish: boolean; isJapanLaunch: boolean }) {
  const { name, isEnglish, isJapanLaunch } = opts
  if (isEnglish) {
    return {
      subject: 'We received your message — Faise Inc.',
      text: `Hello ${name},

Thank you for contacting Faise Inc.
We will review your message and reply within 2 business days.

You can reply to this email if you would like to add anything.
Privacy policy: ${SITE_URL}/en/faise-japan/privacy

Faise Inc.
4-18-25 Oi, Shinagawa-ku, Tokyo
${SITE_URL}`,
    }
  }
  if (isJapanLaunch) {
    return {
      subject: '【株式会社Faise】Japan Fit Check のお申し込みを受け付けました',
      text: `${name} 様

Japan Fit Check にお申し込みいただきありがとうございます。
内容を確認のうえ、2営業日以内にご連絡いたします。

このメールへご返信いただくか、${CONTACT_EMAIL} までご連絡ください。
個人情報保護方針: ${SITE_URL}/privacy

株式会社Faise
東京都品川区大井4-18-25
${SITE_URL}/japan-launch`,
    }
  }
  return {
    subject: '【株式会社Faise】お問い合わせを受け付けました',
    text: `${name} 様

お問い合わせいただきありがとうございます。
内容を確認のうえ、2営業日以内にご連絡いたします。

このメールへご返信いただくか、${CONTACT_EMAIL} までご連絡ください。
個人情報保護方針: ${SITE_URL}/privacy

株式会社Faise
東京都品川区大井4-18-25
${SITE_URL}`,
  }
}

// 資料請求の自動返信（PDF のリンク付き）
function overviewReply(name: string) {
  return {
    subject: 'Your Faise Japan overview (PDF)',
    text: `Hello ${name},

Here is the 3-minute overview of Faise Japan you requested:
${SITE_URL}/downloads/faise-japan-overview.pdf

If you would like to talk about your growth in Japan, send us a message:
${SITE_URL}/en/faise-japan#book

${TOKYO_SIGN}`,
  }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  }

  const name = oneLine(body.name, 200)
  const email = text(body.email, 200)
  const message = text(body.message, 4000)
  const fromPage = typeof body.page === 'string' && body.page.startsWith('/') ? oneLine(body.page, 300) : '不明'
  const isClinic = /^(\/en)?\/clinic/.test(fromPage)
  const isEnglish = fromPage.startsWith('/en')
  const isZh = /^\/zh-(tw|hk)(\/|$|\?)/.test(fromPage)
  const siteLang = isZh ? (fromPage.startsWith('/zh-hk') ? '中国語（香港）' : '中国語（台湾）') : '英語'
  const formName = oneLine(body.form_name, 40)
  const articleSlug = oneLine(body.article_slug, 80)
  const isArticleScan = formName === 'article_scan'
  const isOverviewPdf = formName === 'overview_pdf'
  const tokyoForm = TOKYO_FORMS[formName] ? formName : '' // 英語サイト（Faise Japan）のフォーム
  const isJapanLaunch = body.inquiryType === 'japan-launch'
  const company = oneLine(body.company, 200)
  const website = oneLine(body.website, 500)

  // スパム対策：人には見えないハニーポットが埋まっていたら、送ったふりをして何もしない
  if (oneLine(body.hp_field, 200)) {
    console.log('[contact] honeypot hit')
    return NextResponse.json({ success: true })
  }
  // 英語サイトのフォーム：代理店は URL が必須。ご相談は名前とメールだけが必須で、URL 欄は「N/A」などでも受け付ける
  if (tokyoForm === 'agency_partner' && !isWebUrl(website)) {
    return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  }
  if (!name || !isEmail(email)) {
    return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  }
  if (isOverviewPdf) {
    // 資料請求は名前とメールだけ
  } else if (tokyoForm || isArticleScan) {
    // 上で確認済み
  } else if (!message && !isJapanLaunch) {
    return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  }

  const { from, autoReply: sendAutoReply } = resolveFrom()
  const pageUrl = fromPage.startsWith('/') ? `${SITE_URL}${fromPage.split('?')[0]}` : fromPage
  const source = sourceLines(body, fromPage, pageUrl)
  const subject = (
    tokyoForm
      ? `【Faise Japan・${siteLang}】${TOKYO_FORMS[tokyoForm]}：${name} 様${isWebUrl(website) ? `（${new URL(website).hostname}）` : ''}`
      : isOverviewPdf
      ? `【資料請求・英語】${company || name} 様が Faise Japan の3分資料（PDF）を請求`
      : isArticleScan
      ? `【Faise Japan・英語】ご相談（記事）：${name} 様より（${articleSlug || fromPage}）`
      : isJapanLaunch
        ? `【Japan Launch${isEnglish ? '・英語' : ''}】${company || name} 様より Japan Fit Check のお申し込み`
        : `【無料相談${isClinic ? '・美容クリニック' : ''}${isEnglish ? '・英語' : ''}】${company || name} 様よりお問い合わせ`
  )
    .replace(/[\r\n]+/g, ' ')
    .slice(0, 180)

  // ご相談フォームの任意の選択項目
  const consultLines = [
    `日本での状況: ${oneLine(body.japan_status, 80) || '未回答'}`,
    `マーケティング予算（概算）: ${oneLine(body.japan_budget, 80) || '未回答'}`,
  ]
  const adminText = tokyoForm
    ? [
        `問い合わせ種別: ${TOKYO_FORMS[tokyoForm]}（${siteLang}サイト Faise Japan）`,
        `フォーム: ${tokyoForm}`,
        ...source,
        '',
        `お名前: ${name}`,
        `メールアドレス: ${email}`,
        `Webサイト: ${website || '未記入'}`,
        ...(tokyoForm === 'agency_partner' ? [] : consultLines),
        `興味のあるプラン: ${oneLine(body.plan, 80) || '指定なし'}`,
        `押したボタン: ${oneLine(body.cta, 120) || '不明'}`,
        '',
        tokyoForm === 'agency_partner' ? 'クライアントが日本で必要としていること:' : 'ご相談内容:',
        block(body.challenge),
      ].join('\n')
    : isOverviewPdf
    ? [
        '問い合わせ種別: 資料請求（Faise Japan 3分資料・PDF）',
        'フォーム: overview_pdf',
        '※ 相談の前段階の見込み客です。2営業日以内に、こちらから一度ご連絡ください。',
        ...source,
        '',
        `お名前: ${name}`,
        `会社名・ブランド名: ${orBlank(company)}`,
        `メールアドレス: ${email}`,
      ].join('\n')
    : isArticleScan
    ? [
        '問い合わせ種別: ご相談（英語ガイド記事）',
        'フォーム: article_scan',
        `記事スラッグ: ${articleSlug || '不明'}`,
        ...source,
        '',
        `お名前: ${name}`,
        `メールアドレス: ${email}`,
        `Webサイト: ${website || '未記入'}`,
        ...consultLines,
        '',
        'メッセージ:',
        block(body.challenge || message),
      ].join('\n')
    : isJapanLaunch
    ? [
        '問い合わせ種別: Japan Launch（海外ブランドの日本上陸支援）',
        ...(formName ? [`フォーム: ${formName}`] : []),
        ...source,
        '',
        `お名前: ${name}`,
        `会社名・ブランド名: ${orBlank(company)}`,
        `メールアドレス: ${email}`,
        `Webサイト: ${orBlank(body.website)}`,
        `商品カテゴリ: ${labeled(body.category, CATEGORY_LABEL)}`,
        `クラウドファンディング・ストアURL: ${orBlank(body.storeUrl)}`,
        `現在の販売国・地域: ${orBlank(body.markets)}`,
        `ローンチ希望時期: ${labeled(body.timing, TIMING_LABEL)}`,
        '',
        'ご相談内容:',
        block(message),
      ].join('\n')
    : [
        '問い合わせ種別: 無料相談',
        ...(formName ? [`フォーム: ${formName}`] : []),
        ...source,
        '',
        `お名前: ${name}`,
        `会社名・店舗名: ${orBlank(company)}`,
        `メールアドレス: ${email}`,
        `電話番号: ${orBlank(body.phone, 80)}`,
        '',
        'お問い合わせ内容:',
        message,
      ].join('\n')

  let resend: Resend
  try {
    resend = new Resend(process.env.RESEND_API_KEY)
    const sent = await resend.emails.send({
      from,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject,
      text: adminText,
    })
    if (sent.error) {
      console.error('[contact] notification failed:', sent.error.name)
      return NextResponse.json({ error: '送信に失敗しました' }, { status: 500 })
    }
  } catch {
    return NextResponse.json({ error: '送信に失敗しました' }, { status: 500 })
  }
  // 問い合わせ件数の集計用（個人情報は出さない）。毎日の SEO/AIO タスクが Vercel のログで数える
  console.log(`[contact] received lang=${isZh ? fromPage.slice(1, 6) : isEnglish ? 'en' : 'ja'} form=${isJapanLaunch ? 'japan-launch' : formName || 'contact'} page=${fromPage.split('?')[0]}`)

  // 自動返信の失敗は、オーナーへの通知も画面上の成功も壊さない。
  if (sendAutoReply) {
    const reply = isZh ? zhReply(name, fromPage) : isOverviewPdf ? overviewReply(name) : tokyoForm || isArticleScan || (isEnglish && isJapanLaunch) ? tokyoReply(name, formName) : autoReply({ name, isEnglish, isJapanLaunch })
    try {
      const result = await resend.emails.send({
        from,
        to: email,
        replyTo: CONTACT_EMAIL,
        subject: reply.subject,
        text: reply.text,
      })
      if (result.error) console.error('[contact] auto-reply failed:', result.error.name)
    } catch {
      console.error('[contact] auto-reply failed')
    }
  }

  return NextResponse.json({ success: true })
}
