type SkipLinkProps = { targetId?: string };

/**
 * <body> 直下の先頭要素。「本文へスキップ」（WCAG 2.4.1）。
 * .skip-link で通常は視覚的に隠れ、:focus で表示（globals.css）。
 */
export function SkipLink({ targetId = "main" }: SkipLinkProps) {
  return (
    <a href={`#${targetId}`} className="skip-link font-bold">
      本文へスキップ
    </a>
  );
}
