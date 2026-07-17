# web-app-template

> 小型企业官网（コーポレートサイト）的**开发模板 + 流程手册 + agent harness + 事故簿**。
>
> 来源：**第一个完整的网站开发项目（全程 coding agent）**的复盘。
> 约 2 个月 / 33 commits / 日本客户的中小企业官网。
> **所有真实的人名、公司名、域名、密钥、账号已全部移除。经验全部保留。**

---

## 四个部分

| | 是什么 | 什么时候读 |
|---|--------|-----------|
| **[01-stack/](01-stack/)** | 可复用资产・项目结构・技术栈 | 新项目开工时 |
| **[02-playbook/](02-playbook/)** | 接单→开发→发布→交付的完整流程 | **接单当天** |
| **[03-harness/](03-harness/)** | coding agent 的 harness（CLAUDE.md / agent 文件 / memory）| 建项目时 |
| ★ **[04-reflection/](04-reflection/)** | **事故簿・返工目录・原则・检查清单** | **上面三个的"为什么"全在这** |

**建议顺序**：先读 [04-reflection/README.md](04-reflection/README.md)（15 分钟，建立框架）→ 再按需查其余。

---

## 这个项目发生了什么（一屏版）

| | |
|---|---|
| **生产发假内容** | **约 50 天** —— CI 全绿、构建成功、页面 200、内容全假 |
| 一个 22 行 CI 文件 | **3 个发布故障**，平均检测 **25 天** |
| 上线前夜 | **7 小时 46 分内 8 个 commit**，几乎全是"以为早就做完了"的事 |
| 建了又拆的功能 | **建 → 拆 → 重建，12 天** |
| 从没被读过的代码 | 6 套 CMS 数据层（UI 一个没接）|
| 死了 57 天的代码 | 没被引用，**却一直占着待办清单** |
| 6 天后删掉的资源 | 约 50 个（含一个 **13.6 MB** 的 PNG，永远留在 git 历史里）|

---

## ★ 三个核心教训

### 1. 事故的本体不是 bug，是让 bug 隐形的那个机制

50 天的假内容事故，技术上就是**一行 `?? mock`**。它能活 50 天，是因为**四层结构各自独立地把上一层的谎言当成了合法输入**：

```
CMS 报错 → catch 掉返回 null → 上层读成"没配置" → 替换成假数据
        → 假数据构建进页面 → 假页面冻结进缓存
        → ✅CI 绿  ✅构建成功  ✅页面 200  ❌全是假的
```

三次修复**逐层剥开**，每修好一层才露出下一层 —— 因为**每次都在验证"输入对不对"，没有一次在验证"产出物对不对"**。

> **→ 验证产出物，不要验证配置。**
> **→ fallback 是负债，不是韧性。** 分不清"没配置"和"坏了"的 fallback，是生产环境的骗子。

### 2. Coding agent 让"产出"变便宜了，返工没有

所有大块返工都是同一件事的变体：**在信息还没到位时就开始产出**。

| 白做的 | 缺的那个信息 |
|--------|------------|
| 栈选错，一周后整体迁移 | **谁来运维、他们已经在用什么** |
| 功能建了又拆（12 天）| **这个和已有的，本质区别是什么** |
| 6 套数据层没接 UI | **素材什么时候来**（答案：没来）|
| 8 份文档 39 天后全删 | **项目最后长什么样** |
| 50 个资源 6 天后删 | **设计 FIX 了吗** |

产出便宜 → "先做了再说"的诱惑变大 → 但**返工成本一点没降**，而且多了一项：
**你得先读懂那些白做的代码，才能删掉它。**

### 3. agent 的错和人的错不一样

**普通团队不会犯，agent 会**：
- **字重被集体"改良" +200** —— agent 有"标题该更粗"的先验，改得很一致、很自信
- **用了不存在的 class 名** —— 因为**全局 harness 里装的是上一个项目的内容**
- **资源放错、文件名 `-1`/`-01` 混用** → 背景静默消失

共同点：**agent 每个 session 都是全新的，没有"上次好像是放这儿的"的记忆。**

