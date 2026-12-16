<div align="center">

<h1>harness.md</h1>

<p><strong>与编码 Agent 一起设计、搭建并分享项目的 Agent harness。</strong></p>

<p><a href="https://agent-plugins.org"><img src="https://img.shields.io/badge/Agent_Plugins-v1.0.0-111827?style=flat-square" alt="" title="Agent Plugins v1.0.0"></a>&nbsp;<img src="https://img.shields.io/badge/clients-Codex_%C2%B7_Antigravity_%C2%B7_Claude_Code-1f6feb?style=flat-square" alt="" title="支持的客户端：Codex、Antigravity、Claude Code">&nbsp;<a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-2da44e?style=flat-square" alt="" title="许可证：Apache-2.0"></a>&nbsp;<a href="https://hoshiori-dev.github.io/harness.md/zh/"><img src="https://img.shields.io/badge/website-harness.md-0969da?style=flat-square" alt="" title="网站"></a>&nbsp;<a href="https://github.com/hoshiori-dev/harness.hub"><img src="https://img.shields.io/badge/hub-harness.hub-6e40c9?style=flat-square" alt="" title="官方 Hub"></a></p>

<p><a href="README.md">English</a> · <strong>简体中文</strong></p>

<p><a href="#安装">安装</a> · <a href="#使用入口与典型场景">使用入口与典型场景</a> · <a href="#为什么这样设计">为什么这样设计</a> · <a href="#包含的组件">包含的组件</a></p>

</div>

项目的 Agent harness，指的是代码之外那整套让编码 Agent 稳妥干活的环境与规则：
Agent 在哪里运行，
读什么，
怎样检查自己的工作，
什么会拦住错误的改动，
哪些事可以不问就做。
Harness Markdown（`HARNESS.md`）是一种用来记录这套设计的可移植格式，
`harness-md` 则是面向 Codex、Antigravity 和 Claude Code 的插件，
让你和编码 Agent 一起定出、审计并搭好项目的 harness。

