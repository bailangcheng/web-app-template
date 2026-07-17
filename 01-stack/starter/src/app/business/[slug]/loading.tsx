import { Container } from "@/components/ui/Container";

/** 動的セグメントの Suspense フォールバック。ナビを即時化する。 */
export default function Loading() {
  return (
    <>
      <div className="border-b border-line-subtle bg-surface">
        <Container className="py-8 md:py-12">
          <div className="h-4 w-48 animate-pulse rounded bg-surface-warm" />
          <div className="mt-4 h-9 w-64 animate-pulse rounded bg-surface-warm" />
        </Container>
      </div>
      <Container as="section" className="py-[var(--space-section-y)]">
        <div className="aspect-[16/9] w-full animate-pulse rounded-card bg-surface-warm" />
        <div className="mt-8 space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-surface-warm" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-surface-warm" />
          <div className="h-4 w-10/12 animate-pulse rounded bg-surface-warm" />
        </div>
      </Container>
    </>
  );
}
