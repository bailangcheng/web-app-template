# CLAUDE.md

<!-- テンプレートから複製したら <...> を全て埋める。200 行を超えたら rules/ か skills/ へ移す。 -->

@AGENTS.md

## このリポジトリ

- 案件: <案件名>（<クライアント名>）。公開 URL: <https://...>
- 構成: Next.js App Router / TypeScript / Tailwind v4。<デプロイ先>
- 設計の判断記録: `docs/DECISIONS.md`。セッション間の引き継ぎ: `docs/HANDOFF.md`

## コマンド

```bash
npm run dev      # http://localhost:3000
npm run check    # lint + typecheck + build（コミット前・完了報告前に必ず通す）
```

本番デプロイは main への push（CI）だけ。ローカルから deploy 系コマンドは叩かない（hook がブロックする）。

## ディレクトリ

| パス | 役割 |
|------|------|
| `src/content/site.ts` | ナビ・ページ一覧・サイト設定の単一の真実。**ページ追加はここの配列から** |
| `src/content/*.ts` | 静的コンテンツ（型は `types.ts`） |
| `src/lib/cms/` | CMS アダプタ（失敗分類は `.claude/rules/cms.md`） |
| `src/components/{layout,sections,ui}` | レイアウト / ページ部品 / 汎用 UI |
| `public/{images,svg,icons,fonts}` | 資源。置き場所の規則は `.claude/rules/ui.md` |

## 作業ルール

- 着手前に、仕様・素材・デザインが揃っているか確認する。揃っていなければ `/scope-check`。
- UI を触るときは `.claude/rules/ui.md` の表に従う（該当ファイルを開くと自動で読み込まれる）。
- インフラ・本番の状態は文書から答えない。`live-verifier` サブエージェントで実測する。
- 見た目の変更は `/visual-check` で PC/SP 両方を実際に描画して確認してから完了とする。
- セッションを終える前、または作業を人に渡す前に `/handoff`。
- リリース前は `/release-check`（1 週間前に一度、前日にもう一度）。

## 完了の定義

1. `npm run check` が通る
2. 変更した画面を実際に表示して確認した（PC/SP）
3. 実測していないことを「できた」と書いていない
