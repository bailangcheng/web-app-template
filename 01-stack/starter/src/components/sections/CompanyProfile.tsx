import { Container } from "@/components/ui/Container";
import { DefinitionList } from "@/components/ui/DefinitionList";
import type { ProfileRow } from "@/content/types";

type CompanyProfileProps = {
  rows: ProfileRow[];
  /** 表の下に添える注記（任意）。 */
  note?: string;
};

/**
 * 会社概要セクション。ProfileRow[] を DefinitionList（narrow ラベル）で描画し、
 * 任意で注記を下に添える。responsive: 単一DOM（DefinitionList 側で SP=縦積み / md=2カラム）。
 */
export function CompanyProfile({ rows, note }: CompanyProfileProps) {
  return (
    <Container as="section" size="narrow" className="py-[var(--space-section-y)]">
      <DefinitionList rows={rows} labelWidth="narrow" />
      {note ? <p className="mt-4 text-sm text-ink-muted">{note}</p> : null}
    </Container>
  );
}
