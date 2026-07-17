# CLAUDE.md（项目模板）

> **用法**：复制到项目根目录，把 `<...>` 和示例值换成真实的。
>
> **原则**：
> 1. **只写"出了这个仓库就不成立"的东西。** 跨项目为真的放全局 `~/.claude/CLAUDE.md`。
> 2. **填表，别写散文。** "注意一下"是无效指令，一张表才是。
> 3. **每条约束都要能直接照做**，不需要推断。

---

```markdown
# CLAUDE.md

本文件为 Claude Code 提供本仓库的工作指引。

@AGENTS.md

## ⚠️ RULE: 改 UI 之前必须先读本节

用任何颜色 / 字体 / 间距 class 之前，先在下表确认正确的类名。
**不存在的类绝对不许用。禁止推测、禁止发明。**

---

## 颜色（Tailwind 类速查）

> 来源：`src/app/globals.css` 的 `@theme inline {}`
> 设计稿调色板：<HEX 列表>

| Tailwind 类 | 实值 | 用途 |
|------------|------|------|
| `text-foreground` / `text-ink` | `#111111` | 正文 |
| `text-ink-soft` | `#333333` | 稍浅 |
| `text-ink-muted` | `#666666` | 辅助 |
| `bg-background` | `#ffffff` | 背景 |
| `text-brand` / `bg-brand` | `#0071eb` | 品牌色 |
| `text-brand-dark` | `#0058b8` | 深 |
| `bg-brand-soft` | `#e8f3ff` | 浅底 |
| `text-accent` / `bg-accent` | `#ff3f31` | 强调 |
| `bg-surface` | `#f4f4f4` | 灰底 |
| `border-line` | `#222222` | 深边框 |
| `border-line-subtle` | `#d9d9d9` | 浅边框 |
| `shadow-card` | `4px 6px 0 0 #000` | 硬阴影 |

**不存在的类（禁止使用）**：`text-primary`, `bg-primary`, `text-dark`, <上个项目的残留类名>

> 表里没有的颜色 → **先加到 `globals.css` 的 `@theme inline` 和本表，再用。**
> 不确定就 grep `@theme inline`。**不许猜。**

---

## 字体

| CSS 变量 / 类 | 字体 | 用途 |
|--------------|------|------|
| `font-sans` / `--font-sans-jp` | <字体栈> | 正文・UI |
| `font-display` / `--font-display` | <字体栈> | 标题・数字・英文 |

### ⚠️ `next/font/google` 绝对不能用
Turbopack 不兼容 → **500**。
- Google Fonts → `layout.tsx` 的 `<head>` 里 `<link>`（已配置）
- 本地字体 → `globals.css` 的 `@font-face`

---

## ★★ 字重：和设计稿完全一致，禁止自行上调

| 设计稿 | Tailwind |
|--------|----------|
| `Regular (400)` | `font-normal` |
| `Medium (500)` | `font-medium` |
| `Bold (700)` | `font-bold` |
| `ExtraBold (800)` | `font-extrabold` |
| `Black (900)` | `font-black` |

- `font-black` **只在设计稿明确标 900 时**使用。**h1 / 大标题也一样** —— 标 700 就是 `font-bold`。
- **字重不明时默认 `font-bold`(700)。禁止自行上调。**

> 「标题粗一点好看」是**你的先验，不是设计**。设计稿标多少就是多少。

---

## 图片・静态资源（`public/`）

**按种类分目录。别混。**

| 种类 | 位置 | 例 |
|------|------|-----|
| 照片・光栅图 (.png/.jpg) | `public/images/<section>/` | `/images/members/members-01.png` |
| 装饰 SVG・背景・矢量 | `public/svg/<section>/` | `/svg/members/bg-1.svg` |
| 图标 | `public/icons/` | `/icons/arrow.svg` |
| 字体 | `public/fonts/` | `.woff2` |

- **命名**：装饰背景 `bg-1.svg`（不补零）／照片 `xxx-01.png`（补零 2 位）。**项目内别混。**
- ⚠️ **引用前必须确认实际文件名**（是 `-1` 还是 `-01`）
  → 引用不存在的文件，**背景静默消失，不报错**
- **照片按显示尺寸导出**（如 `560×800`）。Next/Image 不放大超过原分辨率 → 会糊。

---

## 路由

| 路径 | 文件 |
|------|------|
| `/` | `src/app/page.tsx` |
| `<...>` | `<...>` |

**加页面 = 改 `src/content/site.ts` 的数组** → 路由/导航/底部/sitemap 自动接好。

---

## SP / PC 布局

很多 section 有**完全独立的两套 JSX**：
```tsx
<div className="hidden md:flex ...">...</div>   {/* PC */}
<div className="flex md:hidden ...">...</div>   {/* SP */}
```
**改了一边，必须同时改另一边。**

---

## CMS 的失败设计（★ 别改坏）

```
未配置（本地开发）  → null      → wrapper 用 mock   ✅
取数失败（真坏了）  → **抛异常**                    ✅ 不要 catch
取到 0 条           → []                            ✅ 不是失败，别用 mock 填
```

> ⚠️ **`catch` 后面绝对不许接 fallback。**
> 一行 `catch → return null → ?? mock` 会让**取数失败伪装成"未配置"**，
> 于是生产发假内容而 CI 全绿。**上个项目这样跑了 50 天。**
>
> `?? mock` 本身不是错的 —— **错的是把它放在 `catch` 后面**。

---

## 常见错误

- JSX 里直写 ASCII 的 `"..."` 会解析错误 → 用 `「」` 或 `{'...'}` 转义
- 不用 `next/font/google`（见上）
- Tailwind v4 **不加** `tailwind.config.js` 的自定义 token → 用 `globals.css` 的 `@theme inline {}`
- ⚠️ **本地不要跑 `npm run cf:deploy`** → 会读 `.env.local` 把 `localhost:3000` 烧进 canonical
  **生产部署只有一条路：main push → CI**

---

## 命令

```bash
npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + build（提交前跑这个）
```

<测试运行器的有无>

---

## 变更时检查清单

- [ ] 用颜色类前查过表
- [ ] 用字体类前查过表
- [ ] **字重和设计稿一致 —— 没有自行 +200**
- [ ] SP/PC 两个块都改了
- [ ] 引用的资源文件**实际存在**
- [ ] 没用 `next/font/google`
- [ ] JSX 里没直写 ASCII 的 `"..."`
- [ ] CMS 的 `catch` 后面没接 fallback
```

---

## 为什么模板长这样

| 设计 | 治什么 |
|------|--------|
| **颜色表 + "不存在的类"一节** | agent 用了上个项目的类名（W-07）|
| **字重映射表 + "禁止上调"** | 全站 700 被写成 900（W-06）|
| **资源表 + "引用前确认文件名"** | 放错位置改两次、背景静默消失（W-08/W-09）|
| **SP/PC 一节** | 结构性陷阱，100% 会犯（W-12）|
| **CMS 失败设计一节** | 50 天假内容（R-01）|
| **"本地别 deploy"** | localhost 烧进 canonical（R-05）|

**全是表和禁令，没有"注意一下"** —— 因为"注意一下"对 agent 不构成指令。
