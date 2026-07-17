import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { inquiryTypes, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "株式会社サンプルへのお問い合わせはこちらのフォームから承ります。",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="お問い合わせ"
        eyebrow="CONTACT"
        lead="製品・サービス・採用など、お気軽にお問い合わせください。"
        breadcrumbs={[{ name: "ホーム", href: "/" }, { name: "お問い合わせ" }]}
      />
      <Container as="section" className="py-[var(--space-section-y)]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_18rem]">
          <ContactForm
            inquiryTypes={inquiryTypes}
            turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
          />
          <aside className="h-fit rounded-card border border-line-subtle bg-surface p-6">
            <p className="font-bold text-ink">お電話でのお問い合わせ</p>
            <p className="mt-2">
              <a href={siteConfig.telHref} className="text-h3 font-bold text-brand-dark">
                {siteConfig.tel}
              </a>
            </p>
            <p className="mt-1 text-sm text-ink-muted">{siteConfig.businessHours}</p>
          </aside>
        </div>
      </Container>
    </>
  );
}
