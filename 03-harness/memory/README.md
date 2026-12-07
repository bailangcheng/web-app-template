# Memory

> **2026-12 改版说明**
>
> Claude Code 现在内置 auto memory：Claude 会自己把纠正、偏好、项目背景写进
> `~/.claude/projects/<project>/memory/`（`MEMORY.md` 索引 + 每条一个文件，会话开始时加载索引前 200 行）。
> 四种类型（user / feedback / project / reference）和本文的格式基本一致，所以**不再需要手工预置记忆文件**。
>
> 但 auto memory 是**机器本地**的：换电脑、云端会话、Codex、协作者都读不到。
> 因此旧版的"种子记忆"已按下表搬进仓库，本文其余部分保留为"怎么写一条好记忆"的参考。
>
> | 旧种子 | 现在在哪 |
> |--------|---------|
> | `feedback-verify-infra-live` | `AGENTS.md` 规则 2 + `live-verifier` 子 agent |
> | `project-two-key-locations` | `.claude/rules/infra.md` |
> | `project-deploy-command` | `.claude/hooks/guard-bash.mjs`（强制） |
> | `project-shell-encoding-trap` | 全局 `~/.claude/CLAUDE.md`（跨项目为真） |
> | `user-role` | 全局 `~/.claude/CLAUDE.md` |
>
> 判断标准：**团队或下一台机器也需要知道的 → 进仓库；只是我个人的习惯 → 留给 auto memory 或全局 CLAUDE.md。**
> 定期用 `/memory` 打开看一眼，删掉已经写成状态（"已完成""已设置"）的条目。

---

> 上个项目的 memory 文件是**这次复盘最有价值的素材来源** —— 它记下了当时的痛，
> 而且是**在痛的当下**记的。
>
> 位置：`~/.claude/projects/<project>/memory/`（按项目隔离）

---

## ★ 铁律：记不变的东西，不记状态

```markdown
✅ account id: <id>                                    （不变）
✅ "怎么查 secret：`wrangler secret list --name <p>`"   （方法不变）
✅ "secret 的'已设置'和'有效'是两回事"                  （原理不变）
❌ "secret 已设置完毕"                                 （★ 状态 —— 会腐烂）
❌ "本番 Worker 未作成"                                （★ 状态 —— 实际早建好了）
```

> **状态一旦写进记忆，就会被当成事实读，然后出事。**

上个项目的记忆里有一条明确写着：
> **「状态不写。只写标识符和取法。写状态必然会过时，信了它就会出事。」**

**这条铁律本身就是拿事故换来的。**

---

## 格式

```markdown
---
name: <short-kebab-case-slug>
description: <一句话，用于召回时判断相关性>
metadata:
  type: user | feedback | project | reference
---

<事实本身>

**Why:** <为什么记这条 —— ★ 最重要的一栏。没有 Why 的规则不会被遵守>

**How to apply:** <具体怎么做 —— 要能直接照做>

关联: [[other-memory-slug]]
```

写完在 `MEMORY.md` 加一行索引：`- [标题](file.md) — 一句话钩子`

---

## 四种类型

| type | 记什么 | 例 |
|------|--------|-----|
| `feedback` | **用户纠正过我的** → ★ 必须带 Why | "字重禁止自行 +200" |
| `project` | 从代码/git **看不出来**的项目约束 | "这个 key 在 2 个地方，会分叉" |
| `user` | 用户是谁、立场、偏好 | "个人受托方，不是元请员工" |
| `reference` | 外部资源的指针 | "Notion 的 <hub> 是实质的 source of truth" |

### ⚠️ 不要记的
- 仓库本身就有的（代码结构、git 历史、CLAUDE.md 里已有的）
- 只对当前对话有意义的
- ★ **状态**

---

## ★ `feedback` 类必须带 Why

