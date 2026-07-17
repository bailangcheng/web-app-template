"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * ルートのエラーバウンダリ。'use client' 必須。
 * reset で該当セグメントの再レンダリングを試みる。
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-[var(--space-section-y)] text-center">
      <h1 className="text-h1 font-black text-ink">エラーが発生しました</h1>
      <p className="mt-4 text-ink-soft">
        一時的な問題が発生しました。時間をおいて再度お試しください。
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={reset}>
          再試行
        </Button>
        <Button href="/" variant="outline">
          トップへ戻る
        </Button>
      </div>
    </Container>
  );
}
