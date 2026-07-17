type TimeTextProps = {
  /** "2026-07-18"（保存はISO） */
  iso: string;
  /** dot=2026.07.18（一覧） / long=2026年7月18日（本文・設立行） */
  format?: "dot" | "long";
  className?: string;
};

function formatDate(iso: string, format: "dot" | "long"): string {
  // ISO を分解（タイムゾーンに依存させない）。不正値はそのまま返す。
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  const [, y, mo, d] = m;
  if (format === "long") {
    return `${Number(y)}年${Number(mo)}月${Number(d)}日`;
  }
  return `${y}.${mo}.${d}`;
}

/**
 * <time datetime={iso}> を出力し、表示は dot / long。機械可読値と表示を常にペア化。
 * 日付を生テキストで書かないためのプリミティブ。
 */
export function TimeText({ iso, format = "dot", className }: TimeTextProps) {
  return (
    <time dateTime={iso} className={className}>
      {formatDate(iso, format)}
    </time>
  );
}
