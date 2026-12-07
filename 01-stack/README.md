# 01 — 可复用资产 / Stack

> 小型企业官网（コーポレートサイト）的一套完整技术栈 + **一个完整可运行的骨架站**。
> **[starter/](starter/) 里的每一条注释都是一次真实事故的记录。别删。**

> ✅ **[starter/](starter/) 是一个完整的、能跑的日本中小企业官网（占位内容）** ——
> 不是伪代码。`npm run check`（lint+typecheck+build）通过，生成 27 个页面。
> 12 个 UI 原语 + 6 个布局 + 20 个 section + 12 个路由页，PC/SP 规范、a11y、JSON-LD、
> Server Action 表单齐全。**组件系统的地图见 [COMPONENTS.md](COMPONENTS.md)。**

## 先读这个：选型的第一问不是"用什么技术"

> **交付给别人运维的项目，选型问题是"他们能维护什么"，不是"我想用什么"。**

上个项目的脚手架写完一周后整体迁移了技术栈 —— 因为元请已经在用另一套跑别的站，**他们要用同一套控制台运维两个站**。这个理由**在第一行代码之前就存在**，只是没人问。

**所以接单当天先问这四个**（→ [04-reflection/CHECKLISTS.md](../04-reflection/CHECKLISTS.md#0-接单当天day-0--投资回报率最高的一页)）：

1. 交付后**谁运维**？他们手上有哪些账号/控制台？
2. 同一个客户/元请**有没有既存项目**？用什么栈？→ **对齐它**
3. **账号归谁**？（推荐：全部开在客户名义下，我方以成员受邀 → 交付即完成，不用迁移）
4. 域名/邮件现在在哪？→ **换 DNS 会不会搞挂邮件？**

**这四问的答案 > 下面整张表。**

---

## 技术栈

| 区分 | 采用 | 为什么 / 注意 |
|------|------|--------------|
| 框架 | **Next.js 16.5（App Router）** | React 19.3。⚠️ `next/font/google` 不能用（→ 500，ESLint 已禁止）|
| 语言 | **TypeScript 6.0** | `tsc --noEmit`。⚠️ TS 7（原生版）暂不升：`eslint-config-next` 要求 `<6.1` |
| 样式 | **Tailwind CSS v4.3** | 不需要 `tailwind.config.js`。token 写在 `globals.css` 的 `@theme inline {}` |
| 构建 | **Turbopack**（dev/CI）| ⚠️ 打 Cloudflare 包时**只能用 webpack**（见下）|
| CMS | **托管型 CMS**（microCMS 等，仅服务端）| 未配置时回落 mock。⚠️ **失败绝不能回落 mock** |
| 邮件 | **Resend** | `/api/inquiry`。⚠️ 域名认证前不能上线 |
| 托管 | **Cloudflare Workers**（`@opennextjs/cloudflare`）| ⚠️ 部署命令有坑（见下）|
| 缓存 | **R2**（增量缓存）| ⚠️ `dummy` 会撞免费版 CPU 上限 |
| Lint | ESLint 10 + `eslint-config-next` | 加了 `next/font/google` 禁止规则 |
| 运行时 | Node.js 24 | `package.json` 的 `engines`，CI 同版本 |
| Agent harness | `CLAUDE.md` / `AGENTS.md` / `.claude/` | 随 starter 一起复制。原理见 [03-harness/](../03-harness/) |

**没有测试运行器。** 这对这个规模是合理的 —— 但要清楚代价：**唯一直接操作生产的代码（CI YAML）也因此完全没有网**。上个项目 22 行 CI = 3 个发布故障，平均检测 25 天。→ [R-09](../04-reflection/INCIDENTS.md#r-09--唯一能碰生产的代码是唯一没有测试的代码)

### 这套栈适合 / 不适合

| ✅ 适合 | ❌ 不适合 |
|--------|----------|
| 中小企业官网、几十个静态页 + 一个文章 CMS + 一个表单 | 需要登录/权限的应用 |
| 客户要能自己改文章 | 需要全文搜索、复杂查询 |
| 免费额度内跑得动 | 电商（→ 直接上 Shopify，别自建）|
| 元请已经在用 Cloudflare/microCMS | 客户运维方只会 FTP/PHP 虚拟主机 ← **★ 先确认**（纯静态托管可行，见 [STATIC-EXPORT.md](STATIC-EXPORT.md)）|

---

## ★ 四个"必须知道否则一定踩"的坑

这四个是这套栈的**入场费**。不知道就会踩，而且踩了很难查。

### 1. 部署命令：`wrangler deploy` ≠ `opennextjs-cloudflare deploy`

```bash
npx wrangler deploy                # ❌ 只上传 worker.js + assets
npx opennextjs-cloudflare deploy   # ✅ populateCache（把 ISR 缓存推到 R2）+ deploy
```
裸 `wrangler deploy` **不上传 `.open-next/cache/`** → 构建时烧好的真内容被丢弃 → **"第一个访问者的运行时渲染结果"被冻结 1 小时**。
→ 上个项目：**生产实际发假内容约 26 天，潜在缺陷存活 50 天，CI 全程绿**。[R-01](../04-reflection/INCIDENTS.md#r-01--生产发假内容ci-全绿)

⚠️ API token 需要 **R2 写权限**（populateCache 要 put）。轮换 token 时掉了 → 事故原样复现。

### 2. 打 Cloudflare 包必须用 webpack

Next 16 的 `next build` 默认 Turbopack，OpenNext 假设的是 webpack 产物 → **全路由 500**：
```
components.ComponentMod.handler is not a function
```
```ts
// open-next.config.ts
buildCommand: "npx next build --webpack",   // 只有打包时用 webpack，本地/CI 照常 Turbopack
```
→ [B-01](../04-reflection/INCIDENTS.md#b-01-框架默认打包器换了部署适配层跑不了)

### 3. `next/font/google` 会 500

用 `<head>` 的 `<link>` 加载 Google Fonts，本地字体用 `@font-face`。
→ [B-02](../04-reflection/INCIDENTS.md#b-02-nextfontgoogle-和-turbopack-不兼容--500)（**这条上个项目就踩过并记过 —— 换个项目照踩。这个模板存在的理由之一。**）

### 4. `incrementalCache: "dummy"` 会撞 CPU 上限

没有持久层 → 每个请求在 Worker 内重新 SSR 整站 → 1102 / 显示不稳 / 图片丢失。
**而且它会让代码里的 `revalidate` 静默失效** —— 代码读起来像生效了，其实没有。
→ [B-03](../04-reflection/INCIDENTS.md#b-03-缓存层设-dummy--免费版-cpu-超限)

---

## 骨架代码 [starter/](starter/)

### 配置 / 基础设施（每条注释是一次事故）
| 文件 | 价值 |
|------|------|
| ★ **[.github/workflows/ci.yml](starter/.github/workflows/ci.yml)** | **最高价值。** 带实际打 API 的探针 + 每个坑的注释 |
| ★ **[src/lib/cms/client.ts](starter/src/lib/cms/client.ts)** | **失败设计的正确形状。** 50 天事故的解药 |
| [open-next.config.ts](starter/open-next.config.ts) | webpack + R2 缓存 |
| [wrangler.jsonc](starter/wrangler.jsonc) | R2 绑定；为什么不写 routes |
| [next.config.ts](starter/next.config.ts) | CSP / 安全头；为什么别用 301 |
| [.env.example](starter/.env.example) | **build-time / runtime 对照表** |
| [src/app/globals.css](starter/src/app/globals.css) | Tailwind v4 token 两层结构 + JP 排版 base |

### 站点（完整可运行的 JP 官网）→ 详见 [COMPONENTS.md](COMPONENTS.md)
| 部分 | 内容 |
|------|------|
| `src/content/` | 类型契约 (`types.ts`) + 单一 source of truth (`site.ts`) + 占位数据 |
| `src/components/ui/` | 12 个原语（Container/Button/DefinitionList/Tag/TimeText/Breadcrumbs/…）|
| `src/components/layout/` | Header（唯一的 PC/SP 分叉 + a11y 抽屉）/ Footer / SkipLink / BackToTop |
| `src/components/sections/` | 20 个 section（1 功能 = 1 文件，单一响应式树）|
| `src/app/` | 12 个路由 + 动态 `[slug]` + 表单 Server Action + sitemap/robots/manifest/OG |

### 用法
```bash
cp -a 01-stack/starter/. <project>/     # ⚠️ 不要用 starter/*：会漏掉 .claude/ .github/ .gitignore .env.example
cd <project> && npm install && npm run check   # 确认能跑（27 页）
# 然后：
# 1. src/content/*.ts 的占位数据 → 实数据（类型不变）
# 2. globals.css 的 :root 颜色/字体（@theme 映射不动）
# 3. public/images/ 占位 SVG → 实图；Logo.tsx → 实 logo
# 4. 公司名/URL/联系方式集中在 src/content/site.ts 的 siteConfig
grep -rn "PROJECT_NAME\|SITE_NAME\|例\|サンプル\|example.com" <project>/src
```

---

## ★ 两个最值得抄的架构设计

### 1. `site.ts` 单一 source of truth → 派生一切

```
staticPages ─┬─→ page-registry.ts → [...slug]/page.tsx 的 generateStaticParams
             ├─→ sitemap.ts
             ├─→ navigation（头部）
             └─→ footerColumns（底部）
```
**加一个页面 = 改一个数组**，路由/导航/底部/sitemap 同时接好。

⚠️ 但别让它变成杂物间 —— 上个项目这个文件 churn 第 2（改了 9 次），因为无关的关注点挤在一起，还藏了一份**死了 57 天**的数据。大了就拆。

### 2. CMS 的失败分类（★ 这个模板最重要的一段代码）

```ts
未配置（本地开发）  → null       → 调用方用 mock   ✅ 显式判断
取数失败（真坏了）  → **抛异常**                   ✅ 构建时→CI 红 / 运行时→继续发上次的正确缓存
取到 0 条           → []                           ✅ 这是事实，不是失败
```

> **`?? mock` 本身不是错的 —— 错的是把它放在 `catch` 后面。**
> 只要 `null` 只意味着"未配置"，`?? mock` 就是对的。

⚠️ **这个方针要应用到每一个 endpoint。** 上个项目事故后只改了出事的那一个，另外 8 个原样留着 —— 而且改过的那个有详尽的事故注释，**看起来像是全部审视过了**。→ [R-07](../04-reflection/INCIDENTS.md#r-07--事故修好了但只修了触发它的那一个位置)

---

## 三组不变量（改一边就坏，且不报错）

| # | 必须一致的两处 |
|---|---------------|
| 1 | `next.config.ts` 的 CSP `img-src` ↔ `images.remotePatterns` |
| 2 | CSP 的 `font-src`/`style-src` ↔ `layout.tsx` 里字体 `<link>` 的域名 |
| 3 | `globals.css` 的 `html{background}` ↔ `<main>` 的背景类（overscroll 露色）|

## 相关

- **目录结构** → [ARCHITECTURE.md](ARCHITECTURE.md)
- **设计系统/资源约定** → [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)（**agent 的返工重灾区**）
- **事故出处** → [04-reflection/INCIDENTS.md](../04-reflection/INCIDENTS.md)
