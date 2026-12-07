#!/usr/bin/env node
// PostToolUse(Edit|Write) hook: 前案件で実際に起きた「静かに壊れる」パターンを、書いた直後に検出する。
// exit 2 + stderr = 編集は残したまま、指摘を Claude に返して直させる。
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

let filePath = "";
try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  filePath = String(input?.tool_input?.file_path ?? "");
} catch {
  process.exit(0);
}
if (!filePath || !existsSync(filePath)) process.exit(0);

const ext = path.extname(filePath);
if (![".ts", ".tsx", ".css", ".mjs"].includes(ext)) process.exit(0);
const rel = path.relative(process.env.CLAUDE_PROJECT_DIR || process.cwd(), filePath).replaceAll("\\", "/");
if (rel.startsWith(".claude/") || rel.startsWith("node_modules/")) process.exit(0);

const src = readFileSync(filePath, "utf8");
const problems = [];

if (/from\s+["']next\/font\/google["']/.test(src)) {
  problems.push("`next/font/google` は 500 になる。layout.tsx の <link> で読み込む（AGENTS.md）。");
}

// catch の直後に mock / null フォールバック = 「未設定」と「失敗」の混同（INCIDENTS R-01）
if (/catch\s*(\([^)]*\))?\s*\{[^}]{0,200}?(return\s+null|mock|fallback)/is.test(src) && rel.includes("lib/")) {
  problems.push(
    "catch の後ろで null / mock を返している。取得失敗は throw する。mock を使ってよいのは isCmsConfigured() が false のときだけ（.claude/rules/cms.md）。",
  );
}

if (/permanent:\s*true/.test(src) && rel.endsWith("next.config.ts")) {
  problems.push("`permanent: true`（301）はブラウザに無期限キャッシュされる。URL 設計が確定するまで permanent: false（INCIDENTS R-08）。");
}

// デザインで 900 と確認済みの行は、同じ行に「design: 900」とコメントを書けば対象外になる。
const blackLines = src.split("\n").filter((l) => /\bfont-black\b/.test(l) && !/design:\s*900/.test(l));
if (blackLines.length && ext === ".tsx") {
  problems.push(
    "`font-black`(900) を使っている。デザインに 900 と明記されているなら同じ行に `{/* design: 900 */}` を書く。不明なら font-bold（.claude/rules/ui.md）。",
  );
}

// 参照している public/ 資源が実在するか（存在しないとエラーにならず背景が消える）
const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const code = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, ""); // コメント内の例示は対象外
for (const m of code.matchAll(/["'(](\/(?:images|svg|icons|fonts)\/[^"')\s?#]+)/g)) {
  const asset = path.join(projectDir, "public", m[1]);
  if (!existsSync(asset)) problems.push(`参照している資源が存在しない: public${m[1]}`);
}

if (problems.length) {
  process.stderr.write(`[check-edit] ${rel}\n- ${problems.join("\n- ")}\n`);
  process.exit(2);
}
process.exit(0);
