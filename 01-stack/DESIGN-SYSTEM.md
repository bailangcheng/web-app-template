# 设计系统 / Design System

> **这一页是 agent 返工的重灾区。** 上个项目的 UI 返工，几乎全部来自这里的三件事：
> 猜类名、擅自加字重、资源放错。
>
> ⚠️ **这一页的内容要复制进项目的 `CLAUDE.md`** —— agent 每个 session 都是全新的，
> 不会记得"上次好像是这样的"。[starter/.claude/rules/ui.md](starter/.claude/rules/ui.md) 是现成的规则文件。

---

## ★ 核心原则：**约定必须是一张表，不能是一段话**

> **约定不写下来，agent 每次会重新发明一个（而且每次不一样）。**
> → [P-22](../04-reflection/PRINCIPLES.md#p-22-约定不写下来agent-每次会重新发明一个而且每次不一样)

"注意用正确的类名" ← **无效**（没有可执行的判据）
"用任何 `text-*` 前，先在下表确认；表里没有就去 `globals.css` 的 `@theme inline` 查；**都没有就是不存在，不许发明**" ← **有效**

---

## Tailwind v4：token 写在 CSS 里

**不需要 `tailwind.config.js`。** token 定义在 `globals.css` 的 `@theme inline {}`。

### 两层结构（★ 别全输出）

```css
:root {
  --color-brand: #0071eb;          /* 生的值 = 设计的 source of truth */
  --space-page-x: clamp(...);      /* 内部专用，不生成 class */
}

@theme inline {
  --color-brand: var(--color-brand);   /* text-brand / bg-brand ← 生成 class */
  --font-sans: var(--font-sans-jp);    /* font-sans */
}
```

**为什么不把 `--space-*` / `--radius-*` / `--font-size-*` 放进 `@theme`**：
放进去会**覆盖 Tailwind 的标准 scale**（`p-4` / `rounded-lg` / `text-sm` 就没了）。
只输出真正要当 class 用的。

### ★ 每行末尾写上生成的类名

```css
--color-brand-soft: var(--color-brand-soft);  /* bg-brand-soft */
```
**这一个小习惯直接消灭了"猜类名"** —— agent 读这个文件就知道确切的类名，不用推断。

---

## 颜色表（→ 复制进项目 CLAUDE.md）

> 项目里把这张表填成真实值。**`@theme inline` 里没有的，就是不存在。**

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

### ⚠️ 必须写一节「不存在的类」

```markdown
**不存在的类（禁止使用）**：`text-<上个项目>-blue`, `text-dark`, `text-primary`, `bg-primary`
```

**为什么需要这一节**：上个项目 agent 用了 `text-<另一家公司>-blue` —— 这个类在本项目根本不存在。
**根因不在项目里**：全局 `~/.claude/CLAUDE.md` 装的是**上一个项目**的内容，在每个项目里都会加载。

**一个项目的 harness 要花力气去否定另一个项目的 harness —— 这本身就是设计出问题的信号。**
→ 治本方案是 harness 分层（[03-harness/README.md](../03-harness/README.md)）；这一节是治标。
→ [W-07](../04-reflection/REWORK.md) / [P-21](../04-reflection/PRINCIPLES.md#p-21--全局-harness-里放项目内容会污染之后的每一个项目)

---

## ★★ 字重：和设计稿完全一致，禁止自行上调

> **上个项目最典型的 agent 返工**：设计稿标 Bold(700)，代码里**全站**写成 `font-black`(900)。
> 不是个别地方 —— agent 有"标题应该更粗"的先验，于是**善意地、一致地、自信地**改良了设计。

| 设计稿 | Tailwind |
|--------|----------|
| `Regular (400)` | `font-normal` |
| `Medium (500)` | `font-medium` |
| `Bold (700)` | `font-bold` |
| `ExtraBold (800)` | `font-extrabold` |
| `Black (900)` | `font-black` |

**规则（原文抄进 CLAUDE.md）**：
> - `font-black` **只在设计稿明确标 900 时**使用。**h1 / 大标题也一样** —— 标 700 就是 `font-bold`。
> - 字重不明时默认 `font-bold`(700)。**禁止自行上调。**

> **对策不是"注意一下"，是把映射写成表 + 明写默认值 + 明写禁止事项。**
> → [P-20](../04-reflection/PRINCIPLES.md#p-20--agent-会改良你的设计而且改得很一致很自信)

---

## 字体

| CSS 变量 / 类 | 用途 |
|--------------|------|
| `font-sans` / `--font-sans-jp` | 正文・UI |
| `font-display` / `--font-display` | 标题・数字・英文 |

### ⚠️ `next/font/google` 绝对不能用
Turbopack 不兼容 → **500**。
- Google Fonts → `layout.tsx` 的 `<head>` 里 `<link>`
- 本地字体 → `globals.css` 的 `@font-face`
→ [B-02](../04-reflection/INCIDENTS.md#b-02-nextfontgoogle-和-turbopack-不兼容--500)

### ⚠️ 字体转 `.woff2` 再放
上个项目 12 个 `.ttf` 直接放进去了 = 明确的无谓体积。

### ⚠️ `<link>` 的域名要和 CSP 的 `font-src`/`style-src` 一致
改一边就坏，**而且不报错**。

---

## 设计稿的像素值直接用 arbitrary value

```tsx
<div className="w-[520px] gap-[80px]">
```
小型官网不值得为每个值造 token。**能对上设计稿最重要。**

---

## Tailwind v4 迁移必踩

```css
/* v4 的 preflight 把 <button> 的 cursor 重置成 default */
button:not(:disabled),
[role="button"]:not(:disabled) { cursor: pointer; }
```
**从 v3 迁移的话 100% 会踩**（"按钮没有手型指针"）。

```css
/* 滚动条出现/消失导致宽度抖动 → 折行位置变化 */
html { scrollbar-gutter: stable; }
```
没有它：筛选结果数变化 → 页面高度变 → 滚动条出入 → 经由 `100vw` 的 padding 宽度抖 ~15px → **标签折行位置在"全部"和"筛选后"不一样**。原因极难定位。

---

## 无障碍

```css
:focus-visible { outline: 2px solid var(--color-brand); outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) { /* 动画全停 */ }
```

⚠️ **加了动画就必须在 `prefers-reduced-motion` 里全部关掉 —— 是"全部"。**
上个项目两个 marquee 只关了一个（**这是个真 a11y bug，写这份模板重读代码时才发现**）。

---

## 资源放置

| 种类 | 位置 |
|------|------|
| 照片・光栅图 | `public/images/<section>/` |
| 装饰 SVG・背景 | `public/svg/<section>/` |
| 图标 | `public/icons/` |
| 字体 | `public/fonts/`（`.woff2`）|

- **命名统一**：装饰背景 `bg-1.svg` / `bg-2.svg`（不补零）。照片 `xxx-01.png`（补零两位）。**一个项目内别混。**
- ⚠️ **引用前确认实际文件名**（是 `-1` 还是 `-01`）→ 引用不存在的文件，**背景静默消失，不报错**
- **照片按显示尺寸导**（如 `560×800`）。Next/Image 不会放大超过原分辨率 → 会糊。Retina 就导 2 倍。
- ⚠️ **设计没 FIX 就别批量导资源** —— 上个项目导了约 50 个，6 天后全删，含 13.6 MB 的 PNG

---

## 检查清单（→ 抄进项目 CLAUDE.md）

- [ ] 用颜色类前，查过表了
- [ ] 用字体类前，查过表了
- [ ] **字重和设计稿一致 —— 没有自行 +200**
- [ ] SP / PC 两个块都改了
- [ ] 引用的资源文件**实际存在**（`-1` 还是 `-01`）
- [ ] 没用 `next/font/google`
- [ ] JSX 里没直写 ASCII 的 `"..."`（用 `「」` 或 `{'...'}` 转义）
