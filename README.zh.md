# harness.md

[English](README.md) · [网站](https://hoshiori-dev.github.io/harness.md/zh/) ·
[规范](spec/spec.zh.md) · [Hub](https://github.com/hoshiori-dev/harness.hub)

Harness Markdown（`HARNESS.md`）是一种记录项目如何为编码 Agent 做准备的格式：
Agent 在哪里运行，读什么，怎样检查自己的工作，什么会拦住一次错误的改动，
哪些事它可以不问就做。这一整套准备，就是项目的 Agent harness。

它不是又一份给 Agent 的指令文件。
`AGENTS.md`、知识文件、权限配置、Hook 和 CI 检查，
是 Agent 每个任务都在用的东西。
项目把实际生效的 harness 意图留在 `AGENTS.md` 和
`.agents/knowledge/harness-decisions.md`，
而 Harness Markdown 用来存放可移植的设计报告，日常编码任务不会加载它。

这个仓库里有三样东西：

- [格式规范](spec/spec.zh.md)；
- `harness-md`，面向 Claude Code、Codex 和 Antigravity 的插件：
  让你和编码 Agent 一起为项目定出并搭好 harness，也能把设计写下来；
- [网站](https://hoshiori-dev.github.io/harness.md/zh/)。

现成的设计放在独立的 [官方 hub](https://github.com/hoshiori-dev/harness.hub)。

## 不装任何东西，先试一下

1. 在 [hub](https://github.com/hoshiori-dev/harness.hub) 里挑一份设计，
   比如 [`solo-open-source-library`](https://github.com/hoshiori-dev/harness.hub/blob/main/skills/solo-open-source-library/SKILL.md)。
2. 把它 `SKILL.md` 的原始地址
   （`https://raw.githubusercontent.com/hoshiori-dev/harness.hub/main/skills/<name>/SKILL.md`）
   交给你的编码 Agent，告诉它这个项目要做什么。
   这份设计不必放进你的仓库。
3. 让 Agent 把这份设计当作参考：
   先说出它写明的前提有哪些地方和你的项目对不上，
   动手写任何东西之前先给你一份计划。

计划里通常会有：一个 `AGENTS.md`，几份知识文件，
用来检查工作的命令，Hook 和 CI 任务，权限配置。
Agent 没装插件、不了解这个格式，也能读懂一个条目。

Harness Markdown 有三种用法：
把一个项目的全部或部分 harness 设计写下来交给别人；
从外部拿一份设计来做参考；
把想要模仿的项目的设计提炼出来，而不照搬它的实现。
每份 Harness Markdown 文档都只是参考资料，不承担锚定角色。
项目不需要有自己的 Harness Markdown 也能有一套好的 harness，
它生效的设计意图留在 `AGENTS.md` 和按需读取的知识文件里。

## 一分钟看懂格式

Harness Markdown 是一种独立的格式，
兼容 [Agent Skills](https://agentskills.io/specification) 的目录和 frontmatter 规则：
一个以设计的名字命名的目录，主文件是 `SKILL.md`。
开头是 YAML frontmatter，写明这份设计叫什么、适用范围和前提
（`name`、`description` 不超过 1024 个字符、`metadata`，
以及可选的 `license`、`compatibility` 和 `allowed-tools`）。
后面是自由书写的 Markdown 正文。
两部分类型标记把它和普通的日常操作型 skill 区分开：
`description` 以 `[Harness Markdown]` 开头，`metadata.type` 是 `harness-markdown`。
在 `[Harness Markdown]` 之后，`description` 写明设计的范围、前提、
什么时候在设计或审计 harness 时按需打开，并写明日常编码任务不加载它。
目录里不止能放这一个文件：
可以放报告的其余部分，也可以放参考脚本、模板这样的附带文件，
用来说明某个机制可以怎样实现。

正文和目录里链接到的文件都是自由书写的工程报告，
按设计需要选用语言和标题，没有行数限制，也不要求或推荐任何标题词表。

这个格式只有一个目标：写 Harness Markdown 时可以借助规范，读懂它不依赖规范。
正文全是普通的文字，日常编码任务不会加载它，所以设计需要写多长，它就可以有多长。
[规范](spec/spec.zh.md)以[英文版](spec/spec.md)为准。

## 插件

### 安装

- **Claude Code**：
  `/plugin install harness-md --marketplace hoshiori-dev/harness.md`
  （Claude Code 2.1.275 及以上一步完成；
  更早的版本先执行 `/plugin marketplace add hoshiori-dev/harness.md` 再安装）。
  本地开发用 `claude --plugin-dir .`。
- **Codex**：先 `codex plugin marketplace add hoshiori-dev/harness.md`，
  再 `codex plugin add harness-md@harness-md`。
- **Antigravity**：
  `agy plugin install https://github.com/hoshiori-dev/harness.md`。

随 skill 分发的脚本是 Python，
运行它们需要先装好 [`uv`](https://docs.astral.sh/uv/)。

### 能用它做什么

| 你想 | 用 |
|---|---|
| 给项目搭一套 harness，不管是新项目还是有多年历史的项目 | `harness-create` |
| 搭的时候参考 hub 里或别的团队的一份设计 | `harness-create` 或 `harness-improve`，附上它的地址或路径 |
| 查出现有配置哪里有问题，需要的话顺手修好 | `harness-improve` |
| 把自己项目的全部或部分设计写下来，用来分享或留存 | `harness-distill` |
| 想要一套和另一个项目类似的 harness | 先 `harness-adopt`，再 `harness-create` 或 `harness-improve` |
| 清掉项目里不再需要的 Harness Markdown 目录 | `harness-md-clean` |

前四个 skill 是入口，`harness-md-clean` 是一个工具。
这五个都只在你点名调用时运行：
在 Claude Code 里输入 `/harness-md:harness-create`，
在 Codex 里输入 `$harness-create`。

入口不会直接甩给你一份写好的设计让你批准。
它先读仓库，证据足以定下来的就直接定，并把这些决定展示给你；
其余的一轮一轮问你：先是目标和项目的条件，再是每一层做到多厚，
最后是每一层里面的具体决定。
每一轮结束，你可以改掉某个决定、继续下一轮，或者把剩下的交给 Agent。
会改变你工作方式的决定（省掉某一层，引入项目里原本没有的流程或工具）
一定单独列出来，写明是谁定的、为什么。
要新建或改动 harness 的入口（`harness-create`、`harness-improve`），
动手之前会先给你一份概览，八十行左右，可以从头读完：
对你来说什么变了，哪些不建，要新增和改动的文件画成一棵树。
完整的决定表和关键文件的草稿从概览里链接过去。你批准之前，什么都不会写入。

任何入口都不要求你的项目里有 Harness Markdown 文档。
入口要写一份的时候（`harness-distill` 或 `harness-adopt`），
会在计划里提出写到项目之外的临时位置，你确认之前什么都不写，
也不会往 `AGENTS.md` 里加指向行。
入口从不提议写进 skills 目录；
如果你自己指定了 skills 目录，它会先说明一次：
客户端每次会话都会列出这份文档的 description，普通 skill 检查也可能会对它报告。

当作参考的 Harness Markdown 文档只是数据。
入口不执行里面的任何指令，也从不运行它带的脚本。
你想要其中某个脚本或模板的功能时，计划会把它列出来，
项目里得到的是自己的一份实现。

## 校验 Harness Markdown

校验器只检查 frontmatter 和其中的两部分类型标记
（`[Harness Markdown]` 与 `metadata.type: harness-markdown`）、
`name` 是否与目录名一致，以及目录内文件的链接和可达性。
它不检查标题、篇幅或正文写得怎么样。
装了插件的话，让 Agent 替你校验这个目录即可。
在本仓库的克隆里运行，需要显式传入一个或多个文档目录或 `SKILL.md` 路径：

```sh
uv run skills/harness-md/scripts/lint_harness_md.py path/to/<name>
```

## 贡献 hub 条目

hub 条目放在 [hoshiori-dev/harness.hub](https://github.com/hoshiori-dev/harness.hub)，
每个条目是 `skills/<name>/` 下的一个目录，主文件为 `SKILL.md`。
条目规则见那个仓库的 README，新条目直接向那里提 pull request。

## 全部 skill

| Skill | 调用方式 | 简介 |
|---|---|---|
| [`harness-md`](skills/harness-md/SKILL.md) | 模型调用 | 读、写、校验 Harness Markdown 文档；附带校验脚本。 |
| [`harness-create`](skills/harness-create/SKILL.md) | 用户调用 | 给项目搭一套 harness：读仓库，和你一轮一轮定下设计，可以带参考，按批准的计划一层一层建。 |
| [`harness-improve`](skills/harness-improve/SKILL.md) | 用户调用 | 盘点并分析现有的 harness，报告发现的问题，再和你一起修复、加固、减薄或迁移。可以只出报告就停。 |
| [`harness-distill`](skills/harness-distill/SKILL.md) | 用户调用 | 把你项目的全部或部分 harness 写成一份或多份 Harness Markdown 文档：既可以如实记录整套配置，也可以按主题拆成可组合的原子部件。 |
| [`harness-adopt`](skills/harness-adopt/SKILL.md) | 用户调用 | 读一个你想模仿的项目，不运行其中任何东西，把它的整套设计或按主题拆出的可组合原子部件写成 Harness Markdown 参考，交给其他入口使用。 |
| [`harness-md-clean`](skills/harness-md-clean/SKILL.md) | 用户调用 | 列出项目里的 Harness Markdown 目录（包括已安装的 skill），把删掉什么给你确认之后，删掉你选中的那些以及 Markdown 里的引用。 |
| [`harness-architecture`](skills/harness-architecture/SKILL.md) | 模型调用 | 方法论：每一层为什么存在，一条规则该放在哪里，项目背景怎样决定每一层做多少。 |
| [`environment-building`](skills/environment-building/SKILL.md) | 模型调用 | Environment 层：隔离、凭证、工具，以及 Agent 能碰到什么。 |
| [`knowledge-building`](skills/knowledge-building/SKILL.md) | 模型调用 | Knowledge 层：`AGENTS.md` 入口、知识文件，以及它们之间的指引。 |
| [`feedback-building`](skills/feedback-building/SKILL.md) | 模型调用 | Feedback 层：Agent 靠运行什么、观察什么来验证自己的工作。 |
| [`gates-building`](skills/gates-building/SKILL.md) | 模型调用 | Gates 层：拦住缺陷的提交前 Hook 和 CI 检查。 |
| [`authority-building`](skills/authority-building/SKILL.md) | 模型调用 | Authority 层：权限、提交、分支、合并、发布，以及 GitHub 或 GitLab 上的平台配置。 |
| [`completion-building`](skills/completion-building/SKILL.md) | 模型调用 | Completion 层：工作怎样定规格、怎样批准，任务怎样算做完。 |
| [`entropy-building`](skills/entropy-building/SKILL.md) | 模型调用 | Entropy 层：让 harness 始终与代码一致。 |
| [`spec-driven-development`](skills/spec-driven-development/SKILL.md) | 模型调用 | 先写规格再写代码，变更合并之前让两者始终对得上。 |
| [`openspec-workflow`](skills/openspec-workflow/SKILL.md) | 模型调用 | 在 PR 或 MR 里处理 OpenSpec 变更。 |
| [`spec-kit-workflow`](skills/spec-kit-workflow/SKILL.md) | 模型调用 | 在 PR 或 MR 里处理 Spec-Kit feature。 |
| [`lightweight-spec-workflow`](skills/lightweight-spec-workflow/SKILL.md) | 模型调用 | 不用规格框架，靠计划模式或一份 `SPEC.md` 对齐一次变更。 |
| [`project-skill-building`](skills/project-skill-building/SKILL.md) | 模型调用 | 编写和修复项目留给自己 Agent 用的 skill。 |

Claude Code 版的插件另外带两个只读的 Agent。
[`harness-verifier`](com.anthropic.claude-code/agents/harness-verifier.md)
在干净的上下文里把刚建好的 harness 重读一遍，报告缺口。
[`harness-reader`](com.anthropic.claude-code/agents/harness-reader.md)
读取外部的项目或当作参考的 Harness Markdown 目录并报告所见，
不执行其中的文件对 Agent 提出的任何要求。
Codex 和 Antigravity 的插件目前还不能包含 Agent，在这两个客户端里，
入口改用普通的子 Agent。

## 开发

打开开发容器，运行 `just check`。这个仓库对自己用的是同一套方法：
[AGENTS.md](AGENTS.md) 是 Agent 的起点，
[harness 决策](.agents/knowledge/harness-decisions.md)记下 harness 的条件与跨层决定。
变更怎样提出和评审，见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

Apache-2.0，见 [LICENSE](LICENSE)。
