import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { PhilosophyBlock } from "@/components/sections/PhilosophyBlock";
import { philosophy } from "@/content/company";

export const metadata: Metadata = {
  title: "経営理念",
  description: "株式会社サンプルの経営理念（ミッション・ビジョン・バリュー）をご紹介します。",
  alternates: { canonical: "/company/philosophy" },
};

export default function PhilosophyPage() {
  return (
    <>
      <PageHeader
        title="経営理念"
        eyebrow="PHILOSOPHY"
        breadcrumbs={[
          { name: "ホーム", href: "/" },
          { name: "会社概要", href: "/company" },
          { name: "経営理念" },
        ]}
      />
      <PhilosophyBlock mission={philosophy.mission} items={philosophy.items} />
    </>
  );
}
