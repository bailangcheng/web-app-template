"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type BackToTopProps = {
  /** 既定 1画面分（window.innerHeight）。 */
  showAfter?: number;
};

/**
 * 右下固定の「ページの先頭へ戻る」ボタン。scrollY が閾値超で表示。
 * responsive: 単一DOM。fixed 配置、SP/PC 共通。small / low-contrast（控えめ）。
 */
export function BackToTop({ showAfter }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const threshold = () => showAfter ?? window.innerHeight;
    const onScroll = () => setVisible(window.scrollY > threshold());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showAfter]);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="ページの先頭へ戻る"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 z-40 inline-flex size-11 items-center justify-center rounded-pill border border-line-subtle bg-background/90 text-ink-muted shadow-soft backdrop-blur transition-colors hover:text-brand"
    >
      <Icon name="arrow-up" size={20} />
    </button>
  );
}
