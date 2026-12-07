# web-app-template

日本中小企业官网（コーポレートサイト）的开发模板：可运行的 Next.js 骨架、coding agent 工作环境、接单到交付的流程手册，以及一次完整项目的事故复盘。

本模板来自一个**全程由 coding agent 开发**的真实官网项目（约 2 个月、33 commits）的复盘。所有客户名、域名、密钥、账号均已移除，经验全部保留。代码和配置里的注释，大多是一次真实事故的记录。

---

## 包含什么

| 目录 | 内容 | 什么时候用 |
|------|------|-----------|
| [`01-stack/`](01-stack/) | 技术栈说明和 **`starter/`**：一个可直接运行的 JP 官网骨架（27 页），自带 agent harness | 新项目开工 |
| [`02-playbook/`](02-playbook/) | 接单・合同 → 开发 → 发布（DNS / 邮件切换）→ 交付的流程 | 接单当天起 |
| [`03-harness/`](03-harness/) | agent 工作环境的设计原理：分层、rules / skills / hooks / 子 agent 各放什么 | 改 harness 前 |
| [`04-reflection/`](04-reflection/) | 事故簿、返工目录、原则、检查清单 | 先读这里 |

## 技术栈

Next.js 16.5（App Router）· React 19.3 · TypeScript 6.0 · Tailwind CSS 4.3 · 托管型 CMS（microCMS）· Resend · Cloudflare Workers（OpenNext）+ R2 · Node.js 24

客户只能提供静态托管（研究机构自有服务器、FTP 虚拟主机等）时，按 [`01-stack/STATIC-EXPORT.md`](01-stack/STATIC-EXPORT.md) 改成纯静态输出。

## 快速开始

```bash
# 0. 接单当天先读这一页（决定技术栈的是运维方和账号归属，不是技术偏好）
open 02-playbook/01-intake-contract.md

# 1. 复制 starter（含 .claude/ .github/ 等隐藏文件）
cp -a 01-stack/starter/. ../<project>/
cd ../<project> && npm install && npm run check

# 2. 替换占位
grep -rn "PROJECT_NAME\|SITE_NAME\|example.com\|<案件名>" .

# 3. 填写 CLAUDE.md 的项目概要，检查全局设置里没有上个项目的残留
cat ~/.claude/CLAUDE.md

# 4. 在 Claude Code 里体检一次 harness
claude   # 然后输入 /doctor prompt-audit
```

## 用 Claude Code 开发时的工作方式

starter 自带的 harness 按官方推荐的分工组织（原理见 [`03-harness/README.md`](03-harness/README.md)）：

| 需要 | 用什么 |
|------|--------|
| 每次会话都要知道的事实（命令、目录、完成的定义） | `CLAUDE.md`（< 60 行）+ `AGENTS.md`（与 Codex 等共用） |
| 只在改某类文件时需要的规则（类名・字重・资源、CMS 失败设计、CI） | `.claude/rules/`（按 `paths` 自动加载） |
| 必须每次成立的规则（禁止本地 deploy、禁止 `next/font/google`、资源路径必须存在） | hooks + ESLint（强制，不靠模型自觉） |
| 动手前判断该不该做 | `/scope-check` |
| UI 改完后实际看 PC / SP | `/visual-check`（Claude in Chrome 或 Playwright） |
| 会话结束或交给别人 | `/handoff` → `docs/HANDOFF.md` |
| 上线前点检（提前一周） | `/release-check` |
| 基础设施的真实状态 | `live-verifier` 子 agent（只跑命令，不读文档） |
| 代码审查 | 内置 `/code-review`、`/security-review`、`/simplify` |

## 三条核心教训

1. **Fallback 是负债。** 分不清"没配置"和"坏了"的 fallback，让生产环境发了约 50 天假内容，而 CI 全程是绿的。验证产出物，不要验证配置。
2. **信息没到位就不要开始产出。** agent 让写代码变便宜了，返工没有：建了又拆的功能、从未接上 UI 的数据层、6 天后删掉的资源，都是同一件事。
3. **约定必须外化，能强制的就强制。** agent 每个会话都是全新的；写在提示里的"不要做 X"是请求，hook 和 lint 才是保证。

详细经过和数据见 [`04-reflection/README.md`](04-reflection/README.md)（15 分钟）。

## 目录

```
01-stack/
  README.md            选型、必踩的坑、最值得抄的两个设计
  ARCHITECTURE.md      目录结构、数据流、关键文件职责
  COMPONENTS.md        starter 的组件目录
  DESIGN-SYSTEM.md     token / 字重 / 资源约定
  STATIC-EXPORT.md     纯静态托管的改法
  starter/             可运行骨架 + CLAUDE.md / AGENTS.md / .claude/
02-playbook/           接单 → 开发 → 发布 → 交付
03-harness/            agent harness 的设计原理
04-reflection/         INCIDENTS / REWORK / PRINCIPLES / CHECKLISTS
```

## 维护

- 依赖升级后跑 `npm run check` 和 `npm run cf:build`（需先把 `wrangler.jsonc` 的 `PROJECT_NAME` 换成小写名），两者都要通过。
- 新踩的框架断裂点立刻加进 `starter/AGENTS.md`。
- 每季度或 Claude Code 大版本更新后，在 starter 里跑一次 `/doctor prompt-audit`。

最后更新：2026-12（依赖升级、harness 对齐 Claude Code 当前机制、README 重写）。
