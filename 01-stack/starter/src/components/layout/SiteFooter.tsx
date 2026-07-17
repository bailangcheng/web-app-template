import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerColumns, legalLinks, siteConfig } from "@/content/site";
import { BackToTop } from "./BackToTop";
import { Logo } from "./Logo";

/**
 * フッター（Server Component）。ロゴ＋サイトマップ列（footerColumns 単一ソース）＋
 * 連絡先＋法務行＋著作権。BackToTop（client 子）を内包。
 * responsive: 単一DOM。列は grid-cols-1 md:grid-cols-2 lg:grid-cols-4。
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-[var(--space-section-y)] border-t border-line-subtle bg-surface">
      <Container className="py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* 会社ブロック */}
          <div className="lg:col-span-1">
            <Logo />
            <address className="mt-4 not-italic text-sm leading-relaxed text-ink-soft">
              {siteConfig.address}
              <br />
              TEL:{" "}
              <a href={siteConfig.telHref} className="text-brand-dark hover:underline">
                {siteConfig.tel}
              </a>
              <br />
              <span className="text-ink-muted">{siteConfig.businessHours}</span>
            </address>
          </div>

          {/* サイトマップ列 */}
          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="font-bold text-ink">
                {col.headingHref ? (
                  <Link href={col.headingHref} className="hover:text-brand-dark">
                    {col.heading}
                  </Link>
                ) : (
                  col.heading
                )}
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-ink-soft hover:text-brand-dark hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* 法務行 + 著作権 */}
        <div className="mt-10 flex flex-col gap-3 border-t border-line-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-soft hover:text-brand-dark hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="font-display text-xs text-ink-muted">
            © {year} {siteConfig.name}
          </p>
        </div>
      </Container>
      <BackToTop />
    </footer>
  );
}
