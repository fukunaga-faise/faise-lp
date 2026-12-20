// 公開版かどうか。公開版では、仮素材と held の数字を出さない（CONTENT_MODE=production で公開版をプレビューできる）。
export const IS_PUBLIC = (process.env.CONTENT_MODE ?? process.env.VERCEL_ENV) === 'production'
export const PREVIEW = !IS_PUBLIC
