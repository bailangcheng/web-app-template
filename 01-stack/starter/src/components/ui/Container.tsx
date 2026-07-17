import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
  as?: "div" | "section" | "header" | "footer";
};

const sizes = {
  default: "max-w-[var(--layout-container)]", // 72rem
  wide: "max-w-[var(--layout-wide)]", // 80rem
  narrow: "max-w-[var(--layout-narrow)]", // 48rem
};

/**
 * 中央寄せの横幅コンテナ。左右パディング(px-page-x)と最大幅を一元管理。
 * responsive: 単一DOM。max-w-* と px のみで PC/SP 対応、分岐なし。
 */
export function Container({ children, className = "", size = "default", as: Tag = "div" }: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full px-[var(--space-page-x)] ${sizes[size]} ${className}`}>
      {children}
    </Tag>
  );
}
