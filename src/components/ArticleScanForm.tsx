import LeadForm, { articleForm } from '@/components/tokyo/LeadForm'

// 英語ガイドの末尾に置く無料レビューの依頼フォーム。記事を離れずに送れる。どの記事から来たかを一緒に送る
export default function ArticleScanForm({ slug }: { slug: string }) {
  return (
    <section id="article-scan" aria-labelledby="article-scan-title" className="mt-14 scroll-mt-24 bg-paper px-5 py-9 md:px-10 md:py-12">
      <h2 id="article-scan-title" className="text-[clamp(26px,3vw,36px)] font-head leading-[1.12]">
        Get a free Japan growth review
      </h2>
      <p className="mt-4 text-[17px] leading-[1.6] text-mute">Send us a product page. We’ll show you how it reads to a Japanese shopper and what we would change first.</p>
      <p className="mb-8 mt-3 text-[16px] leading-[1.6] text-mute">After you submit, our team will reply by email with how your product page reads to a Japanese shopper and what we would change first.</p>
      <LeadForm def={articleForm} extra={{ article_slug: slug }} labelledBy="article-scan-title" />
    </section>
  )
}
