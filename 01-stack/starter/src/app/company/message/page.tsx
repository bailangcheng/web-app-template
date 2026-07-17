import type { Metadata } from "next";
import { CeoMessage } from "@/components/sections/CeoMessage";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { ceoMessage } from "@/content/company";

export const metadata: Metadata = {
  title: "代表挨拶",
  description: "株式会社サンプル 代表取締役社長からのごあいさつです。",
  alternates: { canonical: "/company/message" },
};

export default function MessagePage() {
  return (
    <>
      <PageHeader
        title="代表挨拶"
        eyebrow="MESSAGE"
        breadcrumbs={[
          { name: "ホーム", href: "/" },
          { name: "会社概要", href: "/company" },
          { name: "代表挨拶" },
        ]}
      />
      <Container as="section" className="py-[var(--space-section-y)]">
        <CeoMessage
          portraitSrc={ceoMessage.portraitSrc}
          portraitAlt={ceoMessage.portraitAlt}
          bodyHtml={ceoMessage.bodyHtml}
          title={ceoMessage.title}
          name={ceoMessage.name}
        />
      </Container>
    </>
  );
}
