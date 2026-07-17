import type { ReactElement, SVGProps } from "react";

export type IconName =
  | "arrow-right"
  | "arrow-up"
  | "menu"
  | "close"
  | "external"
  | "check"
  | "error"
  | "chevron-right";

type IconProps = {
  name: IconName;
  /** px, 既定 20 */
  size?: number;
  className?: string;
  /** 与えると role=img + aria-label、無ければ装飾として aria-hidden。 */
  title?: string;
};

// currentColor で描く 24x24 基準のパス。外部アイコンライブラリは入れない。
const paths: Record<IconName, ReactElement> = {
  "arrow-right": <path d="M5 12h14M13 5l7 7-7 7" />,
  "arrow-up": <path d="M12 19V5M5 12l7-7 7 7" />,
  "chevron-right": <path d="M9 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  external: <path d="M14 5h5v5M19 5l-8 8M11 5H6a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1v-5" />,
  check: <path d="M4 12l5 5L20 6" />,
  error: <path d="M12 8v5M12 16.5v.5M12 3l9 16H3l9-16z" />,
};

/** サイト内アイコンの単一ソース（インラインSVG、currentColor）。 */
export function Icon({ name, size = 20, className, title }: IconProps) {
  const a11y: SVGProps<SVGSVGElement> = title
    ? { role: "img", "aria-label": title }
    : { "aria-hidden": true };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...a11y}
    >
      {paths[name]}
    </svg>
  );
}
