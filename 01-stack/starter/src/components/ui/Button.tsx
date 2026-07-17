import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

type ButtonBase = {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
};

type ButtonAsLink = ButtonBase & {
  href: string;
  external?: boolean;
  type?: undefined;
  disabled?: undefined;
  onClick?: undefined;
};

type ButtonAsButton = ButtonBase & {
  href?: undefined;
  external?: undefined;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

// sober: オフセット影なし。hover は色/わずかな変化のみ。全 size で 44px タップ域を確保。
const base =
  "inline-flex items-center justify-center gap-2 rounded-card font-bold text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  // 白抜きは大きめボタンラベルのみ許可（AA）。bg-brand + white は大ラベルなのでOK。
  primary: "bg-brand text-white hover:bg-brand-dark focus-visible:outline-brand",
  outline: "border border-line text-ink hover:bg-surface focus-visible:outline-brand",
  ghost: "text-brand-dark hover:bg-brand-soft focus-visible:outline-brand",
};

const sizes = {
  sm: "min-h-11 px-4 text-sm", // min-h-11 = 44px タップ域
  md: "min-h-12 px-6 text-base",
  lg: "min-h-14 px-8 text-lead",
};

/**
 * 唯一のボタン/CTA プリミティブ。href があれば next/link、無ければ <button>。
 * responsive: 単一DOM。size は min-h/px のみ。
 */
export function Button(props: ButtonProps) {
  const { children, variant = "primary", size = "md", withArrow, className = "" } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const inner = (
    <>
      {children}
      {withArrow ? <Icon name="arrow-right" size={18} /> : null}
    </>
  );

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} disabled={props.disabled} onClick={props.onClick} className={cls}>
      {inner}
    </button>
  );
}
