import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // CV 計測用の完了ページは索引不要
      disallow: ["/api/", "/contact/thanks"],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
