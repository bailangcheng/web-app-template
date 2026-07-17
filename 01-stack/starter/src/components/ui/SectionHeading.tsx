type SectionHeadingProps = {
  /** 英字ラベル（Futura, font-display）。 */
  eyebrow?: string;
  /** 和文見出し。 */
  title: string;
  lead?: string;
  align?: "left" | "center";
  /** 既定 h2。ページ内の階層に合わせる。 */
  as?: "h2" | "h3";
};

/**
 * セクション見出し。eyebrow(英字/700) + title(和文/font-bold 700) + 任意リード。
 * responsive: 単一DOM。text-h2 は clamp 内蔵で PC/SP 自動追従。
 */
export function SectionHeading({ eyebrow, title, lead, align = "left", as: Heading = "h2" }: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div className={`${isCenter ? "mx-auto text-center" : ""} max-w-[42rem]`}>
      {eyebrow ? (
        <p className="font-display text-sm font-bold uppercase tracking-wide text-brand">{eyebrow}</p>
      ) : null}
      <Heading className="mt-3 text-h2 font-bold text-ink">{title}</Heading>
      {lead ? <p className="mt-4 text-lead text-ink-soft">{lead}</p> : null}
    </div>
  );
}
