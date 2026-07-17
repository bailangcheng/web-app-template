import type { Metadata } from "next";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { Hero } from "@/components/sections/Hero";
import { HomeNews } from "@/components/sections/HomeNews";
import { RecruitBanner } from "@/components/sections/RecruitBanner";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { Strengths } from "@/components/sections/Strengths";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { businessItems, strengths } from "@/content/business";
import { newsPosts } from "@/content/news";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  // トップは template に合流させず絶対指定。
  title: { absolute: siteConfig.title },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const base = siteConfig.url.replace(/\/$/, "");
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.nameEn,
    url: base,
    description: siteConfig.description,
    telephone: siteConfig.tel,
    address: { "@type": "PostalAddress", addressCountry: "JP", streetAddress: siteConfig.address },
  };
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: base,
  };

  return (
    <>
      <JsonLd data={[orgJsonLd, siteJsonLd]} />

      <Hero
        catchCopy={siteConfig.catchCopy}
        subCopy="株式会社サンプルは、確かな技術と誠実なものづくりで、お客様の課題解決に貢献します。"
        imageSrc="/images/hero.svg"
        imageAlt="株式会社サンプルのイメージビジュアル"
        primaryCta={{ label: "事業内容を見る", href: "/business" }}
        secondaryCta={{ label: "お問い合わせ", href: "/contact" }}
      />

      <Container as="section" className="py-[var(--space-section-y-compact)]">
        <HomeNews posts={newsPosts} />
      </Container>

      <div className="bg-surface">
        <Container as="section" className="py-[var(--space-section-y)]">
          <ServiceOverview items={businessItems} />
        </Container>
      </div>

      <Container as="section" className="py-[var(--space-section-y)]">
        <Strengths items={strengths} heading="選ばれる理由" />
      </Container>

      <Container as="section" className="py-[var(--space-section-y)]">
        <CompanyIntro
          heading="私たちについて"
          body="2005年の創業以来、株式会社サンプルは〇〇分野で培った技術を軸に、幅広い業界のお客様をご支援してまいりました。会社の概要や歩みをご紹介します。"
          imageSrc="/images/company.svg"
          imageAlt="オフィスのイメージ"
          cta={{ label: "会社概要を見る", href: "/company" }}
        />
      </Container>

      <RecruitBanner
        heading="一緒に働く仲間を募集しています"
        body="サンプルでは、ものづくりに情熱を持つ仲間を歓迎します。"
        cta={{ label: "採用情報を見る", href: "/recruit" }}
      />

      <Container as="section" className="py-[var(--space-section-y)]">
        <ContactCta tel={siteConfig.tel} />
      </Container>
    </>
  );
}
