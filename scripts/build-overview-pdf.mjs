// 配布する PDF（public/downloads/faise-japan-overview.pdf）はオーナー提供の会社概要デッキ。
// 以前は /en/faise-japan/overview を印刷して作っていたが、その手順で上書きすると提供ファイルが壊れる。
// 新しいデッキが届いたら、そのファイルをそのまま public/downloads/faise-japan-overview.pdf に置く。
// 以前のファイル名（faise-tokyo- / launch-ninja-overview.pdf）は next.config.js で転送している。
console.error('Do not regenerate public/downloads/faise-japan-overview.pdf from the HTML overview page. Replace the owner-provided PDF file directly.')
process.exit(1)
