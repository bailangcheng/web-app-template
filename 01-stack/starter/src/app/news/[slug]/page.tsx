import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArticle } from "@/components/sections/NewsArticle";
import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getNewsPost, newsPosts } from "@/content/news";

export const dynamicParams = false;

export function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt ?? post.title,
    alternates: { canonical: `/news/${slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt ?? post.title },
  };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader
        title={post.title}
        eyebrow="NEWS"
        breadcrumbs={[
          { name: "ホーム", href: "/" },
          { name: "お知らせ", href: "/news" },
          { name: post.title },
        ]}
      />
      <Container as="section" size="narrow" className="py-[var(--space-section-y)]">
        <NewsArticle post={post} />
        <div className="mt-12 flex justify-center border-t border-line-subtle pt-8">
          <Button href="/news" variant="outline">
            お知らせ一覧へ戻る
          </Button>
        </div>
      </Container>
    </>
  );
}