> **→ 所有约定必须外化成文件，而且要具体到能直接照做（一张表，不是一段话）。**
> **→ 全局 harness 放"我是谁"，项目 harness 放"这是什么"。绝不混。**

---

## 快速上手（新项目）

```bash
# 1. 先读（15 分钟）
04-reflection/README.md

# 2. ★ 接单当天 —— 全模板 ROI 最高的一页
02-playbook/01-intake-contract.md
#    尤其是这四问（决定技术栈的是它们，不是"什么技术更好"）：
#    - 交付后谁运维？他们手上有哪些账号？
#    - 同一客户/元请有没有既存项目？用什么栈？→ 对齐它
#    - 账号归谁？（推荐：客户名义 + 我方受邀）
#    - 域名/邮件现在在哪？→ 换 DNS 会不会搞挂邮件？

# 3. 建项目
npx create-next-app@latest <project> --ts --tailwind --app
cp -r 01-stack/starter/* <project>/
cp 03-harness/CLAUDE.md 03-harness/AGENTS.md <project>/
cp -r 03-harness/.claude <project>/
grep -rn "PROJECT_NAME\|SITE_NAME\|example.com" <project>/    # 全部替换

# 4. ⚠️ 检查全局 CLAUDE.md 里没有上个项目的残留
cat ~/.claude/CLAUDE.md

# 5. 建 Notion hub
02-playbook/templates/notion-project-hub.md

# 6. 干活时
04-reflection/CHECKLISTS.md
```

---

## 技术栈

Next.js 16（App Router）/ React 19 / TypeScript / Tailwind v4 /
托管型 CMS / Resend / Cloudflare Workers（OpenNext）+ R2

**⚠️ 四个"不知道就一定踩"的坑** → [01-stack/README.md](01-stack/README.md#-四个必须知道否则一定踩的坑)

1. `wrangler deploy` **≠** `opennextjs-cloudflare deploy`（→ 50 天假内容）
2. 打 Cloudflare 包**必须** `next build --webpack`（→ 全路由 500）
3. `next/font/google` 会 500（→ 用 `<link>`）
4. `incrementalCache: "dummy"` 撞 CPU 上限（→ 用 R2）

**这套栈不适合**：登录/权限、全文搜索、电商（→ 上 Shopify）、
**客户的运维方只会 FTP/PHP 虚拟主机** ← ★ Day 0 就要确认

---

## 目录

```
01-stack/
  README.md              栈选型・四个必踩的坑・两个最值得抄的设计
  ARCHITECTURE.md        目录结构・数据流・关键文件职责
  DESIGN-SYSTEM.md       ★ agent 返工重灾区：token/字重/资源约定
  starter/               ★ 可直接复制的骨架（每条注释都是一次事故）
02-playbook/
  01-intake-contract.md  ★ 接单当天。ROI 最高
  02-project-hub.md      Notion hub・沟通记录（★ 记意图，不记现状）
  03-dev-workflow.md     开发流程・三道闸
  04-release-runbook.md  ★ DNS/域名/邮件切换（含邮件地雷）
  05-client-comms.md     立场管理・范围超出・报价
  templates/             Notion hub 模板
03-harness/
  README.md              ★ 分层原则
  CLAUDE.md / AGENTS.md  模板
  .claude/agents/        live-verifier（实查）/ rework-guard（该不该做）
  memory/                记忆的写法 + 种子
04-reflection/
  README.md              ★ 先读这个
  INCIDENTS.md           事故簿（做错了）
  REWORK.md              返工目录（白做了）
  PRINCIPLES.md          原则（带出处）
  CHECKLISTS.md          可执行清单
```

---

## 如果只带走三条

1. **fallback 是负债** —— 分不清"没配置"和"坏了"的 fallback，是生产环境的骗子。**宁可红，不可假。**
2. **不要在信息没到位时开始产出** —— agent 让产出变便宜了，返工没有。
3. **全局 harness 不放项目内容** —— 否则每个新项目都从"对抗上个项目"开始。
