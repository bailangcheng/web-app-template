import { JsonLd } from "@/components/ui/JsonLd";
import { Prose } from "@/components/ui/Prose";
import { Tag } from "@/components/ui/Tag";
import { TimeText } from "@/components/ui/TimeText";
import { siteConfig } from "@/content/site";
import type { NewsPost } from "@/content/types";

type NewsArticleProps = {
  post: NewsPost;
};

/**
 * お知らせ記事本文。<h1> は PageHeader が持つのでここでは出さない。
 * メタ行（公開日 + カテゴリ）→ 任意リード → Prose 本文。
 * Article JSON-LD を併せて出力する。
 */
export function NewsArticle({ post }: NewsArticleProps) {
  const url = `${siteConfig.url.replace(/\/$/, "")}/news/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    mainEntityOfPage: url,
  };

  return (
    <article>
      <JsonLd data={articleJsonLd} />
      <div className="flex flex-wrap items-center gap-4 border-b border-line-subtle pb-6">
        <TimeText iso={post.date} format="long" className="text-sm text-ink-muted" />
        <Tag category={post.category} size="sm" />
      </div>
      {post.excerpt ? <p className="mt-6 text-lead text-ink-soft">{post.excerpt}</p> : null}
      <Prose html={post.bodyHtml} className="mt-8" />
    </article>
  );
}
