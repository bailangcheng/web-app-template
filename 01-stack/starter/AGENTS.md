# AGENTS.md

<!-- Claude Code・Codex など全エージェント共通。Claude 固有の運用は CLAUDE.md と .claude/ に置く。 -->

## This is NOT the Next.js you know

Next.js 16 / React 19 / Tailwind v4 have breaking changes relative to most training data.
Before touching routing, middleware/proxy, config, caching or fonts, read the matching guide in
`node_modules/next/dist/docs/` and heed deprecation notices. Do not write from memory.

Known breaking points in this repo (add to this list the moment you hit a new one):

- `middleware.ts` is now `proxy.ts`, and the exported function is `proxy`.
- `next build` uses Turbopack by default. The Cloudflare bundle (`npm run cf:build`) must use webpack:
  `open-next.config.ts` sets `next build --webpack`. Do not remove it.
- `next/font/google` returns 500 under this setup. Load Google Fonts with `<link>` in `layout.tsx`,
  local fonts with `@font-face` in `globals.css`. ESLint blocks the import.
- Tailwind v4 has no `tailwind.config.js` tokens. Tokens live in `@theme inline {}` in `globals.css`.
- Tailwind v4 preflight resets `<button>` to `cursor: default`.
- Unset CI variables arrive as empty strings: read env with `||`, not `??`.

## Non-negotiables

1. **No silent fallback.** A data fetch that fails must throw. Only "not configured" may return `null`
   and use mock data. Never `catch` and then fall back to mock content.
2. **Verify the artifact, not the config.** "The variable is set", "CI is green" and "the page returns 200"
   are not evidence that the right content is live.
3. **Do not invent design tokens.** Use only classes that exist in `@theme inline`. Font weights match
   the design exactly; when unknown, use 700. Never bump weights for "better looking" headings.
4. **SP and PC blocks are separate JSX.** When you change one, change the other.
5. **Production deploys only through CI on `main`.** Never deploy from a local machine.
6. **No `permanent: true` redirects** until the URL design is signed off (301s are cached forever).

## Commands

- `npm run check` — lint, typecheck and build. Must pass before you report work as done.
- `npm run dev` — local server on port 3000.
