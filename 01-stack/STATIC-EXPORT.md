# 纯静态托管的改法（static export）

客户只能提供静态托管时（研究机构或大学的自有服务器、FTP 虚拟主机、S3 等），把 starter 改成 `next build` 直接输出 `out/` 的纯静态站。
默认的 Cloudflare Workers 方案依赖服务端（ISR、Server Action、API Route），这里全部去掉。

> 先在接单当天确认托管条件（[02-playbook/01-intake-contract.md](../02-playbook/01-intake-contract.md)）：
> 只能放静态文件吗？我们能自己上传吗？有没有安全审查、要多久？外部资源（Google Fonts、CDN、外部 JS）允许吗？
> 这些没确认之前不要估工时。

## 改动清单

| 项目 | Workers 方案 | 静态方案 |
|------|-------------|---------|
| `next.config.ts` | `headers()` / `redirects()` | `output: "export"`、`trailingSlash: true`、`images.unoptimized: true`。`headers()` / `redirects()` 在 export 下无效，删除 |
| 安全头・CSP | `next.config.ts` 的 `headers()` | 由服务器设置（Apache 的 `.htaccess` 等）。做不到时 CSP 用 `<meta http-equiv>`，并在 `docs/DECISIONS.md` 记录 |
| 重定向 | `redirects()` | 服务器设置，或目标页放 `<meta http-equiv="refresh">` |
| 动态路由 | `generateStaticParams` + ISR | `generateStaticParams` 必须列出全部路径，加 `export const dynamicParams = false` |
| `sitemap.ts` / `robots.ts` | 默认 | 加 `export const dynamic = "force-static"` |
| CMS | 构建时 + 运行时（ISR） | **只在构建时**。内容更新 = 重新构建并上传。若客户要自己频繁改内容，静态托管可能不合适，先讨论 |
| 表单 | Server Action + Resend | 没有服务端：`mailto:`、外部表单服务（需确认允许外部 JS / 外部 POST），或只放联系方式 |
| `api/` | Route Handler | 删除 |
| `open-next.config.ts` / `wrangler.jsonc` / `cf:*` 脚本 / `@opennextjs/cloudflare` / `wrangler` | 有 | 删除 |
| 部署 | main push → CI → Workers | CI 构建 `out/` 并作为 artifact 保存；上传方式按客户服务器决定（rsync / SFTP / 人工交付 zip） |
| 字体 | Google Fonts `<link>` | 外部资源被禁时改为自托管 `.woff2`（`public/fonts/` + `@font-face`） |

## 多语言（JP / EN）

静态导出不支持 Next 内置的 i18n 路由。用 `app/[locale]/` 目录 + `generateStaticParams` 返回 `["ja", "en"]`：

- 文案放 `src/content/<locale>/` 或带 `{ ja, en }` 字段的数据，类型强制两种语言都有
- 根 `/` 是静态页，用 `<meta http-equiv="refresh">` 跳到 `/ja/`（静态托管做不了按 Accept-Language 分流）
- `<html lang>` 跟随 locale；每页输出 `hreflang` alternate；sitemap 里给每个 URL 写 `alternates.languages`
- 语言切换链接指向**同一页面的另一语言**，不是回首页
- `<html lang>` 要随语言变，所以每个语言用自己的根布局（`app/[locale]/layout.tsx`），`/` 用 `app/(root)/layout.tsx`。
  这样没有单一的根布局，全站 404 要用 `app/global-not-found.tsx` + `experimental.globalNotFound: true`，否则 `out/404.html` 是 Next 的默认页
- 实例：mission-design-lab-web（`src/i18n/config.ts` 的 `localePath()` / `switchLocalePath()`、`src/lib/metadata.ts` 的 hreflang）

## 验证

```bash
npm run build            # 产出 out/
npx serve out            # 用纯静态服务器打开，确认没有依赖服务端的页面
grep -rn "localhost\|example.com" out/   # 本番 URL 是否烧进去了
```

上传到客户服务器后，再确认一次：带尾斜杠的 URL、404 页、外部资源是否被服务器策略拦截。
