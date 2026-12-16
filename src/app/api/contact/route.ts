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

function autoReply(opts: { name: string; isEnglish: boolean; isJapanLaunch: boolean }) {
  const { name, isEnglish, isJapanLaunch } = opts
  if (isEnglish && isJapanLaunch) {
    return {
      subject: 'We received your message — LAUNCH NINJA by Faise',
      text: `Hello ${name},

Thank you for contacting LAUNCH NINJA by Faise.
We will review what you sent and reply within 2 business days with a free one-page Japan Scan.

You can reply to this email if you would like to add anything.
Privacy policy: ${SITE_URL}/en/launch-ninja/privacy

LAUNCH NINJA by Faise
Faise Inc.
4-18-25 Oi, Shinagawa-ku, Tokyo
${SITE_URL}/en/launch-ninja`,
    }
  }
  if (isEnglish) {
    return {
      subject: 'We received your message — Faise Inc.',
      text: `Hello ${name},

Thank you for contacting Faise Inc.
We will review your message and reply within 2 business days.

You can reply to this email if you would like to add anything.
Privacy policy: ${SITE_URL}/en/launch-ninja/privacy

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
    subject: 'Your LAUNCH NINJA overview (PDF) — Faise Inc.',
    text: `Hello ${name},

Thank you for your interest in LAUNCH NINJA by Faise.
Here is the 3-minute overview you requested:
${SITE_URL}/downloads/launch-ninja-overview.pdf

If you'd like to talk about your product, just reply to this email. We can also send you a free one-page Japan Scan within 2 business days:
${SITE_URL}/en/launch-ninja#scan

Privacy policy: ${SITE_URL}/en/launch-ninja/privacy

LAUNCH NINJA by Faise
Faise Inc.
4-18-25 Oi, Shinagawa-ku, Tokyo
${SITE_URL}/en/launch-ninja`,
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
  const formName = oneLine(body.form_name, 40)
  const articleSlug = oneLine(body.article_slug, 80)
  const isArticleScan = formName === 'article_scan'
  const isOverviewPdf = formName === 'overview_pdf'
  const isJapanLaunch = body.inquiryType === 'japan-launch'
  const company = oneLine(body.company, 200)
  const website = oneLine(body.website, 500)

  // スパム対策：人には見えないハニーポットが埋まっていたら、送ったふりをして何もしない
  if (oneLine(body.hp_field, 200)) {
    console.log('[contact] honeypot hit')
    return NextResponse.json({ success: true })
  }
  // 英語LP の無料診断フォームは商品・会社の URL が必須
  if (formName === 'japan_assessment' && !isWebUrl(website)) {
    return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  }

  if (!name || !isEmail(email)) {
    return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  }
  if (isOverviewPdf) {
    // 資料請求は名前とメールだけ
  } else if (isArticleScan) {
    if (!isWebUrl(website)) return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  } else if (!message && !isJapanLaunch) {
    return NextResponse.json({ error: '必須項目を入力してください' }, { status: 400 })
  }

  const { from, autoReply: sendAutoReply } = resolveFrom()
  const pageUrl = fromPage.startsWith('/') ? `${SITE_URL}${fromPage.split('?')[0]}` : fromPage
  const source = sourceLines(body, fromPage, pageUrl)
  const subject = (
    isOverviewPdf
      ? `【資料請求・英語】${company || name} 様が LAUNCH NINJA の3分資料（PDF）を請求`
      : isArticleScan
      ? `【Japan Scan・記事】${name} 様より（${articleSlug || fromPage}）`
      : isJapanLaunch
        ? `【Japan Launch${isEnglish ? '・英語' : ''}】${company || name} 様より Japan Fit Check のお申し込み`
        : `【無料相談${isClinic ? '・美容クリニック' : ''}${isEnglish ? '・英語' : ''}】${company || name} 様よりお問い合わせ`
  )
    .replace(/[\r\n]+/g, ' ')
    .slice(0, 180)

  const adminText = isOverviewPdf
    ? [
        '問い合わせ種別: 資料請求（LAUNCH NINJA 3分資料・PDF）',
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
        '問い合わせ種別: Japan Scan（英語ガイド記事）',
        'フォーム: article_scan',
        `記事スラッグ: ${articleSlug || '不明'}`,
        ...source,
        '',
        `お名前: ${name}`,
        `メールアドレス: ${email}`,
        `ブランド・商品URL: ${website}`,
        '',
        'メッセージ:',
        block(message),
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
  console.log(`[contact] received lang=${isEnglish ? 'en' : 'ja'} form=${isJapanLaunch ? 'japan-launch' : formName || 'contact'} page=${fromPage.split('?')[0]}`)

  // 自動返信の失敗は、オーナーへの通知も画面上の成功も壊さない。
  if (sendAutoReply) {
    const reply = isOverviewPdf ? overviewReply(name) : autoReply({ name, isEnglish: isEnglish || isArticleScan, isJapanLaunch: isJapanLaunch || isArticleScan })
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
