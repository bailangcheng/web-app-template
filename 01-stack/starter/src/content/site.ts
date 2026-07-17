/**
 * サイト定義の単一の source of truth。
 *
 * ★ この「1 箇所に宣言 → 各ビューは派生させる」構造が、このスタックで一番効いた設計です。
 *   ページを 1 つ足すと、ルーティング・ナビ・フッター・sitemap が **同時に**繋がる。
 *
 *   staticPages ─┬─→ lib/page-registry.ts  → app/[...slug]/page.tsx の generateStaticParams
 *                ├─→ app/sitemap.ts
 *                ├─→ navigation（ヘッダー）
 *                └─→ footerColumns（フッター）
 *
 * ⚠️ ただし前プロジェクトではこのファイルが churn 第 2 位（9 回変更）だった。
 *    原因は **無関係な関心事が同居していた**こと（ナビ定義 + サイト設定 + コンテンツデータ）。
 *    さらに 57 日間、誰にも参照されない死んだ配列が紛れ込んでいて、
 *    「未対応の作業」に見え続けた。
 *    → 大きくなってきたら関心事ごとに分割すること。
 *    → 04-reflection/REWORK.md W-05
 */

export type SiteSection = "company" | "service" | "recruit" | "legal";

export type SitePage = {
  href: string;
  title: string;
  eyebrow: string;
  section: SiteSection;
  summary: string;
  /** ナビから外部 URL（別タブ）へ飛ばす場合。href はルーティング/sitemap 用に維持する。 */
  externalHref?: string;
};

export type NavGroup = { label: string; href: string; eyebrow?: string; items?: SitePage[] };
export type FooterLink = { title: string; href: string; external?: boolean; muted?: boolean };
export type FooterNavGroup = { label: string; href: string; headingless?: boolean; items?: FooterLink[] };

export const siteConfig = {
  name: "SITE_NAME",
  title: "SITE_TITLE",
  description: "SITE_DESCRIPTION",

  /**
   * canonical / sitemap / OGP / robots が参照する本番 URL。
   *
   * ⚠️ apex と www のどちらが正かを **実測で**決めること。
   *    現行サイトが apex → www に 301 しているなら **www 付きが正**。
   *    揃えないと canonical が転送先と食い違う。
   *
   * ⚠️⚠️ `??` ではなく `||` を使うこと。
   *    未設定の CI variable は **空文字**として渡ってくるため、`??` だと
   *    url が "" になりフォールバックが効かず、sitemap の <loc> が空になる。
   *
   *    しかもこのバグは **変数を繋ぐまで発現しない** ―― 前プロジェクトでは
   *    「変数が未接続だったから」という理由だけで 50 日間 `??` が正しく見えていた。
   *    配線を先に直していたら、その瞬間に壊れた sitemap を公開していた。
   *    → 04-reflection/INCIDENTS.md R-03 / R-10
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
} as const;

// ── ページ定義（ここに足すだけで、ルーティング/ナビ/sitemap が繋がる）─────────
export const companyPages: SitePage[] = [
  { href: "/company", title: "会社情報", eyebrow: "Company", section: "company", summary: "..." },
];

export const servicePages: SitePage[] = [
  { href: "/service", title: "サービス", eyebrow: "Service", section: "service", summary: "..." },
];

/** 後方互換のために残すが、ナビには出さないルート。 */
const legacyPages: SitePage[] = [];

export const staticPages: SitePage[] = [...companyPages, ...servicePages, ...legacyPages];

// ── 派生ビュー（重複させず、必ず上から導出する）──────────────────────────
export const navigation: NavGroup[] = [
  { label: "会社情報", href: "/company", items: companyPages },
  { label: "サービス", href: "/service", items: servicePages },
];

export const footerColumns: FooterNavGroup[][] = [
  [{ label: "会社情報", href: "/company", items: companyPages.map((p) => ({ title: p.title, href: p.href })) }],
];
