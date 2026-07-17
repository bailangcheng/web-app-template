import type { ReactNode } from "react";

type DefinitionRow = {
  label: string;
  value: ReactNode;
  /** 英字値に lang="en" を付与（英語表記行など）。 */
  valueLang?: "en";
};

type DefinitionListProps = {
  rows: DefinitionRow[];
  /** dt 左カラム幅（既定 narrow≈12rem）。 */
  labelWidth?: "narrow" | "wide";
  className?: string;
};

/**
 * 会社概要・募集要項の <dl>。各行 <div><dt>label</dt><dd>value</dd></div> を
 * CSS-grid で SP=縦積み / md=2カラム。二重<td>の表や div ペアは不可（a11y）。
 * responsive: 単一DOM。grid-cols-1 → md:grid-cols-[label_1fr] の1宣言で切替。
 */
export function DefinitionList({ rows, labelWidth = "narrow", className = "" }: DefinitionListProps) {
  const col = labelWidth === "wide" ? "md:grid-cols-[16rem_1fr]" : "md:grid-cols-[12rem_1fr]";
  return (
    <dl className={`flex flex-col ${className}`}>
      {rows.map((row, i) => (
        <div
          key={i}
          className={`grid grid-cols-1 gap-1 border-t border-line-subtle py-4 ${col} md:gap-6 md:py-5 ${
            i === rows.length - 1 ? "border-b" : ""
          }`}
        >
          <dt className="font-bold text-ink">{row.label}</dt>
          <dd className="whitespace-pre-wrap text-ink-soft" lang={row.valueLang}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export type { DefinitionRow };
