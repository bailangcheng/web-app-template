import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "ページが見つかりません",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-[var(--space-section-y)] text-center">
      <p className="font-display text-6xl font-black text-brand">404</p>
      <h1 className="mt-4 text-h1 font-black text-ink">ページが見つかりません</h1>
      <p className="mt-4 text-ink-soft">
        お探しのページは移動または削除された可能性があります。
      </p>
      <div className="mt-8 flex justify-center">
        <Button href="/" withArrow>
          トップへ戻る
        </Button>
      </div>
    </Container>
  );
}
