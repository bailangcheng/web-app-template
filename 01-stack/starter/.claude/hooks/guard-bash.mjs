#!/usr/bin/env node
// PreToolUse(Bash) hook: 本番を壊すコマンドを機械的に止める。
// CLAUDE.md に「やるな」と書くのはお願い。ここで止めるのが強制。
// exit 2 + stderr = ブロックし、理由を Claude に返す。
import { readFileSync } from "node:fs";

let command = "";
try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  command = String(input?.tool_input?.command ?? "");
} catch {
  process.exit(0); // 入力が読めないときは邪魔をしない
}

const rules = [
  {
    // `opennextjs-cloudflare deploy` の内部で呼ばれる wrangler は対象外。素の wrangler deploy だけ止める。
    test: (c) => /\bwrangler\s+deploy\b/.test(c) && !/opennextjs-cloudflare/.test(c),
    reason:
      "素の `wrangler deploy` は ISR キャッシュを R2 に上げないため、本番が偽コンテンツで固まる（INCIDENTS R-01）。本番は main への push（CI）からのみ。",
  },
  {
    test: (c) => /\b(npm run cf:deploy|opennextjs-cloudflare\s+deploy)\b/.test(c),
    reason:
      "ローカルからの deploy は .env.local を読み、canonical に localhost が焼き込まれる（INCIDENTS R-05）。本番は main への push（CI）からのみ。どうしても必要なら人間が自分の端末で実行する。",
  },
  {
    test: (c) => /\bgit\s+push\b.*(--force|-f\b)/.test(c) && /\bmain\b/.test(c),
    reason: "main への force push は禁止。",
  },
  {
    test: (c) => /\bgit\s+add\b.*\.env(\.|\s|$)/.test(c) && !/\.env\.example/.test(c),
    reason: ".env 系ファイルはコミットしない。",
  },
];

for (const rule of rules) {
  if (rule.test(command)) {
    process.stderr.write(`[guard-bash] ブロックしました: ${rule.reason}\n`);
    process.exit(2);
  }
}
process.exit(0);
