import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { BusinessItem } from "@/content/types";

type ServiceOverviewProps = {
  items: BusinessItem[];
};

/**
 * ホームの事業内容。事業カードをグリッド表示し、各詳細ページへ誘導。
 * responsive: 単一DOM。1→sm 2→lg 3カラム。カードは border + subtle hover。
 */
export function ServiceOverview({ items }: ServiceOverviewProps) {
  return (
    <section className="bg-surface">
      <Container className="py-[var(--space-section-y)]">
        <SectionHeading eyebrow="BUSINESS" title="事業内容" />
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/business/${item.slug}`}
                className="flex h-full flex-col rounded-card border border-line-subtle bg-background p-6 transition-colors hover:border-line"
              >
                <p className="font-display text-sm font-bold uppercase tracking-wide text-brand">{item.eyebrow}</p>
                <h3 className="mt-2 text-h3 font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-ink-soft">{item.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1 font-bold text-brand-dark">
                  詳しく見る
                  <Icon name="arrow-right" size={18} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
