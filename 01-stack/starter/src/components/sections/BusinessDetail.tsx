import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import type { BusinessItem } from "@/content/types";

type BusinessDetailProps = {
  item: BusinessItem;
};

/**
 * 事業詳細。ヒーロー画像 → コンセプト/概要本文（bodyHtml があれば Prose）→
 * 特長カード（features）を 2 カラムで表示。bodyHtml / features は欠損可。
 * responsive: 単一DOM（features: grid-cols-1 → md:grid-cols-2）。
 */
export function BusinessDetail({ item }: BusinessDetailProps) {
  return (
    <Container as="section" className="py-[var(--space-section-y)]">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-card bg-surface">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 72rem"
          className="object-cover"
        />
      </div>

      {item.bodyHtml ? (
        <div className="mt-10 md:mt-12">
          <Prose html={item.bodyHtml} />
        </div>
      ) : null}

      {item.features && item.features.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2">
          {item.features.map((feature, i) => (
            <div key={i} className="rounded-card border border-line-subtle p-6 md:p-8">
              <h3 className="text-lg font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-ink-soft">{feature.description}</p>
            </div>
          ))}
        </div>
      ) : null}
    </Container>
  );
}
