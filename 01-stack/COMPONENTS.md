# コンポーネントシステム / Component System

> [starter/](starter/) は**完全に動く**日本の中小企業コーポレートサイト（ダミー）。
> `npm run check`（lint + typecheck + build）が通り、27 ページを生成する。
> このドキュメントはその**コンポーネント設計の地図**。

架空の会社「株式会社サンプル / SAMPLE Inc.」。中身は明らかにプレースホルダだが、
**構造は実在の JP コーポレートサイトの慣習に沿っている**（研究 → 実装 → 実測検証済み）。

---

## ★ 最重要の設計判断（前プロジェクトの返工から）

### 1. レスポンシブは「1 つの DOM ツリー」。分けるのは HeaderNav だけ

前プロジェクト最大の返工要因は、**SP と PC で別々の JSX ブロック**
（`hidden md:flex` / `flex md:hidden`）が**片方だけ変更されてズレる**こと。

→ このスターターは**全セクションが単一 DOM ツリー**。`sm:` `md:` `lg:` 接頭辞で対応する。
**唯一の例外は `HeaderNav`**（デスクトップ横並び nav と、focus-trap/aria-controls/scroll-lock を持つ
モバイルドロワーは DOM が本質的に異なる）。そこでも**リンクは 1 箇所（`headerNav`）から両方に .map** する。

```
実測: hidden md:/md:hidden の使用は HeaderNav 以外に 0 件。
```

> **新セクションを作るとき: 絶対に PC 版と SP 版を別々に書かない。** 1 ツリー + 接頭辞。

### 1.5 レイアウト契約：セクションは自己完結、ページは並べるだけ

> Container の**二重ネスト**（ページとセクションの両方が Container で包む）は、
> 横パディングが 2 倍になり、**全幅の背景帯がページ幅にクリップされる**。
> 実装中に実際に踏んだ → 修正済み。以下が守るべき契約：

- **セクションは自己完結**：自前で `<section>`（または `<Container as="section">`）+ 縦パディング
  （`py-[var(--space-section-y)]`）を持つ。全幅の色帯が要るセクションは**自分で背景を敷く**。
- **ページはセクションを並べるだけ**：`<PageHeader />` に続けて `<SectionX />` を直に置く。
  **セクションを `<Container>` で包まない。**
- 全幅の色帯が要るときだけ、ページ側で**素の `<div className="bg-…">`**（Container ではない）で包む
  → 中のセクションが自前の Container で幅を制御するので帯は全幅、中身は中央寄せになる。
- Container をページに置いてよいのは、**セクションではないインラインのページ内容**
  （例：会社概要ページ下部の下位ページカード）だけ。

```
検証: 「Container が <section> を直接包む」箇所は 0 件（＝クリップの兆候なし）。
```

### 2. トークンは列挙可能。agent が class 名を発明できないように

`globals.css` の `@theme inline` の**各行に、生成されるクラス名をコメント**してある。
→ agent はコメントを読めば確実なクラス名が分かる。推測不要。存在しないクラスは使わない。

### 3. フォントウェイトは固定

| 用途 | ウェイト |
|------|---------|
| 本文 | `font-normal`(400) — クラス省略可 |
| ラベル / nav / ボタン / `<dt>` / お知らせタイトル / SectionHeading の title / カードタイトル | `font-bold`(700) |
| ページ `<h1>` のみ（PageHeader / Hero / エラー系） | `font-black`(900) |

> **勝手にウェイトを上げない。** 「見出しは太い方が良い」は先験であって設計ではない。
> 実測: `font-black` は h1 コンテキスト以外に出現しない。

### 4. 2 つのブレークポイント、別々の仕事

- **セクションの積み替え** = `md`(768px)
- **ヘッダー nav の横→ハンバーガー** = `lg`(1024px)

理由: 横並び nav（5 ラベル + CTA）は 768〜1024 で窮屈になるため、ヘッダーだけ遅く畳む。

### 5. コントラスト（AA）は運用で守る

