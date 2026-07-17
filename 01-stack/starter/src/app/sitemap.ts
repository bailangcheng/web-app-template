import type { MetadataRoute } from "next";
import { businessItems } from "@/content/business";
import { newsPosts } from "@/content/news";
import { siteConfig } from "@/content/site";

/**
 * 静的ルート＋news/business の全 slug から sitemap を生成する。
 * ⚠️ siteConfig.url が空文字だと <loc> が空になる。site.ts の `||` を参照。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, ""); // 末尾スラッシュ正規化
  const abs = (path: string) => `${base}${path === "/" ? "" : path}`;

  const staticRoutes = [
    "/",
    "/company",
    "/company/message",
    "/company/philosophy",
    "/company/history",
    "/business",
    "/news",
    "/recruit",
    "/contact",
    "/privacy",
    // /contact/thanks は noindex なので sitemap に含めない
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: abs(path),
    changeFrequency: "monthly",
  }));

  const businessEntries: MetadataRoute.Sitemap = businessItems.map((item) => ({
    url: abs(`/business/${item.slug}`),
    changeFrequency: "monthly",
  }));

  const newsEntries: MetadataRoute.Sitemap = newsPosts.map((post) => ({
    url: abs(`/news/${post.slug}`),
    lastModified: post.updatedAt || post.date || undefined, // `||`（"" を弾く）
    changeFrequency: "yearly",
  }));

  return [...staticEntries, ...businessEntries, ...newsEntries];
}
