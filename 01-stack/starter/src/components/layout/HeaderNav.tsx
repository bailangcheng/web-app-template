"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { headerNav } from "@/content/site";
import type { NavItem } from "@/content/types";

type HeaderNavProps = {
  /** 省略時は content/site の headerNav を使用。 */
  items?: NavItem[];
};

/**
 * ★ このテンプレートで唯一「意図的に PC/SP で DOM を分ける」コンポーネント。
 *   デスクトップ横並び nav（lg:flex）と、モバイルのドロワー（<lg）は、
 *   focus-trap / aria-controls / scroll-lock のため本質的に別 DOM になる。
 *   ただし **リンクデータ items は 1 箇所から両方に .map する**（手書き二重化しない）。
 *   nav の切替は lg=1024（ヘッダーは横 5 ラベル + CTA で 768〜1024 が窮屈なため）。
 */
export function HeaderNav({ items = headerNav }: HeaderNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const close = () => setOpen(false);

  // ルート遷移で閉じる（CTA ボタンやブラウザの戻る/進む も含めて確実に閉じる。
  // onClick だけでは href 形式の Button やハードナビゲーションを拾えない）。
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- ルート同期のための意図的な close
    setOpen(false);
  }, [pathname]);

  // 開いている間: body スクロールロック + ESC で閉じる + フォーカストラップ
  // （role="dialog" aria-modal="true" を名乗る以上、フォーカスをドロワー内に閉じ込める）。
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const focusables = () =>
      Array.from(
        drawer?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    // 開いたら最初のフォーカス可能要素へ移動
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const focusList = focusables();
      if (focusList.length === 0) return;
      const first = focusList[0];
      const last = focusList[focusList.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // 閉じたらトグルボタンへフォーカスを戻す
  const prevOpen = useRef(open);
  useEffect(() => {
    if (prevOpen.current && !open) toggleRef.current?.focus();
    prevOpen.current = open;
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* ── デスクトップ nav（lg 以上） ── */}
      <nav aria-label="メインナビゲーション" className="hidden items-center gap-8 lg:flex">
        <ul className="flex items-center gap-6">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.externalHref ?? item.href}
                target={item.externalHref ? "_blank" : undefined}
                rel={item.externalHref ? "noopener noreferrer" : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-sm font-bold transition-colors hover:text-brand ${
                  isActive(item.href) ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button href="/contact" size="sm" withArrow>
          お問い合わせ
        </Button>
      </nav>

      {/* ── ハンバーガー（lg 未満） ── */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        className="inline-flex size-11 items-center justify-center rounded-card text-ink lg:hidden"
      >
        <Icon name={open ? "close" : "menu"} size={24} />
      </button>

      {/* ── モバイルドロワー（<lg）。open のときだけマウント ── */}
      {open ? (
        <>
          <div
            className="fixed inset-0 top-[var(--layout-header-height)] z-40 bg-black/30 lg:hidden"
            onClick={close}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="ナビゲーションメニュー"
            className="fixed inset-x-0 top-[var(--layout-header-height)] z-40 max-h-[calc(100dvh-var(--layout-header-height))] overflow-y-auto border-t border-line-subtle bg-background p-[var(--space-page-x)] shadow-card lg:hidden"
          >
            <nav aria-label="メインナビゲーション（モバイル）">
              <ul className="flex flex-col">
                {items.map((item) => (
                  <li key={item.href} className="border-b border-line-subtle">
                    <Link
                      href={item.externalHref ?? item.href}
                      target={item.externalHref ? "_blank" : undefined}
                      rel={item.externalHref ? "noopener noreferrer" : undefined}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={close}
                      className={`flex items-center justify-between py-4 font-bold ${
                        isActive(item.href) ? "text-brand" : "text-ink"
                      }`}
                    >
                      {item.label}
                      <Icon name="chevron-right" size={18} className="text-line-subtle" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6">
              <Button href="/contact" size="md" withArrow className="w-full">
                お問い合わせ
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
