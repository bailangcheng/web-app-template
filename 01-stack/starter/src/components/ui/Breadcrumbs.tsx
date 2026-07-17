import Link from "next/link";
import { siteConfig } from "@/content/site";
import type { BreadcrumbItem } from "@/content/types";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";

type BreadcrumbsProps = {
  /** 先頭に {name:'ホーム',href:'/'} を含める。最終要素は href 省略（現在地）。 */
  items: BreadcrumbItem[];
};

/**
 * パンくず。<nav aria-label="パンくずリスト"> の <ol> と、
 * 対応する BreadcrumbList JSON-LD（絶対URL）を同時出力。ホーム=position1。
 * responsive: 単一DOM。長い時は overflow-x-auto で横スクロール、折返しなし。
 */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const base = siteConfig.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: `${base}${item.href === "/" ? "" : item.href}` } : {}),
    })),
  };

  return (
    <nav aria-label="パンくずリスト" className="overflow-x-auto">
      <ol className="flex items-center gap-1.5 whitespace-nowrap text-sm text-ink-muted">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {i > 0 ? <Icon name="chevron-right" size={14} className="text-line-subtle" /> : null}
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-brand-dark hover:underline">
                  {item.name}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-ink" : ""}>
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={jsonLd} />
    </nav>
  );
}
