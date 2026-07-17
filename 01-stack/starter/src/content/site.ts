/**
 * サイト全体の設定と、ナビ/フッターの単一 source of truth。
 *
 * ★ ナビ・フッターのリンクを足すのはここ 1 箇所。ヘッダーとフッターは同じ配列を読む。
 *   （PC/SP でリンクを二重に手書きしない —— 前プロジェクトの最大の返工要因）
 */
import type { FooterColumn, InquiryType, NavItem } from "./types";

export const siteConfig = {
  name: "株式会社サンプル",
  nameEn: "SAMPLE Inc.",
  title: "株式会社サンプル | 未来をかたちにする、ものづくりのパートナー",
  description:
    "株式会社サンプルは、〇〇の設計・製造・販売を通じて、お客様の課題解決に貢献する企業です。会社概要・事業内容・採用情報・お問い合わせはこちらから。",
  catchCopy: "未来をかたちにする、ものづくりのパートナー。",

  /**
   * canonical / sitemap / OGP / robots が参照する本番 URL。
   * ⚠️ `??` ではなく `||`（未設定の CI variable は空文字で渡ってくる）。
   *    apex/www のどちらが正かは実測で決める。→ 04-reflection/INCIDENTS.md R-03
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",

  tel: "000-0000-0000",
  telHref: "tel:00000000000",
  businessHours: "平日 9:00–18:00",
  address: "〒000-0000 東京都〇〇区〇〇1-2-3 サンプルビル4F",
  email: "info@example.com",
} as const;

/** ヘッダー主ナビ（PC 横並び / SP ドロワー 両方がこれを .map する）。 */
export const headerNav: NavItem[] = [
  { label: "会社概要", href: "/company" },
  { label: "事業内容", href: "/business" },
  { label: "お知らせ", href: "/news" },
  { label: "採用情報", href: "/recruit" },
];

/** フッターのサイトマップ列（ヘッダーと重複してもよいが定義は 1 箇所）。 */
export const footerColumns: FooterColumn[] = [
  {
    heading: "会社案内",
    headingHref: "/company",
    links: [
      { label: "会社概要", href: "/company" },
      { label: "代表挨拶", href: "/company/message" },
      { label: "経営理念", href: "/company/philosophy" },
      { label: "沿革", href: "/company/history" },
    ],
  },
  {
    heading: "事業・サービス",
    headingHref: "/business",
    links: [
      { label: "事業内容", href: "/business" },
      { label: "デジタルソリューション", href: "/business/digital" },
      { label: "プロダクト開発", href: "/business/product" },
      { label: "コンサルティング", href: "/business/consulting" },
    ],
  },
  {
    heading: "採用・お知らせ",
    links: [
      { label: "採用情報", href: "/recruit" },
      { label: "お知らせ", href: "/news" },
      { label: "お問い合わせ", href: "/contact" },
    ],
  },
];

/** フッター最下部の法務リンク。 */
export const legalLinks: NavItem[] = [
  { label: "プライバシーポリシー", href: "/privacy" },
];

/** お問い合わせ種別（ContactForm の select）。 */
export const inquiryTypes: InquiryType[] = [
  { value: "product", label: "製品・サービスについて" },
  { value: "quote", label: "お見積り・ご発注について" },
  { value: "recruit", label: "採用について" },
  { value: "press", label: "取材・メディアについて" },
  { value: "other", label: "その他" },
];
