import LeadForm, { InquirySteps, articleForm } from '@/components/tokyo/LeadForm'

// 英語ガイドの末尾に置くご相談フォーム。記事を離れずに送れる。どの記事から来たかを一緒に送る
export default function ArticleScanForm({ slug }: { slug: string }) {
  return (
    <section id="article-scan" aria-labelledby="article-scan-title" className="mt-14 scroll-mt-24 bg-paper px-5 py-9 md:px-10 md:py-12">
      <h2 id="article-scan-title" className="text-[clamp(26px,3vw,36px)] font-head leading-[1.12]">
        Talk to us about Japan
      </h2>
      <p className="mb-6 mt-4 text-[17px] leading-[1.6] text-mute">Tell us about your brand and what you’d like to do in Japan.</p>
      <InquirySteps className="mb-8" />
      <p className="mb-8 text-[16px] leading-[1.6] text-mute">After you submit, our Tokyo team will reply by email.</p>
      <LeadForm def={articleForm} extra={{ article_slug: slug }} labelledBy="article-scan-title" />
    </section>
  )
}
