import type { Metadata } from "next";
import Link from "next/link";
import { CompanyProfile } from "@/components/sections/CompanyProfile";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { companyProfile } from "@/content/company";

export const metadata: Metadata = {
  title: "会社概要",
  description: "株式会社サンプルの会社概要（商号・所在地・代表者・設立・資本金・事業内容など）をご案内します。",
  alternates: { canonical: "/company" },
};

const subPages = [
  { href: "/company/message", title: "代表挨拶", desc: "代表者からのごあいさつ" },
  { href: "/company/philosophy", title: "経営理念", desc: "私たちが大切にする価値観" },
  { href: "/company/history", title: "沿革", desc: "創業からのあゆみ" },
];

export default function CompanyPage() {
  return (
    <>
      <PageHeader
        title="会社概要"
        eyebrow="COMPANY"
        breadcrumbs={[{ name: "ホーム", href: "/" }, { name: "会社概要" }]}
      />
      <CompanyProfile rows={companyProfile} />

      {/* 下位ページ導線（インラインのページ内容なので Container で包む） */}
      <Container as="section" className="pb-[var(--space-section-y)]">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {subPages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex items-center justify-between rounded-card border border-line-subtle p-6 transition-colors hover:bg-surface"
            >
              <span>
                <span className="block font-bold text-ink">{p.title}</span>
                <span className="mt-1 block text-sm text-ink-muted">{p.desc}</span>
              </span>
              <Icon name="arrow-right" size={20} className="text-brand" />
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