```markdown
❌ "字重要跟设计稿一致"
✅ "字重和设计稿完全一致，禁止自行上调。
    **Why:** 全站把设计稿的 700 写成了 900。'标题粗一点好看'是我的先验，不是设计。
    **How to apply:** Bold(700)→font-bold / 不明时默认 700 / 禁止上调。"
```

**没有 Why 的规则，会在下一个"这次情况不一样"的时刻被绕过。**

---

## 参考：旧版种子记忆（内容已搬进仓库，见上表）

### `feedback-verify-infra-live.md` ★ 最重要

```markdown
---
name: feedback-verify-infra-live
description: 基础设施/发布的事实必须用 API/CLI 实查。不要拿文档/TODO 的 checkbox 当现状。
metadata:
  type: feedback
---

**基础设施・部署・发布相关的事实，必须先用 API/CLI 取得实状态再开口。**
不要把文档（Notion / docs / TODO 的 checkbox / 过去的日志）当作现状读。

**Why:** 短期内同一结构的错误犯了三次：
1. "CMS 是真内容" → 错。打开页面看的 = **读缓存**。当时生产在发假的。
2. "生产 Worker 未创建" → 错。**两天前就建好了**。信了没勾的 checkbox。
3. "域名还没绑，切 NS 后要绑" → 错。**两天前就绑好了**。差点照此跟外部厂商安排步骤。

**共同结构 = 错误的本体：**
- **代码的真相在仓库里（读一读就知道）。基础设施的真相只在"运行的系统"里。**
  基础设施不经 commit 就会变，所以文档必然滞后。**文档是意图，不是现状。**
- **接受了代理信号当证据。** 200 ≠ 正确的东西在跑；页面能看到内容 ≠ 取数活着；
  secret"已设置" ≠ 有效。

**How to apply:**
- 说任何基础设施状态之前，**先跑一条实查命令**。Notion 上写着也要查。
- **验证走直接证据。** 选"如果坏了会给出不同结果"的路径
  （例：打未预生成的路径。看 200 没有意义）。
- **实查到的事实当场写回记录。** 只说在聊天里不算记录 —— "不留记录"的实体就是这个。
- 自己的测试失败时，**先怀疑自己的测试路径，再怀疑被测系统**。

关联: [[project-two-key-locations]] [[project-shell-encoding-trap]]
```

### `project-two-key-locations.md`

```markdown
---
name: project-two-key-locations
description: CMS 的 key 在构建端和运行时端是两个独立的东西，会静默分叉
metadata:
  type: project
---

`<project>` 的 `CMS_API_KEY` 从**两个独立的地方**读，而且它们会不一致：
1. **GitHub repo secret** — 构建时用。把内容烧进预渲染页面。
2. **Worker secret**（`wrangler secret list --name <project>`）— **运行时**用。
   ISR 再生成、未预生成的路径。

**Why:** 曾经 Worker 那把失效而 GitHub 那把正常 → 构建烧的是真内容、CI 全绿、
**生产照样发假的** —— 因为每次运行时再渲染都 401 → fallback 到 mock → **冻结进缓存**。
"secret 已设置"和"secret 有效"是两个不同的主张。CI 的探针只验证了①，**②没有任何东西检查**。

**How to apply:**
- **别用"存在"验证 key，也别用"打开页面"验证**（页面缓存优先 —— 读的是缓存）。
  **用那把 key 实际调 API。**
- 生产内容不对时，**先确认是两把 key 里的哪一把坏了**。
  症状区分：**构建端坏 → CI 红**；**运行时端坏 → 预渲染页面正常，但未预生成的路径 500**。
- 运行时行为用**未预生成的路径**验证（→ 期望 307/404。**500 = Worker 的 key 坏了**）。

关联: [[feedback-verify-infra-live]] [[project-deploy-command]]
```

### `project-deploy-command.md`

