import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BusinessDetail } from "@/components/sections/BusinessDetail";
import { ContactCta } from "@/components/sections/ContactCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { businessItems, getBusiness } from "@/content/business";

// 全 slug を静的化。未知の slug は 404（dynamicParams=false）。
export const dynamicParams = false;

export function generateStaticParams() {
  return businessItems.map((item) => ({ slug: item.slug }));
}

// ⚠️ Next 16: params は Promise。await する。
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getBusiness(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/business/${slug}` },
  };
}

export default async function BusinessDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getBusiness(slug);
  if (!item) notFound();

  return (
    <>
      <PageHeader
        title={item.title}
        eyebrow={item.eyebrow}
        breadcrumbs={[
          { name: "ホーム", href: "/" },
          { name: "事業内容", href: "/business" },
          { name: item.title },
        ]}
      />
      <Container as="section" className="py-[var(--space-section-y)]">
        <BusinessDetail item={item} />
      </Container>
      <Container as="section" className="pb-[var(--space-section-y)]">
        <ContactCta />
      </Container>
    </>
  );
}
