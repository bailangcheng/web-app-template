import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { BusinessItem } from "@/content/types";

type BusinessListProps = {
  items: BusinessItem[];
};

/**
 * 事業一覧。各事業をカードで表示（画像 + eyebrow + title + summary + 詳細リンク）。
 * カードは border-line-subtle + rounded-card + overflow-hidden。
 * responsive: 単一DOM（grid-cols-1 → md:grid-cols-2）。
 */
export function BusinessList({ items }: BusinessListProps) {
  return (
    <Container as="section" className="py-[var(--space-section-y)]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {items.map((item) => (
          <article
            key={item.slug}
            className="flex flex-col overflow-hidden rounded-card border border-line-subtle bg-background"
          >
            <div className="relative aspect-[16/9] w-full bg-surface">
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-brand">{item.eyebrow}</p>
              {/* /business では PageHeader(h1) の直下の見出しなので h2（間に h2 が無いため）。 */}
              <h2 className="mt-2 text-h3 font-bold text-ink">{item.title}</h2>
              <p className="mt-3 text-ink-soft">{item.summary}</p>
              <div className="mt-6 pt-2 md:mt-auto">
                <Button href={`/business/${item.slug}`} variant="ghost" size="sm" withArrow>
                  詳細を見る
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
