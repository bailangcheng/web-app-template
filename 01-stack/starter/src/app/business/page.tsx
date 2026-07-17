import type { Metadata } from "next";
import { BusinessList } from "@/components/sections/BusinessList";
import { ContactCta } from "@/components/sections/ContactCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { businessItems } from "@/content/business";

export const metadata: Metadata = {
  title: "事業内容",
  description: "株式会社サンプルの事業内容をご紹介します。",
  alternates: { canonical: "/business" },
};

export default function BusinessPage() {
  return (
    <>
      <PageHeader
        title="事業内容"
        eyebrow="BUSINESS"
        breadcrumbs={[{ name: "ホーム", href: "/" }, { name: "事業内容" }]}
      />
      <Container as="section" className="py-[var(--space-section-y)]">
        <BusinessList items={businessItems} />
      </Container>
      <Container as="section" className="pb-[var(--space-section-y)]">
        <ContactCta />
      </Container>
    </>
  );
}
