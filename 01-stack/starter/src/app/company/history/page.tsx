import type { Metadata } from "next";
import { HistoryTimeline } from "@/components/sections/HistoryTimeline";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { history } from "@/content/company";

export const metadata: Metadata = {
  title: "沿革",
  description: "株式会社サンプルの創業から現在までのあゆみをご紹介します。",
  alternates: { canonical: "/company/history" },
};

export default function HistoryPage() {
  // 古い順（昇順）にソートしてから渡す。
  const entries = [...history].sort((a, b) => a.year - b.year);
  return (
    <>
      <PageHeader
        title="沿革"
        eyebrow="HISTORY"
        breadcrumbs={[
          { name: "ホーム", href: "/" },
          { name: "会社概要", href: "/company" },
          { name: "沿革" },
        ]}
      />
      <Container as="section" size="narrow" className="py-[var(--space-section-y)]">
        <HistoryTimeline entries={entries} />
      </Container>
    </>
  );
}
