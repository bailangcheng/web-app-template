import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { TimeText } from "@/components/ui/TimeText";
import type { NewsPost } from "@/content/types";

type HomeNewsProps = {
  posts: NewsPost[];
  limit?: number;
};

/**
 * ホームのお知らせ抜粋。最新 limit 件をコンパクトな行で並べ、一覧へ誘導。
 * NewsList は別コンポーネントの管轄のため、ここでは行を直接組む。
 * responsive: 単一DOM。行は SP 縦積み、sm で日付・タグと見出しを横並び。
 */
export function HomeNews({ posts, limit = 3 }: HomeNewsProps) {
  const latest = posts.slice(0, limit);
  return (
    <section className="bg-background">
      <Container className="py-[var(--space-section-y)]">
        <SectionHeading eyebrow="NEWS" title="お知らせ" />
        <ul className="mt-10 border-t border-line-subtle">
          {latest.map((post) => (
            <li key={post.slug} className="border-b border-line-subtle">
              <Link
                href={`/news/${post.slug}`}
                className="flex flex-col gap-2 py-5 transition-colors hover:bg-surface sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="flex shrink-0 items-center gap-4">
                  <TimeText iso={post.date} format="dot" className="font-display text-sm text-ink-muted" />
                  <Tag category={post.category} size="sm" />
                </div>
                <span className="font-bold text-ink">{post.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href="/news" variant="outline" withArrow>
            お知らせ一覧
          </Button>
        </div>
      </Container>
    </section>
  );
}
