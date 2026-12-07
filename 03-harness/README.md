# 03 — Coding Agent Harness

本目录说明 `01-stack/starter/` 里那套 agent 工作环境（`CLAUDE.md`、`AGENTS.md`、`.claude/`）**为什么长这样**。
可直接复制的文件都在 starter 里，复制 starter 就自带 harness；这里只放原理和取舍。

> 2026-12 改版：对齐 Claude Code 当前的官方机制（path-scoped rules、skills、hooks、auto memory、`/doctor prompt-audit`），
> 把原来写在 CLAUDE.md 里的长篇规则拆到各自该在的位置，并删掉已经成为内置能力的部分。改动对照见文末。

---

## 1. 原则（不随工具变化）

| 原则 | 含义 | 出处 |
|------|------|------|
| **分层** | 全局放"我是谁、我怎么工作"，项目放"这个项目是什么"。判据：这句话在下一个项目还成立吗？ | 上个项目全局 CLAUDE.md 残留了别家的 token 名，agent 用了不存在的类（W-07） |
| **约定写成表** | "注意一下"对 agent 不构成指令。要具体到能直接照做：映射表 + 默认值 + 禁止项 | 全站 700 被"改良"成 900（W-06） |
| **能强制的就强制** | CLAUDE.md 里的"不要做 X"只是请求。必须每次成立的规则放进 hook、lint 或权限 | 官方建议；上个项目 deploy 事故两次 |
| **实查优先于文档** | 基础设施状态只从运行中的系统取得，文档是意图不是现状 | 三次同构错误（V-01） |
| **记不变的，不记状态** | 记忆和交接记录里写标识符和查法，不写"已完成" | 记忆里"已设置"导致误判 |

## 2. 机制对照：什么放哪里

| 机制 | 何时加载 | 在 starter 里放了什么 | 为什么放这里 |
|------|---------|----------------------|-------------|
| `AGENTS.md` | 每次会话（CLAUDE.md 通过 `@AGENTS.md` 引入） | 框架版本断裂点、6 条不可违反的规则、命令 | Claude Code 和 Codex 等其他 agent 共用同一份，不必写两遍 |
| `CLAUDE.md` | 每次会话 | 项目概要、目录、作业规则、完成的定义（< 60 行） | 官方建议 200 行以内；只放每次都需要的事实 |
| `.claude/rules/*.md` | 打开匹配 `paths` 的文件时 | `ui.md`（类名・字重・资源表）、`cms.md`（失败分类）、`infra.md`（CI・密钥） | 只在相关时进上下文，不挤占 CLAUDE.md |
| `.claude/skills/` | 描述常驻，正文在调用时加载 | `/scope-check` `/visual-check` `/handoff` `/release-check` | 需要推理的多步流程。有副作用或只该人触发的设 `disable-model-invocation: true` |
| `.claude/agents/` | 被调用时，独立上下文 | `live-verifier`（只跑命令、不读文档） | 需要隔离：它的系统提示里只有"实查"这一件事，不会被上下文里的文档带偏 |
| hooks（`settings.json`） | 生命周期事件，确定性执行 | `guard-bash.mjs`（挡本地 deploy / 素 `wrangler deploy` / force push）、`check-edit.mjs`（编辑后查 `next/font/google`、catch 后 fallback、`font-black`、不存在的资源路径） | 这些是"每次必须成立"的规则，不能交给模型判断。用 Node 写，Windows 也能跑 |
| ESLint | `npm run check` 和 CI | `no-restricted-imports: next/font/google` | 在 CI 里也挡得住，不依赖 agent |
| `docs/DECISIONS.md` | 按需 | 设计判断（为什么） | 唯一值得提前写的文档 |
| `docs/HANDOFF.md` | 按需，`/handoff` 覆盖写 | 现在到哪、下一步、等什么、未确认什么 | 会话之间的交接。每条主张都附确认命令，防止旧状态被当事实 |
| auto memory | 每次会话（`MEMORY.md` 前 200 行） | 不预置 | 内置功能，按机器保存、不随仓库走。团队共享的规则不能依赖它 |

