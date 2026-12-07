# 03 — 开发流程

> 从设计到交付的实际流程。**全程 coding agent** 的前提下写的。

---

## 全景

```
Day 0  接单 ─→ 提问清单 ─→ ADR 第一条 ─→ Notion hub
   ↓                            (01-intake-contract.md)
   ├─ ⛔ 设计没 FIX → **别导资源、别写 UI**
   └─ ⛔ 素材没到 → **只留接口签名，别写实现**
   ↓
实现  Figma Dev Mode + MCP ─→ agent 实现 ─→ npm run check ─→ PR
   ↓
QA    自查 ─→ 客户确认1 ─→ 修改1 ─→ 确认2 ─→ 修改2 ─→ 交付
   ↓                    ★ 超出 = 追加报价（当场提，别等交付后）
发布  上线前清单（★ 提前一周）─→ DNS/NS 切换 ─→ 实查验证
```

---

## ★ 开工前的三道闸

**这三道闸能挡掉上个项目绝大部分的返工。**

| 闸 | 没过就 | 因为 |
|----|-------|------|
| **设计 FIX 了吗？** | **别导资源、别写 UI** | 约 50 个资源 6 天后全删（含 13.6 MB PNG）|
| **素材/文案到了吗？** | **只留接口签名 + TODO** | 6 套 CMS 数据层建完，UI 一个没接，素材至今没来 |
| **这个"功能 X"和已有的 Y 有本质区别吗？** | **先问清楚再动手** | News endpoint 建 → 拆 → 重建，12 天 |

> **Coding agent 让"产出"变得极其便宜，于是"先做了再说"的诱惑变得极大。**
> **但返工的成本一点没变便宜** —— 而且多了一项：**你得先读懂那些白做的代码才能删掉它。**
> → [P-15](../04-reflection/PRINCIPLES.md#p-15--不要在信息还没到位时开始产出)

---

## 设计 → 代码（Figma + MCP）

**上个项目实际用的流程**：
```
Figma Dev Mode → Claude Code + Figma MCP → 取参数/色值 → React(TS) 化
```
**不用** Anima 之类的 Figma-to-code。独自 UI 多、没用栅格系统的设计，自动转换的产物反而更难维护。

### ★ 让设计侧做组件化（Master/Instance）

上个项目的教训：**同一个按钮/卡片在多个页面重复出现，但 Figma 里不是组件** → 每处单独实现 → 改一次要改 N 处。

**动手前请设计侧把这些做成 Master Component**：
- 按钮（各变体 × 尺寸 × 阴影）
- 卡片（**内部按钮 + 外层容器都要**）
- 跨页复用的模块（文章卡等）

> **Figma 侧的组件化 = 代码侧的组件化。** 设计稿是散的，代码就会是散的。

### 给 agent 的规则（→ starter 的 `.claude/rules/ui.md`，改 UI 文件时自动加载）
- **色/字体类名用之前查 `globals.css` 的 `@theme inline`**（→ [01-stack/DESIGN-SYSTEM.md](../01-stack/DESIGN-SYSTEM.md)）
- **字重和设计稿完全一致 —— 禁止 +200**（`check-edit` hook 会对 `font-black` 发出提示）
- **SP/PC 两个块都改**
- **引用资源前确认实际文件名**（`check-edit` hook 会检查 `public/` 下是否存在）
- 改完用 `/visual-check` 实际截 PC/SP 两张图，和设计稿对照

---

## 实现

### 提交前
```bash
npm run check      # lint + typecheck + build（和 CI 一样的三件）
```
然后在 Claude Code 里跑内置的 `/code-review`（PR 前）。会话结束或换人前跑 `/handoff`，把"现在到哪、下一步、未确认什么"写进 `docs/HANDOFF.md`。

### 分支
- 小项目：`main` 直推也行
- **但生产部署只能有一条路径**：`main` push → CI → 生产
- ⚠️ **本地不要 `npm run cf:deploy`** —— 会读 `.env.local` 把 `localhost:3000` 烧进 canonical（实际发生过）。starter 的 `guard-bash` hook 会直接拦下

### commit message
写**为什么**，不只写**改了什么**。上个项目最有价值的两个 commit，body 里详细写了事故的成因 —— **那是事后唯一能找回原因的地方**。

⚠️ **Windows/PowerShell 注意**：here-string 的 `@'...'@` 会漏进 `git commit -m` → 上个项目**最重要的两个 commit 的标题都被 `@` 污染了**（以后搜不到）。多行 message 用 heredoc 或文件。

---

## QA

### ★ 修改轮数是合同护栏 —— 真的去用

```
实现 → 确认1 → 修改1 → 确认2 → 修改2 → 交付
```
上个项目：**QA 34 件（高优 17）** —— 远超两轮。
**做对的事**：以合同为据提追加报价 → 获同意。

**但有个前提**：**在超出的当下就提**，不是交付后才提。

### ⚠️ 上游延迟会变成返工，不是变成延期

上个项目：设计 FIX 晚 2 天 → **客户确认期和 QA 期重叠** → 34 件一次性涌出。

**设计晚 2 天，不会让 release 晚 2 天 —— 会让 QA 和确认挤在一起，然后以"修改件数"的形式爆出来。**

→ 上游延迟的当下就**重新排后面的日程**，别硬扛。依据："资料提供延迟不属于受托方责任"。

### 自查的重点（agent 看不出来的）

代码 review 看结构，**看不出"这个电话号码是隔壁店的"**。
- [ ] **结构相似的批量页面 —— 内容层面单独 diff**（上个项目：某店的地址电话是另一家的复制粘贴）
- [ ] 外部链接**实际打得开**（上个项目：指向了非公开的编辑页 URL）
- [ ] 没有 `href="#"` 的占位
- [ ] 375px 不横向滚动

---

## 发布

→ **[04-release-runbook.md](04-release-runbook.md)**

### ★ 上线前清单要**提前一周**跑

> 上个项目：**上线前夜 7 小时 46 分内 8 个 commit**，几乎全是"以为早就做完了"的事。
> **提前一周跑，其中 6 个会提前一周暴露。**

→ [04-reflection/CHECKLISTS.md](../04-reflection/CHECKLISTS.md#4-上线前release-前一周不是前一夜)

---

## 交付后

### 运维讲解会（30 分钟就够）
上个项目做过一次，**有效**。要讲的：
1. **内容的三种归属**：
   - 🟢 CMS（客户自己能改）
   - 🟡 JSON/TS 文件（GitHub UI 上能直接改）
   - 🔴 代码硬编码（要工程师/agent）
2. **`docs/` 的用法**（人和 agent 都能读）
3. **部署流程**（★ 说清楚"什么操作 = 生产反映"）
4. CMS 的现状和**限制**（能做什么、不能做什么）

⚠️ **录像。** 讲完就忘。

### 追加对应
- **先看合同的"范围外"**
- 追加 = **另行报价**（依据："追加变更需书面同意"）
- **别顺手做** —— 顺手做一次，就变成了默认预期

---

## 相关
- 接单/合同 → [01-intake-contract.md](01-intake-contract.md)
- Notion hub → [02-project-hub.md](02-project-hub.md)
- 发布手册 → [04-release-runbook.md](04-release-runbook.md)
- 立场管理 → [05-client-comms.md](05-client-comms.md)
- **为什么这些规则存在** → [04-reflection/](../04-reflection/)
