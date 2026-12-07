import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // 前案件の事故を lint で機械的に止める（CLAUDE.md に書くだけではお願いにすぎない）。
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/font/google",
              message: "このスタックでは 500 になる。layout.tsx の <link> で読み込む（AGENTS.md）。",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Cloudflare ビルド産物（lint 対象外）
    ".open-next/**",
    ".wrangler/**",
  ]),
]);

export default eslintConfig;
