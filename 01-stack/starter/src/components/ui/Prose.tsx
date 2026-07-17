import type { ReactNode } from "react";

type ProseProps = {
  children?: ReactNode;
  /** 第一者CMS由来のHTMLのみ。children と排他。ユーザー入力は渡さない。 */
  html?: string;
  className?: string;
};

/**
 * .prose クラスを付与する本文ラッパ。可読幅を制限し和文タイポを復元。
 * 記事・法務・採用本文で共用。responsive: 単一DOM。幅制限のみ。
 *
 * ⚠️ dangerouslySetInnerHTML は「信頼できる第一者HTML」限定。ユーザー入力は渡さない。
 */
export function Prose({ children, html, className = "" }: ProseProps) {
  if (html !== undefined) {
    return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <div className={`prose ${className}`}>{children}</div>;
}
