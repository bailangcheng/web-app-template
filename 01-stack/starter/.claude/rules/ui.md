---
paths:
  - "src/**/*.tsx"
  - "src/**/*.css"
  - "public/**"
---

# UI ルール（UI ファイルを開くと自動で読み込まれる）

## 色・余白・角丸・影のクラス

真実は `src/app/globals.css` の `@theme inline {}` だけ。各行のコメントに生成されるクラス名が書いてある。

- 使う前に `@theme inline` を grep して存在を確認する。**無いクラスは存在しない。推測・発明しない。**
- 新しい色が必要なら、先に `:root` と `@theme inline` の両方に追加してから使う。
- テンプレート初期値の注意: `accent` / `green` / `yellow` は小さい文字に使わない（コントラスト不足）。
  小さい赤文字は `text-accent-dark`、小さいリンクは `text-brand-dark`。
- 存在しないクラスの例（他案件の残骸。使わない）: `text-primary`, `bg-primary`, `text-dark`, <前案件のクラス名>

## フォント

| クラス | 用途 |
|--------|------|
| `font-sans` | 本文・UI（既定） |
| `font-display` | 見出し英数字 |

`next/font/google` は使わない（ESLint がブロックする）。Google Fonts は `layout.tsx` の `<link>`。

## 字重: デザインと完全一致。自分で上げない

| デザイン | クラス |
|----------|--------|
| Regular 400 | `font-normal` |
| Medium 500 | `font-medium` |
| Bold 700 | `font-bold` |
| ExtraBold 800 | `font-extrabold` |
| Black 900 | `font-black` |

- `font-black` はデザインに 900 と明記されている箇所だけ。h1 も同じ。
- 不明なら `font-bold`。「見出しは太い方がいい」はデザインではなくモデルの先入観。

## 資源の置き場所

| 種類 | 場所 | 命名 |
|------|------|------|
| 写真・ラスター | `public/images/<section>/` | `xxx-01.png`（2 桁ゼロ埋め） |
| 装飾 SVG・背景 | `public/svg/<section>/` | `bg-1.svg`（ゼロ埋めなし） |
| アイコン | `public/icons/` | |
| フォント | `public/fonts/` | `.woff2` のみ |

- 参照する前に `ls` で実ファイル名を確認する。存在しないパスは**エラーにならず背景が消えるだけ**。
- 写真は表示サイズで書き出す（Next/Image は原寸以上に拡大しない）。

## SP / PC

多くのセクションは `hidden md:flex`（PC）と `flex md:hidden`（SP）の 2 系統の JSX を持つ。片方を変えたらもう片方も変える。

## JSX

テキスト中の ASCII `"` は `「」` か `{'"'}` に置き換える。
