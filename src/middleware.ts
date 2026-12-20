import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const LEGACY = ['/en/japan-launch', '/en/launch-ninja']

// 以前の英語サイトの URL（ガイド記事を含む）を、対応する /en/faise-japan へ 301 で転送する。
// next.config の permanent: true は 308 になるため、ここではステータスを 301 に固定する。
// Location は標準の URL で作る。NextURL だと、リクエストの末尾スラッシュが転送先に残り、自分自身へ戻ることがある。
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const legacy = LEGACY.find((p) => trimmed === p || trimmed.startsWith(`${p}/`))
  if (!legacy) return NextResponse.next()

  const url = new URL(request.url)
  url.pathname = `/en/faise-japan${trimmed.slice(legacy.length)}`
  return NextResponse.redirect(url.toString(), 301)
}

export const config = {
  matcher: ['/en/japan-launch', '/en/japan-launch/:path*', '/en/launch-ninja', '/en/launch-ninja/:path*'],
}
