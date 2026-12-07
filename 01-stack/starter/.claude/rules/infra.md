---
paths:
  - ".github/**"
  - "wrangler.jsonc"
  - "open-next.config.ts"
  - "next.config.ts"
  - ".env.example"
---

# CI・インフラ設定を触るとき

CI ファイルは「本番を直接操作する唯一のコード」で、lint も test も掛からない。設定の微調整ではなく本番コードの変更として扱う。

- ファイル内のコメントは全て実際の事故の記録。消さない。
- `NEXT_PUBLIC_*` はビルド時に焼き込まれる。Worker の secret に入れても効かない。CI の build step に渡す。
- CMS のキーはビルド用（GitHub secret）と実行時用（Worker secret）の 2 箇所にあり、別物として片方だけ失効しうる。両方を実際に API を叩いて検証する。
- GitHub Free の private リポジトリでは environment secrets が黙って空になる。secrets は repository スコープに置く。
- `wrangler deploy` 単体は使わない。`opennextjs-cloudflare deploy`（R2 へのキャッシュ投入込み）だけ。
- `wrangler.jsonc` に routes（カスタムドメイン）を書かない。zone が pending だと deploy が落ちる。
- CSP の `img-src` と `images.remotePatterns`、`font-src` と `layout.tsx` の `<link>` は必ず対で変える。
- 変更後は「壊れていたら結果が変わる」方法で検証する（未生成パスを叩く、実キーで API を叩く）。
