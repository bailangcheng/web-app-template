import type { MetadataRoute } from "next";
import { siteConfig, staticPages } from "@/content/site";
import { getArticles } from "@/lib/cms/articles";

/**
 * 静的ルート（site.ts）＋ CMS 記事から sitemap を生成する。
 * 本番 URL は NEXT_PUBLIC_SITE_URL（siteConfig.url）が参照される。
 *
 * ⚠️ siteConfig.url が空文字だと <loc> が空の sitemap を出す。site.ts の `||` を参照。
 *    → 04-reflection/INCIDENTS.md R-03
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, ""); // 末尾スラッシュ正規化

  const core = ["/", "/contact"];
  const staticHrefs = staticPages.map((page) => page.href);

  // ⚠️ dedup 必須。legacyPages と本体で同じ href が二重に入りうる。
  const routes = Array.from(new Set([...core, ...staticHrefs]));

  const staticEntries: MetadataRoute.Sitemap = routes.map((path) => ({
    // path === "/" のとき二重スラッシュにしない
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
  }));

  const articles = await getArticles();

  /**
   * ⚠️ 1 つの CMS コレクションが 2 つのルートで配信される場合
   *   （例: お知らせが /news/[slug] と /articles/[slug] の両方で見える）、
   *   **正規 URL を 1 つ決めて、もう片方を sitemap から除外すること。**
   *   両方載せると重複コンテンツになる。
   */
  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${base}/articles/${article.slug}`,
    // `||` で空文字を undefined に落とす（`??` だと "" が通ってしまう）
    lastModified: article.publishedAt || undefined,
    changeFrequency: "weekly",
  }));

  return [...staticEntries, ...articleEntries];
}