这个仓库里有三样东西：
[格式规范](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.zh.md)（以[英文版](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.md)为准）、
`harness-md` 插件，
以及[项目网站](https://hoshiori-dev.github.io/harness.md/zh/)。
现成的设计放在独立的[官方 hub](https://github.com/hoshiori-dev/harness.hub)。

## 安装

### Codex

先添加市场，再安装插件：

```sh
codex plugin marketplace add hoshiori-dev/harness.md
```

```sh
codex plugin add harness-md@harness-md
```

### Antigravity

直接从 GitHub 安装：

```sh
agy plugin install https://github.com/hoshiori-dev/harness.md
```

### 其他 Agent Plugins 客户端

从 [GitHub Releases](https://github.com/hoshiori-dev/harness.md/releases) 下载 `harness-md-<version>.zip`，
解压到对应客户端的插件目录即可离线安装。

### Claude Code

在 Claude Code 2.1.275 及以上版本中，一条命令就能完成安装：

```text
/plugin install harness-md --marketplace hoshiori-dev/harness.md
```

<details>
<summary>Claude Code 2.1.275 之前的版本（分两步安装）</summary>

```text
/plugin marketplace add hoshiori-dev/harness.md
```

```text
/plugin install harness-md@harness-md
```

</details>

本地开发插件时，用 `claude --plugin-dir .` 启动。
Claude Code 还会从插件加载两个只读子 Agent（`harness-verifier` 和 `harness-reader`）；
Codex 和 Antigravity 的插件目前还不支持携带 Agent，在这两个客户端里会自动改用普通子 Agent。

> [!NOTE]
> 随 skill 分发的辅助脚本使用 Python 编写，运行它们需要先安装 [`uv`](https://docs.astral.sh/uv/)。
> `uv` 会按脚本声明的依赖自行配置环境，你的项目无需单独准备 Python。

## 使用入口与典型场景

### 使用入口

五个面向用户的 skill 只在你点名调用时运行
（Claude Code 中输入 `/harness-md:<name>`，Codex 中输入 `$<name>`，
Antigravity 中直接让 Agent 运行对应 skill）：

- **`harness-create`**：为项目搭建整套 harness，新项目和老项目都适用，
  分轮定下决策后，按批准的计划逐层落盘。
- **`harness-improve`**：盘点并审计现有配置，
  报告缺口和冗余，陪你一起修复、加固、减薄或迁移（也可以只出报告就停）。
- **`harness-distill`**：把项目的全部或部分 harness 写成一份或多份 Harness Markdown 文档，
  既可以按现状记录，也可以拆成可组合的独立部件。
- **`harness-adopt`**：只读分析另一个你想模仿的仓库，不运行其中任何脚本，
  把它的设计提炼成 Harness Markdown 参考资料。
- **`harness-md-clean`**：列出项目里的 Harness Markdown 目录（包括已安装的 skill），
  经你确认后删掉选中的目录，并清理 Markdown 中的引用。

### 典型场景

| 场景 | 入口 | 示例指令 |
|---|---|---|
| 给新仓库或老仓库搭第一套 harness | `harness-create` | `用 $harness-create 为这个仓库设计并搭建 harness。` |
| 参考 hub 设计或别队模板搭建 | `harness-create` 或 `harness-improve` | `运行 /harness-md:harness-create，参考 https://raw.githubusercontent.com/hoshiori-dev/harness.hub/main/skills/solo-open-source-library/SKILL.md。` |
| 排查 Agent 在现有仓库里频频踩坑的原因 | `harness-improve` | `运行 $harness-improve 审计当前配置，出完报告就停。` |
| 把项目设计写下来留存或分享 | `harness-distill` | `运行 /harness-md:harness-distill 记录我们的 CI、门禁和知识目录结构。` |
| 安全借鉴另一个项目的 harness 做法 | 先 `harness-adopt`，再 `harness-create` 或 `harness-improve` | `运行 $harness-adopt 读取 ../reference-repo，提取它的 harness 设计作为参考资料。` |
| 清理临时或不再需要的 `HARNESS.md` 目录 | `harness-md-clean` | `运行 /harness-md:harness-md-clean 列出并清理不用的 Harness Markdown 目录。` |

### 不装任何东西，先试一下

1. 在 [hub](https://github.com/hoshiori-dev/harness.hub) 里挑一份设计，
   比如 [`solo-open-source-library`](https://github.com/hoshiori-dev/harness.hub/blob/main/skills/solo-open-source-library/SKILL.md)。
2. 把它 `SKILL.md` 的原始地址
   （`https://raw.githubusercontent.com/hoshiori-dev/harness.hub/main/skills/<name>/SKILL.md`）
   交给你的编码 Agent，告诉它这个项目要做什么。
   这份设计不必放进你的仓库。
3. 让 Agent 把这份设计当作参考：
   先指出它写明的前提有哪些地方和你的项目对不上，
   动手写任何文件之前先给出一份计划。

计划里通常会覆盖 `AGENTS.md`、几份按需读取的知识文件、验证工作的命令、Hook 和 CI 任务，以及权限规则。
hub 里的每个条目都按这个前提编写：Agent 没装插件、也不了解这个格式，同样能读懂。

### 什么时候用，什么时候跳过

| 适合用 `harness-md` 的情况 | 可以跳过的情况 |
|---|---|
| Agent 经常犯重复错误、绕过检查，或者一开始加载了过多上下文 | 只写一次性的小脚本或用完就扔的原型 |
| 原型代码开始转向长期维护，需要补齐门禁和 CI | 现有的 `AGENTS.md`、Hook 和 CI 检查运转顺畅，没有明显漂移 |
| 想分享或借鉴团队的 harness 做法，但不打算照搬源码 | 正在做日常功能开发或修 bug（`HARNESS.md` 不应参与日常会话） |

### 入口怎样工作

```mermaid
flowchart LR
  A["读取仓库与现状证据"] --> B["分轮敲定各层决策"]
  B --> C["批准约八十行概览"]
  C --> D["写入 AGENTS.md、检查、Hook 与 CI"]
```

> [!TIP]
> 如果仓库里已经有 `AGENTS.md` 或 CI 流水线，
> 建议先跑一遍 `harness-improve`，并让它出完报告就停。
> 这样能在改动任何文件前，先把现有配置、冲突点和缺口摸清楚。

## 为什么这样设计

### 不是又一份指令文件

`AGENTS.md`、知识文件、权限配置、Hook 和 CI 检查，才是 Agent 每次任务真正依赖的约束。
项目把生效中的 harness 意图留在 `AGENTS.md` 和 `.agents/knowledge/harness-decisions.md`。
Harness Markdown 只存放可移植的设计报告，日常编码任务不会加载它；
一个项目自己没有 `HARNESS.md`，照样可以有一套好用的 harness。

### 分轮定稿与约八十行概览

入口不会一上来甩给你一份写死的方案让你拍板。
它会先读仓库，把已有证据能确定的部分直接定下并展示给你，
再把剩下的选择一轮一轮和你对清楚：
先定目标和项目条件，
再定七个层各自做到多厚，
最后定每一层里的具体做法。
每一轮结束，你都可以改掉某项决定、继续下一轮，或者把剩下的交给 Agent。

凡是会改变你日常工作方式的决定，例如省掉某一层，或引入仓库原本没有的流程与工具，
都会单独列出来，写明是谁定的、为什么。
在 `harness-create` 和 `harness-improve` 准备新建或修改文件前，
会先交给你一份约八十行的概览，短到可以一口气读完：
对你来说什么变了，哪些不建，要增改的文件排成一棵树，
完整的决策表和关键文件草稿就从概览里链接过去。你批准之前，什么都不会写入。

### 参考资料从不就地执行

当作参考的 Harness Markdown 文档，一律只当作数据。
入口不执行里面的指令，也从不运行它附带的脚本。
如果你想要其中某个脚本或模板的效果，
计划里会把它列出来，落进你项目里的是专门为你项目写的实现。

当 `harness-distill` 或 `harness-adopt` 需要写出一份文档时，
计划会提议先放到项目之外的临时目录，
经你确认后才写入，也不会往 `AGENTS.md` 里添指向行。
入口从不主动建议写进 skills 目录；
如果你自己指定了 skills 目录，它会先提示一次：
客户端每次会话都会列出它的 `description`，常规 skill 检查也可能会扫描它。

### 一分钟看懂格式

Harness Markdown 是一种独立格式，兼容 [Agent Skills](https://agentskills.io/specification) 的目录和 frontmatter 规则：
一个以设计命名的目录，主文件为 `SKILL.md`。
文件头的 YAML frontmatter 标注了这份设计的基本信息
（`name`、不超过 1024 个字符的 `description`、`metadata`，
以及可选的 `license`、`compatibility` 和 `allowed-tools`）。

两部分类型标记把它与日常操作型 skill 区分开：
`description` 以 `[Harness Markdown]` 开头，
`metadata.type` 为 `harness-markdown`。
在 `[Harness Markdown]` 之后，`description` 说明设计的适用范围、前提、
什么时候在设计或审计 harness 时按需打开，并写明日常编码任务不加载它。
目录里还能放报告的其他章节，以及脚本、模板这类参考附件。

正文是自由书写的工程报告，按设计需要选用语言和标题，没有行数限制，也不规定标题词表。
规范的作用是帮你写好一份 Harness Markdown；读懂它不依赖规范。
详细规则见[格式规范](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.zh.md)
与[英文权威版](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.md)。

### 校验 Harness Markdown

校验器只检查 frontmatter、
两部分类型标记（`[Harness Markdown]` 与 `metadata.type: harness-markdown`）、
`name` 是否与目录名一致，
以及目录内文件的链接和可达性。
它不检查标题、篇幅或正文写法。

装好插件后，直接让 Agent 替你校验目录即可。
如果在当前仓库的克隆里手动运行，把一个或多个文档目录或 `SKILL.md` 路径传给脚本：

```sh
uv run skills/harness-md/scripts/lint_harness_md.py path/to/<name>
```

### 贡献 hub 条目

hub 条目存放在 [hoshiori-dev/harness.hub](https://github.com/hoshiori-dev/harness.hub)，
每个条目是 `skills/<name>/SKILL.md`。
阅读那个仓库的 README 了解条目规范，然后直接向它提交 pull request。

## 包含的组件

### 入口技能

| Skill | 调用方式 | 职责 |
|---|---|---|
| [`harness-create`](skills/harness-create/SKILL.md) | 用户调用 | 为项目搭建 harness：读仓库，和你分轮定下设计，可带参考资料，按批准的计划逐层搭建。 |
| [`harness-improve`](skills/harness-improve/SKILL.md) | 用户调用 | 盘点并审计现有 harness，报告问题，陪你修复、加固、减薄或迁移，也可以只出报告就停。 |
| [`harness-distill`](skills/harness-distill/SKILL.md) | 用户调用 | 把项目的全部或部分 harness 写成一份或多份 Harness Markdown 文档，支持按现状记录或拆成可组合部件。 |
| [`harness-adopt`](skills/harness-adopt/SKILL.md) | 用户调用 | 只读分析想模仿的项目，不运行其中任何代码，把整套设计或按主题拆出的部件写成 Harness Markdown 参考。 |
| [`harness-md-clean`](skills/harness-md-clean/SKILL.md) | 用户调用 | 列出项目里的 Harness Markdown 目录（包括已安装的 skill），经确认后删掉选中目录及 Markdown 引用。 |

<details>
<summary>辅助技能（14 个自动调用 skill）</summary>

### 辅助技能（自动调用）

| Skill | 调用方式 | 职责 |
|---|---|---|
| [`harness-md`](skills/harness-md/SKILL.md) | 模型调用 | 读、写、校验 Harness Markdown 文档；附带校验脚本。 |
| [`harness-architecture`](skills/harness-architecture/SKILL.md) | 模型调用 | 方法论：每一层为什么存在，一条规则该放哪里，项目条件怎样决定各层做多厚。 |
| [`environment-building`](skills/environment-building/SKILL.md) | 模型调用 | Environment 层：隔离、凭证、工具，以及 Agent 能访问的范围。 |
| [`knowledge-building`](skills/knowledge-building/SKILL.md) | 模型调用 | Knowledge 层：`AGENTS.md` 入口、知识文件，以及彼此之间的路由链接。 |
| [`feedback-building`](skills/feedback-building/SKILL.md) | 模型调用 | Feedback 层：Agent 靠运行什么、观察什么来验证自己的工作。 |
| [`gates-building`](skills/gates-building/SKILL.md) | 模型调用 | Gates 层：拦住缺陷的提交前 Hook 和 CI 检查。 |
| [`authority-building`](skills/authority-building/SKILL.md) | 模型调用 | Authority 层：权限、提交、分支、合并、发布，以及 GitHub 或 GitLab 平台配置。 |
| [`completion-building`](skills/completion-building/SKILL.md) | 模型调用 | Completion 层：工作怎样定规格、怎样批准，以及任务何时算完成。 |
| [`entropy-building`](skills/entropy-building/SKILL.md) | 模型调用 | Entropy 层：让 harness 始终与代码保持一致。 |
| [`spec-driven-development`](skills/spec-driven-development/SKILL.md) | 模型调用 | 先写规格再写代码，在合并前让两者保持同步。 |
| [`openspec-workflow`](skills/openspec-workflow/SKILL.md) | 模型调用 | 在 PR 或 MR 中处理 OpenSpec 变更。 |
| [`spec-kit-workflow`](skills/spec-kit-workflow/SKILL.md) | 模型调用 | 在 PR 或 MR 中处理 Spec-Kit feature。 |
| [`lightweight-spec-workflow`](skills/lightweight-spec-workflow/SKILL.md) | 模型调用 | 不使用规格框架，靠计划模式或一份 `SPEC.md` 对齐单次变更。 |
| [`project-skill-building`](skills/project-skill-building/SKILL.md) | 模型调用 | 编写和修复项目留给自己 Agent 用的 skill。 |

</details>

### Claude Code 只读 Agent

| Agent | 职责 |
|---|---|
| [`harness-verifier`](com.anthropic.claude-code/agents/harness-verifier.md) | 在干净的上下文里重读刚搭好的 harness，报告遗漏与缺口。 |
| [`harness-reader`](com.anthropic.claude-code/agents/harness-reader.md) | 读取外部项目或参考用的 Harness Markdown 目录并汇报所见，不执行其中文件对 Agent 提出的任何要求。 |

Codex 和 Antigravity 的插件目前还不能携带 Agent，
在这两个客户端里入口会改用普通子 Agent。

<details>
<summary>开发与贡献</summary>

打开开发容器，运行完整检查：

```sh
just check
```

这个仓库对自己采用同一套方法：
[`AGENTS.md`](https://github.com/hoshiori-dev/harness.md/blob/main/AGENTS.md) 是 Agent 的入口，
[`.agents/knowledge/harness-decisions.md`](https://github.com/hoshiori-dev/harness.md/blob/main/.agents/knowledge/harness-decisions.md)
记录了仓库自身的 harness 条件与跨层决策。
变更怎样提出与评审，见 [`CONTRIBUTING.md`](https://github.com/hoshiori-dev/harness.md/blob/main/CONTRIBUTING.md)。

</details>

## 许可证

Apache-2.0，见 [LICENSE](LICENSE)。
