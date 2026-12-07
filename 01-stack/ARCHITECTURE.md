# 目录结构 / Architecture

## 全貌

```
<project>/
├─ AGENTS.md              ★ 所有 agent 共用：框架版本断裂点 + 不可违反的规则
├─ CLAUDE.md              ★ Claude Code 用：@AGENTS.md + 项目概要（< 60 行）
├─ .claude/
│  ├─ settings.json       权限 + hooks
│  ├─ hooks/              guard-bash / check-edit（强制执行的规则）
│  ├─ rules/              ui / cms / infra（按 paths 自动加载）
│  ├─ skills/             /scope-check /visual-check /handoff /release-check
│  └─ agents/             live-verifier（实查）
│                         → 原理见 03-harness/
├─ .env.example           build-time / runtime 对照表
├─ next.config.ts         CSP・安全头・redirects
├─ open-next.config.ts    Cloudflare 打包（★ webpack 指定・R2 缓存）
├─ wrangler.jsonc         Worker 名・R2 绑定
├─ .github/workflows/
│  └─ ci.yml              ★ 唯一直接操作生产的代码
├─ docs/
│  ├─ DECISIONS.md        ★ ADR —— 唯一值得提前写的文档
│  └─ HANDOFF.md          会话交接（/handoff 覆盖写，主张必附确认命令）
├─ public/
│  ├─ images/<section>/   照片・光栅图
│  ├─ svg/<section>/      装饰 SVG・背景
│  ├─ icons/              图标
│  └─ fonts/              字体（★ .woff2，别放 .ttf）
├─ scripts/
│  └─ seed-cms.mjs        CMS 灌测试数据（--dry-run 必备）
└─ src/
   ├─ app/                        App Router
   │  ├─ layout.tsx               共通布局・metadata/OGP・字体 <link>
   │  ├─ page.tsx                 首页
   │  ├─ [...slug]/page.tsx       site.ts 的 staticPages 通用路由
   │  ├─ articles/[slug]/         文章详情
   │  ├─ contact/                 表单
   │  ├─ api/inquiry/             邮件发送
   │  ├─ api/revalidate/          CMS Webhook（fail closed）
   │  ├─ sitemap.ts / robots.ts
   │  └─ globals.css              ★ Tailwind v4 token
   ├─ components/
   │  ├─ layout/                  Header / Footer
   │  ├─ sections/                页面的 section（1 功能 = 1 文件）
   │  └─ ui/                      基础组件（Button / Card / Container …）
   ├─ content/
   │  ├─ site.ts                  ★★ 最重要的文件
   │  └─ <topic>.ts               低频内容（不进 CMS，但保留 CMS 的类型 shape）
   └─ lib/
      ├─ page-registry.ts         从 staticPages 解析路径
      └─ cms/                     ★ adapter + wrapper + mock + 类型
```

## 数据流

```
                    ┌─────────────────────────────────────┐
  src/content/site.ts ──→ page-registry ──→ [...slug]/page.tsx
       │ (★单一 source)   └──────────────→ sitemap.ts
       ├──→ navigation（Header）
       └──→ footerColumns（Footer）
                    └─────────────────────────────────────┘

  CMS ──→ lib/cms/client.ts ──→ lib/cms/<endpoint>.ts ──→ 组件
          (adapter: 只有这里)    (wrapper: ?? mock)
             │
             └─ 未配置 → null → wrapper 用 mock   ✅
                取数失败 → **抛**                  ✅ 不要 catch
```

## 关键文件的职责

### `src/content/site.ts` — 最重要
导航链接、静态页清单、站点名/URL/联系方式全部集中在这。**改导航基本只动这里。**
加一个页面 = 改一个数组 → 路由 / 导航 / 底部 / sitemap **同时**接好。

⚠️ 但别让它变成杂物间。上个项目 churn 第 2（9 次），因为无关关注点同居，还藏了一份死了 57 天的数据。→ [W-05](../04-reflection/REWORK.md)

### `src/lib/cms/` — 三层，职责别混
| 层 | 文件 | 职责 |
|----|------|------|
| adapter | `client.ts` | **唯一** import CMS SDK 的地方。原始 → 规范化。**失败就抛** |
| wrapper | `<endpoint>.ts` | `?? mock`（**只在 null=未配置 时**）+ 业务过滤 |
| mock | `mock-*.ts` | 纯数据 |
| 纯函数 | `*-utils.ts` | ★ 无 server import → **客户端组件也能 import** |

★ **`*-utils.ts` 拆出来的理由**：判定/URL 解析这类纯逻辑，如果写在有 server import 的文件里，客户端组件就没法用，只能复制一份 → **两份实现迟早分叉**。

### `src/app/[...slug]/page.tsx`
把 `site.ts` 的 `staticPages` 变成实际路由。加页面不用建文件。

### `docs/DECISIONS.md`（ADR）— 唯一值得提前写的文档
> **动手前唯一值得写的文档是"为什么选 A 不选 B" —— 因为那个信息事后就找不回来了。**

架构/组件/清单这些等东西长出来再写。上个项目脚手架期写了 8 份文档，**39 天后一次性全删** —— 它们描述的是"当时想象中的项目"。→ [W-16](../04-reflection/REWORK.md)

**ADR 要记的**：决策、当时的约束、**被推翻的选项和原因**。最后一项最值钱。

## 资源放置（★ agent 的返工重灾区）

| 种类 | 位置 | 例 |
|------|------|-----|
| 照片・光栅图 | `public/images/<section>/` | `/images/members/members-01.png` |
| 装饰 SVG・背景 | `public/svg/<section>/` | `/svg/members/bg-1.svg` |
| 图标 | `public/icons/` | `/icons/arrow.svg` |
| 字体 | `public/fonts/` | ★ `.woff2` |

⚠️ **踩过的**：
- 照片放进了 svg/ —— **改了两次**（W-08）
- `bg-01` vs `bg-1` 混用 → 引用了不存在的文件 → **背景静默消失，不报错**（W-09）
  → **引用前必须确认实际文件名**
- 一次导入约 50 个资源，**6 天后全删**（含一个 **13.6 MB** 的 PNG，永远留在 git 历史里）（W-17）
  → **设计没 FIX 就别导资源**。按最终显示尺寸导。

## SP / PC 双 JSX 块（结构性陷阱）

很多 section 有完全独立的两套 JSX：
```tsx
<div className="hidden md:flex ...">...</div>   {/* PC */}
<div className="flex md:hidden ...">...</div>   {/* SP */}
```
**改一边忘一边是这个结构的必然产物，不是偶发失误。**

> 首选：**从结构上消灭它**（能用一套响应式就别分两套）。
> 消灭不了（SP/PC 设计差异确实太大）→ **写进 harness 检查清单**。别指望"下次注意"。
> → [P-23](../04-reflection/PRINCIPLES.md#p-23-结构性陷阱要写进检查清单因为它-100-会再犯)

## 复杂插图用 SVG 组件

设计稿里的绝对定位组用 CSS 很难复现 → 直接做成 SVG 组件。
坐标换算：`svg_x = figma_group_x − group_offset_x`
