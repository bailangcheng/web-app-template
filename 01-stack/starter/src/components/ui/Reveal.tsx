"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: "div" | "section" | "li";
  /** 0..300 の控えめ範囲のみ。 */
  delayMs?: number;
  className?: string;
};

/**
 * スクロールインで .reveal→.is-visible を付ける唯一の演出コンポーネント
 * （透明度＋8px上げ、300ms。globals.css 側で定義）。
 * prefers-reduced-motion では CSS 側で即表示になる。過剰装飾は禁止（sober）。
 */
export function Reveal({ children, as: Tag = "div", delayMs = 0, className = "" }: RevealProps) {
  // 要素型が div|section|li で変わるため、element 型に依らないコールバック ref を使う。
  const nodeRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = nodeRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const setRef = (el: HTMLElement | null) => {
    nodeRef.current = el;
  };

  return (
    <Tag
      ref={setRef}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
