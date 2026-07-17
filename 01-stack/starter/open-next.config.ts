import type { OpenNextConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default {
  // ⚠️ OpenNext は Next の **webpack ビルド産物**を前提にしている。
  //    Next 16 は `next build` が既定で Turbopack になり、その産物だと実行時に
  //    `components.ComponentMod.handler is not a function` で **全ルート 500**。
  //    → Cloudflare バンドル時だけ webpack ビルドを使う（ローカル/CI の `npm run build` は Turbopack のまま）。
  //
  //    教訓: **主フレームワークの既定値の変更は、その下流のアダプタ層を全部撃ち抜く。**
  //          メジャー更新時は「デプロイアダプタはまだ互換か」を単体で検証すること。
  //    → 04-reflection/INCIDENTS.md B-01
  buildCommand: "npx next build --webpack",

  default: {
    override: {
      wrapper: "cloudflare-node",
      converter: "edge",
      proxyExternalRequest: "fetch",

      // ⚠️ incrementalCache を "dummy" にすると **保存先が無い** ため、
      //    毎リクエストで全ページを Worker 内で再 SSR する。
      //    → 無料プランの CPU 制限に触れて 1102 / 表示不安定 / 画像欠けを招く（実際に発生）。
      //    → 04-reflection/INCIDENTS.md B-03
      //
      // ⚠️ さらに: incrementalCache が "dummy" の間は、コード側の `revalidate` 指定も
      //    **黙って no-op になる**。ISR が効いていないのに、コードは効いているように読める。
      //
      // R2 バケットは wrangler.jsonc の NEXT_INC_CACHE_R2_BUCKET バインディングで解決される
      //（バインディング名は OpenNext 側で固定）。
      incrementalCache: () => r2IncrementalCache,

      // tagCache: "dummy" の間は revalidateTag / revalidatePath が効かない。
      // オンデマンド再生成が要るなら doShardedTagCache() に差し替え、
      // default と middleware の **両方** の override に入れること（片方だけだと動かない）。
      // + wrangler.jsonc に durable_objects バインディングと、
      //   migrations の `new_sqlite_classes` が必要。
      // ⚠️ withFilter/softTagFilter で包まないこと（Next の暗黙タグ `_N_T_` を剥がして全部壊れる）。
      tagCache: "dummy",

      queue: "direct",
    },
  },

  edgeExternals: ["node:crypto"],

  middleware: {
    external: true,
    override: {
      wrapper: "cloudflare-edge",
      converter: "edge",
      proxyExternalRequest: "fetch",
      incrementalCache: () => r2IncrementalCache,
      tagCache: "dummy",
      queue: "direct",
    },
  },
} satisfies OpenNextConfig;
