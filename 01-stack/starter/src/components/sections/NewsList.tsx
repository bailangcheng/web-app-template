import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import { TimeText } from "@/components/ui/TimeText";
import type { NewsCategory, NewsPost } from "@/content/types";

type NewsListProps = {
  posts: NewsPost[];
  variant?: "full" | "compact";
  activeCategory?: NewsCategory | "all";
  categories?: NewsCategory[];
};

/**
 * お知らせ一覧。1行 = 日付(dot) + カテゴリタグ + タイトルリンク。
 * variant="full" かつ categories 指定時のみ、URL 駆動のフィルタバーを上に描く
 * （サーバー描画・クリック状態なし。実際の絞り込みは呼び出し側が担う）。
 * responsive: 単一DOM。行は flex-col → sm:flex-row。
 */
export function NewsList({
  posts,
  variant = "compact",
  activeCategory,
  categories,
}: NewsListProps) {
  const showFilter = variant === "full" && categories !== undefined && categories.length > 0;
  const isAllActive = activeCategory === undefined || activeCategory === "all";

  return (
    <div>
      {showFilter ? (
        <nav aria-label="カテゴリで絞り込み" className="mb-8 flex flex-wrap gap-2">
          <FilterLink href="/news" label="すべて" active={isAllActive} />
          {categories.map((cat) => (
            <FilterLink
              key={cat}
              href={`/news?category=${encodeURIComponent(cat)}`}
              label={cat}
              active={activeCategory === cat}
            />
          ))}
        </nav>
      ) : null}

      {posts.length === 0 ? (
        <p className="py-8 text-ink-muted">該当するお知らせはありません。</p>
      ) : (
        <ul className="border-t border-line-subtle">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="flex flex-col gap-2 border-b border-line-subtle py-5 sm:flex-row sm:items-center sm:gap-6"
            >
              <TimeText iso={post.date} format="dot" className="shrink-0 text-sm text-ink-muted" />
              <Tag category={post.category} size="sm" />
              <Link
                href={`/news/${post.slug}`}
                className="font-bold text-ink transition-colors hover:text-brand-dark"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** フィルタバーの1リンク。active は塗り、非activeは薄い面。 */
function FilterLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  const cls = active
    ? "inline-flex items-center rounded-pill bg-brand px-4 py-1.5 text-sm font-bold text-white"
    : "inline-flex items-center rounded-pill bg-surface px-4 py-1.5 text-sm font-bold text-ink-soft transition-colors hover:bg-brand-soft hover:text-brand-dark";
  return (
    // 選択状態を色だけでなく aria-current でも伝える（HeaderNav / Breadcrumbs と同じ規約）。
    <Link href={href} aria-current={active ? "page" : undefined} className={cls}>
      {label}
    </Link>
  );
}
