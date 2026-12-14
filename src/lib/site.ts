// サイトの正規URL。www.faise-inc.com が実際の公開先（faise-inc.com は www へ転送される）。
export const SITE_URL = 'https://www.faise-inc.com'
export const ORG_ID = `${SITE_URL}/#organization`
export const FOUNDER_ID = `${SITE_URL}/#founder`

// 問い合わせの送付先。フォームの通知メール・自動返信の返信先・プライバシー方針で共通。
export const CONTACT_EMAIL = 'fukunaga@faise-inc.com'

export function copyrightYear() {
  return new Date().getFullYear()
}

// 外部の公式プロフィール（構造化データの sameAs と、ページ上のリンクで共通利用）
export const PRTIMES_COMPANY_URL = 'https://prtimes.jp/main/html/searchrlp/company_id/190735'
export const FOUNDER_LINKEDIN_URL = 'https://www.linkedin.com/in/haruto-fukunaga'
export const COMPANY_LINKEDIN_URL = 'https://www.linkedin.com/company/144162900/'