## 3. 已经是内置能力、因此删掉或改用的部分

| 以前 | 现在 | 理由 |
|------|------|------|
| 手写 memory 种子（`memory/` 下 5 个文件） | 内容拆进 `AGENTS.md`、`rules/infra.md`、hook；记忆交给内置 auto memory | auto memory 是机器本地的，换电脑、云端会话、Codex 都读不到；需要共享的规则必须进仓库 |
| `rework-guard` 子 agent | `/scope-check` skill | 判断"该不该做"需要看主对话的上下文，并且希望人能看到每一步；子 agent 只回一段摘要，不适合 |
| CLAUDE.md 里的"本地别 deploy""别用 next/font" | hook + ESLint | 写在提示里是请求，hook 和 lint 是强制 |
| CLAUDE.md 186 行（含颜色实值表） | CLAUDE.md < 60 行 + path-scoped rules；颜色以 `globals.css` 的 `@theme inline` 注释为唯一真源 | 实值表会和 CSS 分叉（旧模板的 `shadow-card` 就已经不一致） |
| 自查 UI 靠人 | `/visual-check`：用 Claude in Chrome 或 Playwright 实际截 PC/SP 两张图 | 浏览器操作已是内置能力；"build 通过"不能证明"看起来对" |
| 自己写 review 子 agent | 内置 `/code-review`、`/security-review`、`/simplify` | 官方已提供，不必维护自己的版本 |
| 定期人工检查 harness 是否过时 | `/doctor prompt-audit` | 官方工具会找出过时的指令、不存在的文件引用、互相矛盾的规则 |

## 4. 全局 `~/.claude/CLAUDE.md` 应该长什么样

只放跨项目为真的东西，例如：

```markdown
- 我是个人自由职业者，接外包。对外沟通和商务判断交给元请，我负责技术。
- 基础设施的事实必须用 API/CLI 实查，不读文档。
- 测试失败时先怀疑自己的测试路径。
- Windows 的 Git Bash 把日语传给 curl 会乱码 → 用 Node 的 fetch。
```

绝不放：具体的颜色 token / class 名、项目目录结构、域名 / 账号 / endpoint、"这个项目用 X 框架"。
换项目时先 `cat ~/.claude/CLAUDE.md` 确认没有上个项目的残留。

## 5. 维护

- 同一个错误 agent 犯第二次 → 写进 `CLAUDE.md` 或对应的 `rules/`。
- 能用代码判定的规则 → 改成 hook 或 lint，然后从提示里删掉。
- 第三次手动贴同一段流程 → 做成 skill。
- 每次大版本升级或每季度一次：在项目里跑 `/doctor prompt-audit`，再跑 `npm run check` 和 `/visual-check`。
- 多个项目要共用同一套 skills/hooks 时，再考虑打包成 plugin。现在一个 starter 复制即可，不必提前做。

## 文件

```
01-stack/starter/
├─ AGENTS.md                  所有 agent 共用：版本断裂点 + 不可违反的规则
├─ CLAUDE.md                  Claude Code 用：@AGENTS.md + 项目概要
├─ docs/DECISIONS.md          设计判断（ADR）
├─ docs/HANDOFF.md            会话交接（/handoff 覆盖写）
└─ .claude/
   ├─ settings.json           权限 + hooks
   ├─ hooks/                  guard-bash.mjs / check-edit.mjs
   ├─ rules/                  ui.md / cms.md / infra.md（paths 限定）
   ├─ skills/                 scope-check / visual-check / handoff / release-check
   └─ agents/live-verifier.md 实查专员
03-harness/
├─ README.md                  本文件
└─ memory/README.md           记忆的写法（auto memory 时代的取舍）
```
