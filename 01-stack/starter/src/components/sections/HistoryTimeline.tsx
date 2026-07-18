import { Container } from "@/components/ui/Container";
import type { HistoryEntry } from "@/content/types";

type HistoryTimelineProps = {
  /** 呼び出し側で year 昇順にソート済みの前提。 */
  entries: HistoryEntry[];
};

/**
 * 沿革タイムライン。年月（font-display / 固定幅カラム）と出来事の2カラムを、
 * 年月が短いため SP でも 2 カラムを維持する（grid-cols-[auto_1fr]）。
 * 各行は border-line-subtle の区切り線で仕切る。responsive: 単一DOM。
 */
export function HistoryTimeline({ entries }: HistoryTimelineProps) {
  return (
    <Container as="section" size="narrow" className="py-[var(--space-section-y)]">
      <ol className="flex flex-col">
        {entries.map((entry, i) => (
          <li
            key={`${entry.year}-${i}`}
            className={`grid grid-cols-[auto_1fr] gap-4 border-t border-line-subtle py-4 md:gap-8 md:py-5 ${
              i === entries.length - 1 ? "border-b" : ""
            }`}
          >
            {/* 表示は entry.date（例 2005年4月）、機械可読値は年（entry.year）をペアにする。 */}
            <time dateTime={String(entry.year)} className="whitespace-nowrap font-display font-bold text-ink">
              {entry.date}
            </time>
            <span className="text-ink-soft">{entry.event}</span>
          </li>
        ))}
      </ol>
    </Container>
  );
}
