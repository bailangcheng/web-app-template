import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <>
      <div className="border-b border-line-subtle bg-surface">
        <Container className="py-8 md:py-12">
          <div className="h-4 w-48 animate-pulse rounded bg-surface-warm" />
          <div className="mt-4 h-9 w-3/4 animate-pulse rounded bg-surface-warm" />
        </Container>
      </div>
      <Container as="section" size="narrow" className="py-[var(--space-section-y)]">
        <div className="h-4 w-40 animate-pulse rounded bg-surface-warm" />
        <div className="mt-8 space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-surface-warm" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-surface-warm" />
          <div className="h-4 w-10/12 animate-pulse rounded bg-surface-warm" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-surface-warm" />
        </div>
      </Container>
    </>
  );
}
