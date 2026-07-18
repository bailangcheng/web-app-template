import type { Metadata } from "next";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { Hero } from "@/components/sections/Hero";
import { HomeNews } from "@/components/sections/HomeNews";
import { RecruitBanner } from "@/components/sections/RecruitBanner";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { Strengths } from "@/components/sections/Strengths";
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

  // 各セクションは自己完結（自前の <section> + Container + py + 背景）。
  // ページはそれを並べるだけ —— Container で包まない（二重パディング/帯クリップを防ぐ）。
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

      <HomeNews posts={newsPosts} />

      <ServiceOverview items={businessItems} />

      <Strengths items={strengths} heading="選ばれる理由" />

      <CompanyIntro
        heading="私たちについて"
        body="2005年の創業以来、株式会社サンプルは〇〇分野で培った技術を軸に、幅広い業界のお客様をご支援してまいりました。会社の概要や歩みをご紹介します。"
        imageSrc="/images/company.svg"
        imageAlt="オフィスのイメージ"
        cta={{ label: "会社概要を見る", href: "/company" }}
      />

      <RecruitBanner
        heading="一緒に働く仲間を募集しています"
        body="サンプルでは、ものづくりに情熱を持つ仲間を歓迎します。"
        cta={{ label: "採用情報を見る", href: "/recruit" }}
      />

      <ContactCta tel={siteConfig.tel} />
    </>
  );
}
