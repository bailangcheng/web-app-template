import Link from "next/link";
import type { NewsCategory } from "@/content/types";

type TagProps = {
  category: NewsCategory;
  size?: "sm" | "md";
  as?: "span" | "a";
  href?: string;
};

// カテゴリ→色。全て「濃い文字 or 太字の塗り」なので大きめ太字で AA を満たす。
const colorMap: Record<NewsCategory, string> = {
  お知らせ: "bg-brand-soft text-brand-dark",
  イベント: "bg-accent-soft text-accent-dark",
  製品: "bg-surface text-ink",
  プレスリリース: "bg-surface-blue text-brand-dark",
};

const sizes = {
  sm: "px-2.5 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

/**
 * お知らせカテゴリのバッジ。responsive: 単一DOM。サイズ差は padding/font-size のみ。
 */
export function Tag({ category, size = "md", as = "span", href }: TagProps) {
  const cls = `inline-flex shrink-0 items-center rounded-pill font-bold ${colorMap[category]} ${sizes[size]}`;
  if (as === "a" && href) {
    return (
      <Link href={href} className={cls}>
        {category}
      </Link>
    );
  }
  return <span className={cls}>{category}</span>;
}
