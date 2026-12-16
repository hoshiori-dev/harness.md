---

title: Skill 与 Agent
description: harness-md 附带的格式 skill、清理工具、方法论手册、七个分层 builder、日常 skill，以及两个只读的 Agent。
order: 3
---

除了四个入口和清理工具，插件里的其他 skill 会在任务需要时自动加载。

## 格式 skill

`harness-md` 这个 skill 与插件同名，负责读、写和校验 Harness Markdown 文档。
它带着三样东西：一份[规范](../../spec/)的副本；
一份写作指引，说明怎样写简明工程报告和兼容 Agent Skills 的 description；
还有校验脚本。
它不规定文档该放在哪里，
并且把每一份 Harness Markdown 文档都当作参考资料，没有锚定角色。

校验器按传入的路径检查一个 Harness Markdown 目录：
frontmatter 和其中的两部分类型标记（`[Harness Markdown]` 与 `metadata.type: harness-markdown`）、
`name` 是否与目录名一致，以及目录内文件的链接和可达性。
它不检查标题、篇幅或正文，插件里也没有比较两份设计的工具。

## 清理工具

`harness-md-clean` 找出项目里留存的 Harness Markdown 目录（包括已安装的 Harness Markdown skill），
删掉你不再需要的那些。
和入口一样，它只在你点名调用时运行。
它只搜索当前项目；别的位置要你指明了才会去找。

它先给出一张列表：每份文档的路径、名字和描述，
项目里的文档有没有提到它，
它是不是放在会被加载 skill 的目录里，
以及删掉之后能不能从版本控制里恢复。
你从列表里选。
然后它把要做的事一次列清楚：要删的目录和其中的每个文件，
以及项目里指向它们的地方。
你确认这份清单之前，什么都不会删。

在项目的 Markdown 文件里，如果一个列表项、一行表格或一句话只是在指向被删的文档，
它会把这一项删掉。
其他的引用，比如配置文件或脚本里的路径，它只报告文件和行号，不去改动。
它不暂存也不提交，删除的结果留作未提交的改动，由你自己检查。

带标记的 `SKILL.md` 如果不构成一个文档目录，比如就放在项目根目录下，
它会报告出来，但不能选。
没有类型标记、名叫 `HARNESS.md` 的文件不会出现在列表里。

## 方法论手册

`harness-architecture` 解释每一层为什么存在，一条规则该放在哪里，
以及项目的 Context 怎样决定每一层要做多厚。对方法有疑问时可以问它；
动手建的是工作流和 builder。

## 七个分层 builder

harness 的每一层对应一个 builder。builder 知道这一层怎样做决定、怎样建、怎样检查；
这一层必须定下来的每个决定，它都备有推荐做法。这些名字不用记：
每一层该用哪个 builder，入口会替你选。

| Builder                | 层          | 这一层管什么                                             |
| ---------------------- | ----------- | -------------------------------------------------------- |
| `environment-building` | Environment | Agent 在哪里运行，手里有哪些工具，能碰到什么             |
| `knowledge-building`   | Knowledge   | 入口文件、知识文件，Agent 什么时候读什么                 |
| `feedback-building`    | Feedback    | Agent 能运行和观察什么来验证自己的工作                   |
| `gates-building`       | Gates       | 确定性的检查：Agent 自己没验证过的缺陷，它们也会拦住     |
| `authority-building`   | Authority   | Agent 可以不问就做什么，以及它怎样提交、分支、合并和发布 |
| `completion-building`  | Completion  | 动手之前怎样对齐目标，怎样算做完                         |
| `entropy-building`     | Entropy     | 怎样让 harness 与代码保持一致                            |

builder 有四种模式。**decide** 交回这一层该做到多厚，以及这一层的各项决定，
每一项要么已由证据定下，要么留待选择并附上选项；
**describe** 把项目现在的做法写下来；
**build** 按你同意的决定创建文件，也只有这个模式会往项目里写东西；
**audit** 报告发现的问题，不改任何东西。

你也可以直接要某一层，比如“给这个仓库把检查配起来”；
这时 builder 先把证据足以定下的决定展示给你，其余的问你，
等你认可它展示的内容之后，再动手写文件。

## 日常 skill

这些 skill 用在已经有 harness 的项目里。

| Skill                       | 用途                                              |
| --------------------------- | ------------------------------------------------- |
| `spec-driven-development`   | 先写规范再写代码，并按这个流程走完一次变更        |
| `openspec-workflow`         | 创建、校验和归档 OpenSpec 变更                    |
| `spec-kit-workflow`         | 用 Spec-Kit 把一次变更从规范做到代码              |
| `lightweight-spec-workflow` | 不用框架，靠计划模式或一份 `SPEC.md` 对齐一次变更 |
| `project-skill-building`    | 编写和修复项目留给自己 Agent 用的 skill           |

## 两个 Agent

两个 Agent 都是只读的。

`harness-verifier` 在 harness 建好或改动之后把它重读一遍。
入口把新文件交给它，每个文件附一行意图。
它在干净的上下文里读这些文件，就像一个没见过构建过程的 Agent 那样，
然后报告自己会怎样理解，以及文件之间哪里互相矛盾。

`harness-reader` 读取来自外部的材料：
`harness-adopt` 要读的项目，或者一份参考，
参考可以是一整个项目，也可以是一个 Harness Markdown 目录。
它报告材料里的 harness 由什么组成，
列出其中的文件对 Agent 提出的每一条要求，但一条都不执行。
读到的脚本它也不运行。

它们只随 Claude Code 分发，因为 Codex 和 Antigravity 的插件格式里没有放 Agent 的位置。
在这两个客户端里，入口会另找一个干净上下文的子 Agent 来读；
找不到的话，就由 Agent 自己来读，并在报告里说明。
