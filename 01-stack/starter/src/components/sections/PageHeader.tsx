import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import type { BreadcrumbItem } from "@/content/types";

type PageHeaderProps = {
  /** ページ H1（唯一の h1）。 */
  title: string;
  /** 英字ラベル（font-display）。 */
  eyebrow?: string;
  lead?: string;
  breadcrumbs: BreadcrumbItem[];
};

/**
 * 全下層ページ共通のヘッダー帯。パンくず（H1 の直上）＋ <h1> ＋英字 eyebrow ＋任意リード。
 * BreadcrumbList JSON-LD は Breadcrumbs 側で出力。
 * responsive: 単一DOM。text-h1 clamp で PC/SP 追従。
 */
export function PageHeader({ title, eyebrow, lead, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="border-b border-line-subtle bg-surface">
      <Container className="py-8 md:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-4">
          {eyebrow ? (
            <p className="font-display text-sm font-bold uppercase tracking-wide text-brand">{eyebrow}</p>
          ) : null}
          <h1 className="mt-1 text-h1 font-black text-ink">{title}</h1>
          {lead ? <p className="mt-4 max-w-[42rem] text-lead text-ink-soft">{lead}</p> : null}
        </div>
      </Container>
    </div>
  );
}
