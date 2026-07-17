import type { ReactNode } from "react";
import { Prose } from "@/components/ui/Prose";
import { TimeText } from "@/components/ui/TimeText";

type LegalDocumentProps = {
  heading?: string;
  updatedAt?: string;
  bodyHtml?: string;
  children?: ReactNode;
};

/**
 * プライバシーポリシー等の法務文書。任意の見出し＋最終更新日＋本文（Prose）。
 * 本文は第一者HTML(bodyHtml) か JSX(children) のどちらか。
 */
export function LegalDocument({ heading, updatedAt, bodyHtml, children }: LegalDocumentProps) {
  return (
    <div>
      {heading ? <h2 className="text-h2 font-bold text-ink">{heading}</h2> : null}
      {updatedAt ? (
        <p className="mt-3 text-sm text-ink-muted">
          最終更新: <TimeText iso={updatedAt} format="long" />
        </p>
      ) : null}
      <div className="mt-8">
        {bodyHtml !== undefined ? <Prose html={bodyHtml} /> : <Prose>{children}</Prose>}
      </div>
    </div>
  );
}
