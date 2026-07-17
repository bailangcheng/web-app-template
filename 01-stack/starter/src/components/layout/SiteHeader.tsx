import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site";
import { HeaderNav } from "./HeaderNav";
import { Logo } from "./Logo";

/**
 * sticky ヘッダーの外殻（Server Component）。ロゴ＋ HeaderNav（唯一の client 境界）。高さ=72px。
 *
 * ★ ロゴは常にリンク（h1 にしない）。各ページの唯一の <h1> は
 *   トップ=Hero の catchCopy / 下層=PageHeader の title。ヘッダーを h1 にすると二重になる。
 *
 * responsive: 単一の <header>。nav の表示切替は HeaderNav 内の lg 分岐に集約。
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-[var(--layout-header-height)] border-b border-line-subtle bg-background/90 backdrop-blur">
      <Container className="flex h-full items-center justify-between">
        <Link href="/" aria-label={`${siteConfig.name} トップ`} className="leading-none">
          <Logo />
        </Link>
        <HeaderNav />
      </Container>
    </header>
  );
}
