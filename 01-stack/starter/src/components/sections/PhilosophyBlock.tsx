import { Container } from "@/components/ui/Container";
import type { PhilosophyItem } from "@/content/types";

type PhilosophyBlockProps = {
  mission: { title: string; body: string };
  items?: PhilosophyItem[];
};

/**
 * 企業理念。ミッション（大きめの title + lead 本文）と、任意の 3 項目カード。
 * カードは label(英字/font-display/text-brand) + title(font-bold) + body。
 * responsive: 単一DOM（grid-cols-1 → md:grid-cols-3）。
 */
export function PhilosophyBlock({ mission, items }: PhilosophyBlockProps) {
  return (
    <Container as="section" className="py-[var(--space-section-y)]">
      <div className="max-w-[46rem]">
        {/* ミッションは最上位の見出し（h1=PageHeader の下の h2）。カードは h3。 */}
        <h2 className="text-h2 font-bold text-ink">{mission.title}</h2>
        <p className="mt-4 text-lead text-ink-soft">{mission.body}</p>
      </div>
      {items && items.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3">
          {items.map((item, i) => (
            <div key={i} className="rounded-card border border-line-subtle p-6 md:p-8">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-brand">{item.label}</p>
              <h3 className="mt-3 text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-3 text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      ) : null}
    </Container>
  );
}
