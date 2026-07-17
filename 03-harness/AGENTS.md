# AGENTS.md（模板）

> **用途**：对抗模型的**过时训练数据**。
> 前沿框架的迭代速度快过模型的知识截止 —— agent 会**非常自信地**写出上个大版本的代码。

---

```markdown
# This is NOT the <Framework> you know

This version has breaking changes — APIs, conventions, and file structure may all
differ from your training data. **Read the relevant guide in `node_modules/<pkg>/dist/docs/`
before writing any code that touches routing, middleware, config, or font loading.**
Heed deprecation notices.

Known breaking changes in this version:
- `middleware.ts` → `proxy.ts`（函数名也从 `middleware` 改成 `proxy`）
- `next build` 默认走 Turbopack（⚠️ 部署适配层可能不兼容 → 见 `open-next.config.ts`）
- `next/font/google` 与 Turbopack 不兼容 → **500**。用 `<head>` 的 `<link>`
- Tailwind v4：**不需要** `tailwind.config.js`。token 写在 `globals.css` 的 `@theme inline {}`
- Tailwind v4 的 preflight 把 `<button>` 的 cursor 重置成 default
```

---

## 为什么这个文件有效

这么短的一个文件，**实际挡住了好几类错误**。它做的事很简单：

1. **告诉 agent 它的先验是过时的**（"This is NOT the X you know"）
2. **给出一个可执行的替代动作**（"读 `node_modules/<pkg>/dist/docs/`"）
3. **列出已知的具体断裂点**（不是"可能有变化"）

> ⚠️ 第 3 条最重要。**"注意可能有 breaking change" 是无效的** ——
> agent 没法据此判断"哪句代码要小心"。列出具体项才有用。

## 维护

- **踩到新的 breaking change → 立刻加进列表。** 这个文件是**活的**。
- 大版本升级时**必须重读**：
  - [ ] 部署适配层还兼容吗？（★ 上个项目：Next 16 默认 Turbopack → OpenNext 全路由 500）
  - [ ] 有没有 API 改名/删除？
  - [ ] 默认值变了吗？

> **主框架的默认值变更，会击穿它下游的所有适配层。**
> → [B-01](../04-reflection/INCIDENTS.md#b-01-框架默认打包器换了部署适配层跑不了)

## ⚠️ 这不能替代实测

上个项目的这个文件里写着"`next/font` 不能用（Turbopack 不兼容）"——
**这条是上上个项目踩出来的，写进了那个项目的文档**。

但**教训没有跨项目的载体**，所以在新项目里**又踩了一次**，才又写进新的 AGENTS.md。

> **这个模板存在的理由之一：让教训有一个跨项目的家。**
> → [B-02](../04-reflection/INCIDENTS.md#b-02-nextfontgoogle-和-turbopack-不兼容--500)
