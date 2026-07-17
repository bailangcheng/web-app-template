import type { Metadata } from "next";
import { NewsList } from "@/components/sections/NewsList";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { newsCategories, newsPosts } from "@/content/news";
import type { NewsCategory } from "@/content/types";

export const metadata: Metadata = {
  title: "お知らせ",
  description: "株式会社サンプルからのお知らせ・ニュース・プレスリリースの一覧です。",
  alternates: { canonical: "/news" },
};

function isCategory(v: string | undefined): v is NewsCategory {
  return !!v && (newsCategories as string[]).includes(v);
}

export default async function NewsPage({
  searchParams,
}: {
  // ⚠️ Next 16: searchParams は Promise。await する。
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active: NewsCategory | "all" = isCategory(category) ? category : "all";
  const posts = active === "all" ? newsPosts : newsPosts.filter((p) => p.category === active);

  return (
    <>
      <PageHeader
        title="お知らせ"
        eyebrow="NEWS"
        breadcrumbs={[{ name: "ホーム", href: "/" }, { name: "お知らせ" }]}
      />
      <Container as="section" className="py-[var(--space-section-y)]">
        <NewsList posts={posts} variant="full" activeCategory={active} categories={newsCategories} />
      </Container>
    </>
  );
}
