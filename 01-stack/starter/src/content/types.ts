/**
 * コンテンツ層の型定義 —— すべてのコンポーネントが import する「契約」。
 *
 * ★ ここが単一の source of truth。コンポーネントはこの型に対して実装する。
 *   ダミーデータ(news.ts / company.ts / business.ts / recruit.ts)も、
 *   将来 CMS(src/lib/cms)に載せ替えるときも、この shape を保てば呼び出し側は無変更。
 */

// ── ナビ / サイト構造 ────────────────────────────────────────────────
export type NavItem = {
  label: string;
  href: string;
  /** 外部URL（別タブ）へ飛ばす場合。href はルーティング/sitemap 用に維持。 */
  externalHref?: string;
};

export type FooterColumn = {
  heading: string;
  headingHref?: string;
  links: NavItem[];
};

export type BreadcrumbItem = {
  name: string;
  /** 最終要素（現在地）は href を省略する。 */
  href?: string;
};

// ── お知らせ ─────────────────────────────────────────────────────────
export type NewsCategory = "お知らせ" | "イベント" | "製品" | "プレスリリース";

export type NewsPost = {
  slug: string;
  /** ISO(YYYY-MM-DD)。表示は必ず TimeText 経由。 */
  date: string;
  /** 更新日（任意, ISO）。Article JSON-LD の dateModified に使う。 */
  updatedAt?: string;
  category: NewsCategory;
  title: string;
  /** 一覧の抜粋（任意）。 */
  excerpt?: string;
  /** 第一者HTML本文（Prose html で描画）。 */
  bodyHtml: string;
};

// ── 会社概要 / 沿革 / 理念 ────────────────────────────────────────────
export type ProfileRow = {
  label: string;
  value: string;
  /** 英字値に lang="en" を付与（英語表記行など）。 */
  valueLang?: "en";
};

export type HistoryEntry = {
  /** 表示用の年月（例: 1998年4月）。ソートは呼び出し側で昇順に。 */
  date: string;
  /** 機械可読の年（sort/optional）。 */
  year: number;
  event: string;
};

export type PhilosophyItem = {
  label: string;
  title: string;
  body: string;
};

// ── 事業 ─────────────────────────────────────────────────────────────
export type BusinessItem = {
  slug: string;
  title: string;
  /** 英字ラベル（font-display）。 */
  eyebrow: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  /** 詳細ページの本文HTML（第一者）。 */
  bodyHtml?: string;
  features?: { title: string; description: string }[];
};

// ── 採用 ─────────────────────────────────────────────────────────────
export type JobPosting = {
  slug: string;
  title: string;
  rows: ProfileRow[];
};

// ── フォーム ─────────────────────────────────────────────────────────
export type InquiryType = {
  value: string;
  label: string;
};
