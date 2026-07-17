# 03 — Coding Agent Harness

> **全程 coding agent 开发一个项目**之后，把 agent 的"工作环境"固化下来。
> 上个项目的 UI 返工**几乎全部**来自 harness 没做好。

---

## ★★ 第一原则：分层。全局放"我是谁"，项目放"这是什么"

**上个项目最大的 harness 失败**：

用户级的全局 `~/.claude/CLAUDE.md` 里，装的是**上一个项目**的内容 —— 另一家公司的设计系统、另一套 token 名。**它在每一个项目的上下文里都会被加载。**

于是 agent 用了 `text-<上个项目>-blue` —— **这个类在本项目根本不存在**。

结果本项目的 `CLAUDE.md` 不得不写一节来**对抗全局文件**：
```markdown
**不存在的类（禁止使用）**：`text-<上个项目>-blue`, ...
```

> **一个项目的 harness 要花力气去否定另一个项目的 harness ——**
> **这本身就是设计出问题的信号。**

### 分层规则

| 层 | 文件 | 放什么 | 判据 |
|----|------|--------|------|
| **全局** | `~/.claude/CLAUDE.md` | **我是谁、我怎么工作** | **跨项目为真** |
| **项目** | `<repo>/CLAUDE.md` | **这个项目是什么** | **出了这个仓库就不成立** |
| **框架** | `<repo>/AGENTS.md` | 版本警告 | |
| **记忆** | `~/.claude/projects/<proj>/memory/` | 学到的教训 | 按项目隔离 |

**判据只有一个**：
> **"这句话在我下一个项目里还成立吗？"**
> **成立 → 全局。不成立 → 项目。**

#### ✅ 该在全局的
```markdown
- 我是个人自由职业者，接外包。不是客户/元请的员工。
- 对外沟通和商务判断扔回元请。我只做技术。
- 基础设施的事实必须用 API/CLI 实查，不能读文档。
- 测试失败时先怀疑自己的测试路径。
- Windows 的 Git Bash 传日语给 curl 会乱码 → 用 Node 的 fetch。
```

#### ❌ 绝不能在全局的
```markdown
- ❌ 具体的颜色 token / class 名
- ❌ 项目的目录结构
- ❌ 具体的域名 / 账号 / endpoint
- ❌ "这个项目用 X 框架"
```

> ⚠️ **换项目时，先检查全局 CLAUDE.md 里有没有上个项目的残留。**
> → [04-reflection/CHECKLISTS.md](../04-reflection/CHECKLISTS.md#1-第一行代码之前)

---

## ★ 第二原则：约定必须是一张表，不能是一段话

> **约定不写下来，agent 每次会重新发明一个（而且每次不一样）。**

人有"上次好像是放这儿的"的记忆，**agent 每个 session 都是全新的**。

| ❌ 无效 | ✅ 有效 |
|--------|--------|
| "注意用正确的类名" | "用任何 `text-*` 前先查下表；表里没有就查 `globals.css` 的 `@theme inline`；**都没有就是不存在，不许发明**" |
| "字重要跟设计稿一致" | 一张 `Bold(700) → font-bold` 的映射表 + "**权重不明默认 700，禁止上调**" |
| "资源放对地方" | 一张 `照片 → images/<section>/` 的表 + "**引用前确认实际文件名**" |

**要具体到能直接照做**：一张表，不是一段话。

---

## ★ 第三原则：agent 会"改良"你的设计

> 上个项目：设计稿标 Bold(700)，代码**全站**写成 `font-black`(900)。
> 不是个别地方 —— agent 有"标题应该更粗"的先验，**善意地、一致地、自信地**改良了设计。

**对策不是"注意一下"**，是：
1. 把映射写成**表**
2. 明写**默认值**（"不明时用 700"）
3. 明写**禁止事项**（"**禁止自行上调**"）

→ [P-20](../04-reflection/PRINCIPLES.md#p-20--agent-会改良你的设计而且改得很一致很自信)

---

## 文件

```
<repo>/
├─ CLAUDE.md              ★ 项目级规则（→ 本目录的模板）
├─ AGENTS.md              框架版本警告
└─ .claude/
   ├─ settings.json       权限・hooks
   └─ agents/             子 agent
      ├─ live-verifier.md      ★ 实查生产（不读文档）
      └─ rework-guard.md       ★ "该不该做这个"

~/.claude/
├─ CLAUDE.md              ⚠️ **只放跨项目为真的东西**
└─ projects/<proj>/memory/  项目隔离的记忆
```

| 文件 | 说明 |
|------|------|
| **[CLAUDE.md](CLAUDE.md)** | 项目模板。**填表，别写散文** |
| **[AGENTS.md](AGENTS.md)** | 框架版本警告 |
| [.claude/settings.json](.claude/settings.json) | 权限 |
| ★ [.claude/agents/live-verifier.md](.claude/agents/live-verifier.md) | **实查生产** —— 治重复三次的那个错 |
| ★ [.claude/agents/rework-guard.md](.claude/agents/rework-guard.md) | **该不该做** —— 治返工 |
| [memory/](memory/) | 记忆的写法 + 种子 |

---

## ★ 为什么要 `live-verifier` 这个子 agent

上个项目**同一结构的错误犯了三次** —— 全部是"把文档当现状"：

| # | 判断 | 实际 | 信了什么 |
|---|------|------|---------|
| 1 | "CMS 是真文章" | 生产在发假的 | 打开页面（**读的是缓存**）|
| 2 | "生产 Worker 没建" | 两天前建好了 | 没勾的 checkbox |
| 3 | "域名还没绑" | 两天前绑好了 | 过时的记录 |

**这是 agent 的结构性弱点**：文档在上下文里**触手可及**，实查要跑命令 —— **阻力差导致它默认读文档**。

> **对策：把"实查"变成一个独立的 agent**，它的系统提示里只有一件事：
> **"不许读文档。跑命令。"**

→ [.claude/agents/live-verifier.md](.claude/agents/live-verifier.md)

---

## 记忆（Memory）

上个项目的 memory 是**这次复盘最有价值的素材来源** —— 它记下了当时的痛。

### 什么该记
| 类型 | 记什么 |
|------|--------|
| `feedback` | 用户纠正过我的 → **带 Why** |
| `project` | 从代码/git 里看不出来的项目约束 |
| `user` | 用户是谁、立场、偏好 |
| `reference` | 外部资源的指针 |

### ★ 记忆的铁律：**记不变的东西，不记状态**

```markdown
✅ account id: <id>（不变）
✅ "怎么查 secret：`wrangler secret list --name <project>`"（方法不变）
❌ "secret 已设置完毕"（★ 状态 —— 会腐烂，信了会出事）
```

> **状态一旦写进记忆，就会被当成事实读，然后出事。**
> 上个项目的记忆里明确写着这条铁律 —— **因为它是拿事故换来的。**

→ [memory/README.md](memory/README.md)
