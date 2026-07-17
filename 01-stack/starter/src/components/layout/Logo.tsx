import { siteConfig } from "@/content/site";

type LogoProps = {
  className?: string;
};

/**
 * ロゴ（テキストロゴのダミー）。実プロジェクトでは SVG/画像に差し替える。
 * 会社名は siteConfig 単一ソースから読む。
 */
export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="text-lg font-bold tracking-tight text-ink">{siteConfig.name}</span>
      <span className="font-display text-xs font-bold uppercase tracking-widest text-brand">
        {siteConfig.nameEn}
      </span>
    </span>
  );
}