`accent`(赤) / `green` / `yellow` は白背景の小文字で **AA 不合格**（実測 3.5 / 3.0 / 1.7:1）。
→ これらは **24px 以上 or 太字の見出し・アイコン・塗り・境界のみ**。
本文・リンクの小文字は `ink` 系 か `brand-dark`(6.8:1)。
**小さい赤テキスト（エラー文・小バッジ）専用に `accent-dark`(#c1121f, 6.2:1) を用意**して AA を満たす。

---

## サーバー / クライアント境界

**既定は Server Component。** `"use client"` は 4 つだけ:

| client コンポーネント | 理由 |
|----------------------|------|
| `HeaderNav` | メニュー開閉の state、ESC、scroll-lock、focus トラップ |
| `BackToTop` | scroll リスナー |
| `Reveal` | IntersectionObserver（任意の演出） |
| `ContactForm` | `useActionState` + 制御表示 |

それ以外（全セクション・全ページ・レイアウト）は Server Component。
→ JS バンドルが最小。SEO とパフォーマンスに効く。

---

## ディレクトリ

```
src/
├─ app/                      # ルート（App Router）
│  ├─ layout.tsx             # <html lang=ja> + フォント<link> + Header/Footer/SkipLink
│  ├─ page.tsx               # トップ（Hero→News→Service→Strengths→Company→Recruit→Contact）
│  ├─ company/               # 会社概要 + message/philosophy/history
│  ├─ business/ + [slug]/    # 事業一覧 + 詳細（generateStaticParams, dynamicParams=false）
│  ├─ news/ + [slug]/        # お知らせ一覧（searchParams フィルタ）+ 詳細（Article JSON-LD）
│  ├─ recruit/               # 採用（RecruitIntro + JobRequirements）
│  ├─ contact/ + thanks/     # フォーム（Server Action）+ 完了（noindex）
│  ├─ privacy/               # プライバシー + 外部送信ポリシー
│  ├─ contact/actions.ts     # Server Action（zod 検証 + honeypot + Turnstile任意）
│  ├─ not-found / error / global-error
│  ├─ sitemap.ts / robots.ts / manifest.ts / icon.svg
│  └─ globals.css            # ★ トークン + base layer
├─ components/
│  ├─ ui/          (12)      # プリミティブ（下表）
│  ├─ layout/      (6)       # SkipLink/Logo/SiteHeader/HeaderNav/SiteFooter/BackToTop
│  └─ sections/    (20)      # ページのセクション（1 機能 = 1 ファイル）
├─ content/                  # ★ 型付きダミーデータ（CMS に載せ替え可能な shape）
│  ├─ types.ts               # 全コンポーネントが import する「契約」
│  ├─ site.ts                # siteConfig + headerNav + footerColumns + inquiryTypes
│  ├─ news.ts / company.ts / business.ts / recruit.ts
└─ lib/
   ├─ mail/send-inquiry.ts   # Resend 送信の単一ソース（Server Action と /api/inquiry が共有）
   └─ cms/client.ts          # fail-loud CMS アダプタ（テンプレには未接続、載せ替え用）
```

---

## UI プリミティブ（`components/ui/`）

| コンポーネント | props | 用途 |
|---------------|-------|------|
| `Container` | `size?` "default"/"wide"/"narrow", `as?` | 中央寄せ・左右パディング・最大幅の一元管理 |
| `SectionHeading` | `eyebrow? title lead? align? as?` | セクション見出し（eyebrow 英字 + 和文 title） |
| `Button` | `href` or `type/onClick`（判別union）, `variant? size? withArrow?` | 唯一の CTA。href→`<Link>`、無→`<button>` |
| `Tag` | `category size? as? href?` | お知らせカテゴリのバッジ（色は内部マップ、AA 済） |
| `DefinitionList` | `rows labelWidth?` | ★ 会社概要・募集要項の `<dl>`（`<td>` 表は不可） |
| `Breadcrumbs` | `items` | `<nav>` + BreadcrumbList JSON-LD 同時出力 |
| `Prose` | `children` or `html` | 本文ラッパ（可読幅 40em、和文タイポ復元） |
| `TimeText` | `iso format?` | `<time datetime>` + dot/long 表示。**日付は必ずこれ経由** |
| `JsonLd` | `data` | 構造化データを安全に描画（`<` エスケープ） |
| `Icon` | `name size? title?` | インライン SVG 単一ソース（外部ライブラリ無し） |
| `FormField` | `id label required? error? hint?` | ラベル + 必須/任意 + エラー + a11y 配線 |
| `Reveal` | `children as? delayMs?` | 唯一の演出（透明度+8px、reduced-motion で無効） |

## Layout（`components/layout/`）

| コンポーネント | S/C | 役割 |
|---------------|-----|------|
| `SkipLink` | server | 「本文へスキップ」（WCAG 2.4.1） |
| `Logo` | server | テキストロゴ（実プロジェクトで SVG 差替） |
| `SiteHeader` | server | sticky ヘッダー外殻。ロゴは常にリンク（h1 にしない） |
| `HeaderNav` | **client** | ★ 唯一の正当な PC/SP 分岐。a11y ドロワー（focus トラップ付） |
| `SiteFooter` | server | サイトマップ列 + 連絡先 + 法務 + 著作権 |
| `BackToTop` | **client** | 右下固定ボタン |

## Sections（`components/sections/`）

20 個。すべて Server Component（`ContactForm` を除く）。ページはこれらを組み合わせるだけ。
`PageHeader`（パンくず + h1 + eyebrow）は全下層ページ共通。

---

## データの型（`content/types.ts`）が契約

コンポーネントは**この型に対して**実装される。ダミーデータも、将来 CMS に載せ替えるときも、
この shape を保てば呼び出し側は無変更。

```
NewsPost, NewsCategory, ProfileRow, HistoryEntry, PhilosophyItem,
BusinessItem, JobPosting, InquiryType, NavItem, FooterColumn, BreadcrumbItem
```

> **低頻度コンテンツも CMS の型 shape を保つ** → 将来の移行が 1 ファイルの差し替えで済む。

---

## お問い合わせフォーム（モダンな JP フォーム）

- **React 19 Server Action**（`<form action>`）→ **JS 無効でも動く**
- サーバ側で zod 検証 + honeypot（`company_url`）+ Turnstile（任意、env にキーがある時だけ）
- 成功時 `/contact/thanks` に redirect（CV 計測用の独立 URL、noindex）
- エラー・入力値は `useActionState` の state から復元、`aria-invalid`/`aria-describedby` 配線
- **確認画面は挟まない**（インライン検証）
- 送信は `lib/mail/send-inquiry.ts` に集約 → `/api/inquiry` と共有（ロジック二重化なし）

⚠️ **本番前に**: 公開・無認証 POST なのでレート制限を足す。発信ドメイン認証。

---

## 新しいプロジェクトで使うとき

```bash
cp -a 01-stack/starter/. <project>/
cd <project> && npm install
# 1. src/content/*.ts のダミーを実データに差し替え（型は変えない）
# 2. globals.css の :root カラー / フォントを差し替え（@theme の写像はそのまま）
# 3. public/images/ のプレースホルダ SVG を実画像に
# 4. src/components/layout/Logo.tsx を実ロゴに
# 5. 会社名・URL・連絡先は src/content/site.ts の siteConfig 一箇所
npm run check   # lint + typecheck + build が通ることを確認
```

**セクションを足すとき**: `components/sections/` に 1 ファイル。単一 DOM ツリー。
色・ウェイトは上のルールに従う（→ [starter/.claude/rules/ui.md](starter/.claude/rules/ui.md) の表）。

---

## 検証済みの事実（この構成で実測）

- ✅ `npm run check`（lint + typecheck + build）通過、27 ページ生成
- ✅ 全ルート 200、未知ルート 404
- ✅ 各ページ `<h1>` は 1 つ（トップ=Hero catchCopy / 下層=PageHeader title）
- ✅ 会社概要は `<dl>`（10 行の dt/dd）、breadcrumb はトップ以外に存在
- ✅ Organization/WebSite/BreadcrumbList/Article JSON-LD が正しく出力
- ✅ 日付は全て `<time datetime>`（dot / long）
- ✅ お知らせのカテゴリフィルタが URL 駆動で機能（6 件 → 絞込 1 件）
- ✅ `hidden md:`/`md:hidden` は HeaderNav 以外に 0 件
- ✅ `font-black` は h1 コンテキストのみ
- ✅ SkipLink + `<main id=main>` ランドマーク、ドロワーは focus トラップ + ESC + scroll-lock
- ✅ 小さい赤テキストは accent-dark(AA 6.2:1)、invented class は 0 件
