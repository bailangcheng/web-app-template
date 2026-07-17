/**
 * CMS アダプタ（サーバー側のみ）
 *
 * ★★ このファイルの失敗設計が、このテンプレートで一番重要な部分です。★★
 *
 * 前プロジェクトでは、たった一行の `?? mock` が原因で
 * **本番が約 50 日間、偽の記事を配信し続けました**（CI は全期間緑）。
 * → 04-reflection/INCIDENTS.md R-01
 *
 * ── 失敗の分類（これを混ぜると事故になる）─────────────────────────────
 *
 *   未設定（ローカル開発）  → null を返す   → 呼び出し側が mock を使う  ✅
 *   取得失敗（本当に壊れた）→ **投げる**                                ✅
 *   0 件                    → [] を返す（事実であって失敗ではない）      ✅
 *
 * ── なぜ catch して null を返してはいけないか ────────────────────────
 *
 *   catch で null にすると「未設定」と「失敗」が **区別できなくなる**。
 *   呼び出し側は null を見て「あぁ未設定か」と mock を出す。結果:
 *
 *     ✅ ビルド成功  ✅ CI 緑  ✅ ページ 200  ❌ 中身は全部偽物
 *
 *   投げれば:
 *     - ビルド時 → ビルドが落ちて CI が赤くなる（偽物をデプロイしない）
 *     - 実行時（ISR 再生成）→ 再生成が失敗するだけで、**直前の正しいキャッシュを配り続ける**
 *       （偽物で上書きしない）
 *
 * ── ⚠️ この方針は「全エンドポイントに」適用すること ──────────────────
 *
 *   前プロジェクトの最大の反省点: 事故の後、この修正を **出事したエンドポイント 1 つにしか
 *   適用しなかった**。同じディレクトリの他 8 個は `catch → null → mock` のまま残り、
 *   しかも修正した箇所には立派な事故解説コメントが付いていたので、
 *   **「全部見直した」ように見えていた**。
 *   → 04-reflection/INCIDENTS.md R-07 / PRINCIPLES.md P-8
 *
 *   **「根因」は「この一個」ではなく「この一類」。**
 */

import { createClient } from "microcms-js-sdk";

/**
 * 「CMS が設定されているか」の **明示的な**判定。
 *
 * ⚠️ これが唯一の「mock を使ってよい」条件。
 *    「エラーが出たからたぶん未設定だろう」で mock に落とさないこと ―― それが事故の本体。
 */
export function isCmsConfigured(): boolean {
  return Boolean(process.env.CMS_SERVICE_DOMAIN && process.env.CMS_API_KEY);
}

function getClient() {
  const serviceDomain = process.env.CMS_SERVICE_DOMAIN;
  const apiKey = process.env.CMS_API_KEY;
  if (!serviceDomain || !apiKey) return null; // 未設定 ＝ ローカル開発。これだけが null の意味。
  return createClient({ serviceDomain, apiKey });
}

/**
 * 時間ベース ISR の設定。
 *
 * ⚠️ open-next の incrementalCache が "dummy" の間、この指定は **黙って no-op** になる。
 *    コードは効いているように読めるのに効いていない、という状態になるので、
 *    ISR が要るなら必ず R2 等に差し替えること。
 *    → 04-reflection/INCIDENTS.md B-03
 *
 * ⚠️ 前プロジェクトではこの設定が **一部のエンドポイントにしか付いていなかった**。
 *    付ける/付けないは意識的に決めて、全エンドポイントで統一すること。
 */
const CACHE = { next: { revalidate: 3600 } } as const;

/**
 * 全リスト取得の共通経路。**すべてのエンドポイントがこれを通ること。**
 * 方針を 1 箇所に閉じ込めるのが目的（分散させると R-07 が再発する）。
 */
export async function fetchList<T>(endpoint: string, queries?: Record<string, unknown>): Promise<T[] | null> {
  const client = getClient();
  if (!client) return null; // 未設定 → 呼び出し側が mock を使う

  // ⚠️ ここに try/catch を足さないこと。失敗はそのまま投げる。
  //    「ログだけ出して null を返す」を書いた瞬間、50 日の事故が戻ってくる。
  const res = await client.getList<T>({ endpoint, queries, customRequestInit: CACHE });
  return res.contents; // 0 件なら [] ―― これは事実であって失敗ではない。mock で埋めない。
}

/**
 * slug 単体取得。
 *
 * ⚠️ ここだけは catch する ―― SDK が「404（該当なし）」と「通信エラー」を区別しないため。
 *    ただし **握り潰さない**: 見つからないなら undefined を返して 404 にする。
 *    CMS が設定済みで見つからない ＝ その記事は存在しない ＝ 404 が正解。
 *    ここで mock を返すと、実在しない記事が本番の URL で表示されてしまう。
 */
export async function fetchBySlug<T>(endpoint: string, slug: string): Promise<T | undefined> {
  const client = getClient();
  if (!client) return undefined;

  const list = await client.getList<T>({
    endpoint,
    queries: { filters: `slug[equals]${slug}`, limit: 1 },
    customRequestInit: CACHE,
  });
  return list.contents[0];
}

/**
 * 呼び出し側（wrapper）の正しい形。**この形を全エンドポイントでコピーすること。**
 *
 * ```ts
 * import { fetchList, isCmsConfigured } from "./client";
 * import { mockArticles } from "./mock-articles";
 *
 * export async function getArticles(): Promise<Article[]> {
 *   const fromCms = await fetchList<Article>("articles");   // 失敗は投げる（catch しない）
 *   return fromCms ?? mockArticles;                          // null ＝ 未設定 のときだけ mock
 * }
 *
 * export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
 *   const found = await fetchBySlug<Article>("articles", slug);
 *   if (found) return found;
 *   if (isCmsConfigured()) return undefined;      // ← 設定済みで無い ＝ 404 が正。mock で隠さない
 *   return mockArticles.find((a) => a.slug === slug);   // 未設定のローカル開発のときだけ
 * }
 * ```
 *
 * ⚠️ `?? mock` 自体は悪ではない ―― **`catch` の後ろに置くのが悪**。
 *    null が「未設定」しか意味しないなら、`?? mock` は正しい。
 */