```markdown
---
name: project-deploy-command
description: 必须用 opennextjs-cloudflare deploy，不能用裸 wrangler deploy
metadata:
  type: project
---

`<project>` 的部署必须用 **`npx opennextjs-cloudflare deploy`**，绝不能用裸 `npx wrangler deploy`。

`wrangler deploy` 只上传 `worker.js` + `assets/`。它**不上传**
`.open-next/cache/<buildId>/*.cache` —— 即烧好真实内容的预渲染 ISR/SSG 页面。
`opennextjs-cloudflare deploy` 会先跑 `populateCache` 再 `wrangler deploy`。

**Why:** 用 `r2IncrementalCache` 时，R2 是请求时的真相来源。构建产物没进 R2 →
新 buildId 的 R2 是空的 → **"第一个访问者的运行时渲染结果"被冻结一小时** →
构建的真内容被丢弃。这让生产发了 ~50 天假内容而 CI 全绿。

**How to apply:**
- `CLOUDFLARE_API_TOKEN` 需要 **R2 写权限**（populateCache 要 put）。**轮换 token 时别掉。**
- R2 的 cache key 是 `incremental-cache/<buildId>/<sha256(path)>.cache` ——
  **按路径哈希 + buildId 隔离**。猜明文 key 会返回"不存在"，**证明不了任何事**。
- 因为 key 按 buildId 隔离，**重新构建一次就能绕开被污染的缓存** —— 通常比清 R2 容易。

关联: [[project-two-key-locations]]
```

### `project-shell-encoding-trap.md`

```markdown
---
name: project-shell-encoding-trap
description: Windows 的 Git Bash 把非 ASCII 转成本地代码页，curl 传日语/中文会乱码。用 Node。
metadata:
  type: project
---

**这台 Windows 机的 Git Bash 传非 ASCII（UTF-8）给 curl 会乱码。**
shell 会先转成本地代码页再发。

**Why:** 邮件疏通测试时日语乱码。**在到达 API 之前就已经乱了**（调 API 查发出的内容确认）。
应用是无辜的，但一度差点被判成"网站的 bug"，**排查方向整个反了**。
同一天 `curl --data-binary @<(...)` 的进程替换在 Git Bash 上 body 根本没送到，
外层 catch 的通用报错差点被读成"服务端拒绝了"。

**How to apply:**
- 带非 ASCII 或 JSON body 的外部 API 测试**用 Node 的 `fetch`，不用 curl**。
- 发之前可以 `Buffer.from('文字','utf8').toString('hex')` 验证编码。
- **自己的测试失败时，先怀疑自己的测试路径。**

关联: [[feedback-verify-infra-live]]
```

### `user-role.md`（→ 这条其实该在全局）

```markdown
---
name: user-role
description: 用户是个人自由职业受托方，不是元请的员工
metadata:
  type: user
---

用户是**个人自由职业受托方**，不是元请的员工。

关系图：
- **元请** — 合同对方。转包给用户。日常沟通在这。
- **终端客户** — 拥有网站和域名。**和用户没有合同关系。**
- **外部厂商** — 前任制作公司/注册商等。**和用户没有合同关系。**

**How to apply:** **不要**起草让用户站在元请立场的对外沟通
（给外部厂商、给终端客户的邮件等）。对外沟通和商务判断**扔回元请**。
用户的交付物**只有技术**：事实、实现、以及"**这是你需要决定/去问的事**"。
可以给元请现成的技术材料，**但让他去发**。**站在用户这边思考，保护他的范围。**
```

---

## ⚠️ `user-role` 这类该放全局，不是项目

**判据**：
> **"这句话在我下一个项目里还成立吗？"**
> **成立 → 全局 `~/.claude/CLAUDE.md`。不成立 → 项目。**

`user-role` 跨项目都成立 → **全局**。
`project-two-key-locations` 出了这个仓库就没意义 → **项目记忆**。

⚠️ **别把项目内容放全局** —— 上个项目就是这么让 agent 用上了**上上个项目的 class 名**的。
→ [README.md](../README.md#-第一原则分层全局放我是谁项目放这是什么)
