import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Strength } from "@/content/business";

type StrengthsProps = {
  items: Strength[];
  heading?: string;
};

/**
 * ホームの「強み」。番号(font-display / 大 / text-brand)+タイトル+本文の3カラム。
 * responsive: 単一DOM。1→md 3カラム。
 */
export function Strengths({ items, heading = "私たちの強み" }: StrengthsProps) {
  return (
    <section className="bg-background">
      <Container className="py-[var(--space-section-y)]">
        <SectionHeading eyebrow="STRENGTHS" title={heading} />
        <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {items.map((item) => (
            <li key={item.no} className="flex flex-col">
              <span className="font-display text-h1 font-bold text-brand">{item.no}</span>
              <h3 className="mt-3 text-h3 font-bold text-ink">{item.title}</h3>
              <p className="mt-3 text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
