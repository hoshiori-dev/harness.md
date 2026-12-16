# Harness Markdown 格式规范

版本：`1.0.0`（本规范自身的版本号采用语义化版本）

**Harness Markdown**（简称 `harness.md`、`harness md`、`harness-md`）
是用于表示、存储和交换软件工程中 Agent harness 设计的文档格式。
它的用途是记录编码 Agent 在特定项目中如何运行：
读取什么知识、调用哪些工具、如何自检工作成果、
受哪些确定性检查保护，以及在什么权限边界内自主行动。
Harness Markdown 是一种独立格式，在目录布局与 frontmatter 上兼容
[Agent Skills 规范](https://agentskills.io/specification)的硬性规则：
它是一个以自身 `name` 命名的目录，主文件为 `SKILL.md`。
在本规范全文中，“一份 Harness Markdown 文档”指整个目录，“其 `SKILL.md`”指该主文件。
本规范定义该文档的布局与语法、元数据契约、自由正文规则与校验规则，并提供编写与阅读指南。
中文版本 `spec.zh.md` 与本规范并排维护；两者在细节上若有出入，以英文规范为准。

## 1. 背景、定义与定位

在实际软件工程中，编码 Agent 具备读写文件、修改代码和执行命令的能力，
并不等于它能安全、可靠地接手具体项目的开发任务。
Agent 要在工程环境里独立工作，需要理解项目的客观条件与约束，
并依赖外部机制获取上下文、调用工具、观察系统反馈、拦截缺陷与遵守协作规则。

这些条件中，许多无法仅凭源代码或模型的通用训练可靠推断。
例如人工审查带宽、内部发布与分支约定、非公开 API 与架构说明、
故障的业务代价、代码库的预期维护周期，以及团队长期演进形成的工程取舍。
如果缺乏明确的设计记录，Agent 要么反复试探敏感边界甚至越权操作，
要么频频停下来请求人类介入。

围绕编码 Agent 建立的运行环境、信息渠道、验证回路与权限边界，
共同构成 **Agent harness**（简称 harness）。
在代码仓库中，harness 通常分散在多个位置实现：
Agent 入口文件（如 `AGENTS.md`）、按需读取的知识文件、脚本与任务入口、
MCP 服务器与工具配置、凭证与沙箱策略、Git Hook、自动化测试及 CI 流水线。
这些产物能让 harness 实际运转，但它们只写出了“运行什么”的最终命令与配置，
没有记录“为什么这样建”的前提与权衡。
同时，具体配置会不断积累历史包袱、局部脚本习惯与平台特例。
把一个仓库的原始配置原封不动复制到另一个项目，
往往会把不匹配的依赖、过时规则与无关复杂度一并带过去。

Harness Markdown 将**设计意图**与**具体实现**分离开来。
它对于 Agent harness 的意义，正像 `DESIGN.md` 或架构设计文档对于软件系统的意义：
以结构化元数据与自然语言正文记录设计决定、前提条件、理由与预期机制。
把设计从单一仓库的运行时配置中抽离出来后，
它就能跨项目存储、版本化与交换，让另一个团队或 Agent 按自身技术栈与约束重建等价的 harness。
文档也可以在正文之外附带脚本、模板等参考资产，用来说明或支撑某项决定。
正文中的设计始终是主体：资产只是供目标项目改写采用的参考副本，
直接照搬配置或原地运行均不在设计之列。

在项目文档体系中，各类文档各有受众与使用时机：

* **`README.md`**：面向人类开发者与使用者；
  说明项目功能、搭建方式与日常开发流程。

* **`AGENTS.md` 与按需读取的 `.agents/knowledge/` 文件**：
  面向在仓库内工作的 Agent；
  `AGENTS.md` 存放即时任务指令、常用命令与路由索引，
  按需知识文件（如 `.agents/knowledge/harness-decisions.md`）
  则记录项目自身的 harness 条件、跨层决策与架构说明。

* **普通操作类 Skill、MCP 与客户端配置**：
  具体的运行时扩展，在触发时向 Agent 注入操作步骤、工具接口或权限边界；
  由于日常高频加载，普通操作类 Skill 保持简短（不超过 500 行、5,000 token）。

* **Harness Markdown**：
  面向**设计、审计、迁移或改进 Agent harness 的人与 Agent** 的按需工程报告；
  记录设计意图、背景前提与跨层因果联系，日常编码任务绝不加载。

本规范只定义文档格式本身：布局、元数据契约、自由正文规则、机械校验规则与写作指南。
它不规定 harness 必须包含哪些组件，不强制任何技术选型，也不替代具体的 harness 设计方法论。
即使文档为所描述的机制附带了脚本或模板，本规范既不要求提供这类资产，也不规定其实现内容，
设计本身依然落在正文中。

## 2. 格式目标与设计原则

本规范的核心目标只有一条：
**作者可以依据本规范写出符合要求的 Harness Markdown 文档；
但读懂这份文档并据此搭建 harness，不依赖本规范，也不依赖任何 Skill、MCP、客户端或校验工具。**

遵循本规范编写文档，能产出外层结构可预期、元数据一致的文档，便于工具检索、归档与检查。
从未见过本规范的读者（其他环境中的开发者或 Agent），
只要能读懂普通 Markdown 技术文档，就能直接理解其中的设计并完成搭建、审计或改写。

围绕这一目标，本格式确立四项设计原则：

1. **轻量约束。**
   规范只定义目录与 `SKILL.md` 的外层结构、六个顶层 frontmatter 键、
   两部分组成的类型标记，以及链接与可达性检查。
   轻量指机械规则极少，而非限制篇幅：`SKILL.md` 及链接到达的 Markdown 文件可按需要写成任意长度。

2. **自由的自然语言正文。**
   整个目录是一个单元。设计采用作者选定的自然语言写在 `SKILL.md` 及它链接到的 Markdown 文件中。
   本格式不设必选章节，不规定标题词汇表或章节顺序，也不检查一级标题数量。

3. **自解释性。**
   元数据键名、类型标记字符串与正文内容都应凭自然语言常识和上下文即可读懂。
   类型标记的两个部分（`[Harness Markdown]` 与 `harness-markdown`）直白点出格式名称：
   没有任何键、代码或取值需要翻查本规范才能理解。

4. **实现中立与可移植。**
   文档记录预期达成的机制与行为边界，而非绑定某一款 Agent 客户端的私有配置语法。
   即便提及特定客户端、模型或工具，也会说明它承担的角色与理由，
   使其他 Agent 能在不同工具链上重建等价设计。
   目录中的脚本或模板始终只是参考副本，绝不原地运行。

正因为正文结构完全自由、交由人与 Agent 自行判断，
本规范在**格式符合性错误（Error）**与**建议性警告（Warning）**之间划出明确界线。
违反目录布局、frontmatter 语法、类型标记或 Agent Skills 硬性规则，会使文档不符合格式。
使用未定义的顶层键、包含 `allowed-tools`、留有失效内部链接或未达文件，仅产生 Warning。
正文的标题与文字内容绝不会触发任何错误或警告。

## 3. 使用方式与生命周期

在生命周期中，Harness Markdown 文档会被创建、转交、在设计 harness 时参考权衡、更新或退役。
本格式对各种用法保持中立，不规定仓库内的流程。
项目完全不必保留自己的 Harness Markdown 文档：
将现行 harness 记录在 `AGENTS.md` 与按需知识文件中的项目，本身就是完整的。

### 3.1 作为参考数据的可移植用法

本格式支持三种主要用法，语法上不偏向其中任何一种：

1. **可移植摘要**：
   团队把全部或部分 harness 设计写下来以便转交他人，可写成单份或多份文档。
   只涵盖部分设计时，在 `description` 与开篇段落中说明覆盖范围。

2. **外部参考**：
   设计或审计 harness 时，人或 Agent 查阅来自设计 Hub 或其他项目的一份或多份文档。
   每份参考就地读取，先对照目标项目自身条件权衡其中决定，
   再生成或更新仓库产物（`AGENTS.md`、知识文件、脚本、Hook、权限、CI 门禁）。

3. **效仿抽象**：
   团队希望搭建类似另一项目的 harness 时，先将该项目的做法提炼为 Harness Markdown，
   从而继承设计决定与理由，避免照搬偶然配置。

无论放在哪里——包括放在代码仓库的知识目录或 skills 目录中——
每一份 Harness Markdown 文档都只是**参考数据**。
它的陈述是供项目对照自身条件权衡的材料，绝不是自动执行的指令，
也不是该仓库的现行 harness 权威。
当文档要求某项仓库里没有的机制时，这并非漂移；是否采纳该机制，由项目自行决定。

在仓库内部，现行的 harness 意图记录在 `AGENTS.md` 与按需知识文件
（如 `.agents/knowledge/harness-decisions.md`）中；
系统当前的实际状态——运行哪些命令、存在哪些文件、CI 实际执行什么检查——
则由代码库、脚本与实际配置文件决定。
未核实仓库实况前，任何人与 Agent 都不得把 Harness Markdown 中的描述当作已经生效的运行时事实。

### 3.2 非入口文件与非常驻上下文

Harness Markdown 文档**不是 Agent 入口文件**。
项目中不应有机制把日常编码、修缺陷或写常规测试的任务路由给它；
它的正文只在设计、审计或调整 harness 时才按需打开。

本规范不规定存放目录。文档可以放在临时目录、设计 Hub、项目目录或 skills 目录中。
是否放进 skills 目录由用户选择，与格式符合性无关：
放进 skills 目录后，客户端会像对待其他 Skill 一样在会话目录里列出它的 `description`，
而正文依然关闭，直到按需任务打开它。
需要注意的是，检查操作类 Skill 的通用检查器可能会对 skills 目录中篇幅较长的 Harness Markdown 发出告警；
这是两类文档之间的预期边界。

名为 `HARNESS.md` 但缺少类型标记的普通 Markdown 文件，
只是普通 Markdown，不是 Harness Markdown 文档。

### 3.3 低频参考的上下文成本权衡

Harness Markdown 虽然复用了 Agent Skills 的目录布局与 frontmatter，
但作者成本权衡与操作类 Skill 不同。
入口文件（`AGENTS.md`）每次任务都加载，操作类 Skill 在日常工作中高频触发，
因此两者都必须精炼（操作类 Skill 保持在 500 行、5,000 token 以内）。
Harness Markdown 只在极少数的 harness 设计、检查或变更任务中打开，
关闭时正文不占任何上下文空间，因此本格式对 `SKILL.md`、
链接到达的文件或章节**不设行数或篇幅上限**。

即便如此，Agent 在执行 harness 任务时一旦打开文档，
所读文件仍会占用当次任务的上下文窗口。
不设长度上限是为了让作者写透前提、权衡与边界条件，减少猜错与返工，
而不是鼓励堆砌套话。

## 4. 文档布局与元数据

为了让文档既能被人和 Agent 直接当作纯文本阅读，
又能被索引工具、代码仓库与设计 Hub 可靠发现，
Harness Markdown 是兼容 [Agent Skills 规范](https://agentskills.io/specification)目录布局、
主文件名与 frontmatter 硬性规则的**独立格式**。
Harness Markdown 校验器所检查的每一条 Agent Skills 规则都在下文写出并标明出处，
使作者只需查阅本规范即可。
一份缺少两部分类型标记的合法 Agent Skill，只是普通 Agent Skill，而非 Harness Markdown 文档。

### 4.1 目录布局、基础语法与存放位置

参照 [Agent Skills 规范](https://agentskills.io/specification)，
一份 Harness Markdown 文档是一个以其 `name` 字段命名的目录，内部包含名为 `SKILL.md` 的主文件。
把设计存放在其他文件名（如 `HARNESS.md`）中而缺少 `SKILL.md` 的目录，
校验会失败（`main-file-missing`）。

`SKILL.md` 必须是 UTF-8 编码的纯文本文件。
YAML frontmatter 必须从 `SKILL.md` 第一行开始，
以独立一行的三个连字符（`---`）起头，到下一个独立一行的 `---` 结束。
两道分隔线之间的文本必须解析为合法的 YAML 映射（键值对）。
结束分隔线之后的全部内容属于 Markdown 正文。
如果起始 `---` 没有匹配的结束 `---`，frontmatter 即为非法，且不存在正文。
校验器接受以下无害差异：开头的 UTF-8 BOM、分隔行行尾的空格或制表符，以及 CRLF 换行。
编写 `SKILL.md` 时，推荐使用无 BOM 的 UTF-8 编码和干净的 `---` 行。

本格式不规定存放位置：无论文档目录放在哪里，校验器检查方式完全相同。
整个目录是一个完整单元。仅包含 `SKILL.md` 的文档同样符合格式，不会被视为不完整。
参照 [Agent Skills 规范](https://agentskills.io/specification)，
可使用 `scripts/`、`references/`、`assets/` 子目录整理配套文件，
但它们既非必需，校验器也不会检查。

### 4.2 Frontmatter 字段与类型标记

frontmatter 只负责标识文档身份，不得用来写入具体设计规则或 harness 机制。
项目约束、工具、反馈回路、门禁与权限边界，
一律写在 `SKILL.md` 的 Markdown 正文或目录内链接到达的 Markdown 文件中。

Harness Markdown 定义了 [Agent Skills 规范](https://agentskills.io/specification)的六个顶层键，
并逐项标注所沿用的规则来源：

| 键 | 必填 | 类型与取值规则 | 作用 | 校验结果 |
| ----- | ----- | ----- | ----- | ----- |
| `name` | 是 | 非空字符串；1 至 64 个字符，仅限 ASCII 小写字母、数字与单个连字符，首尾不得为连字符；须与目录名一致（Agent Skills 规则） | 这份 harness 设计的标识符 | 缺失或为空：`key-missing`（Error）；非字符串：`key-type`（Error）；字符或长度不合法：`name-length` 或 `name-format`（Error）；与目录名不一致：`name-directory`（Error） |
| `description` | 是 | 非空字符串；不超过 1024 个字符（Agent Skills 规则）；必须以 `[Harness Markdown]` 开头 | 说明设计范围、前提、按需触发时机，并排除日常编码任务 | 缺失或为空：`key-missing`（Error）；非字符串：`key-type`（Error）；超过 1024 个字符：`description-length`（Error）；缺少前缀：`marker-prefix`（Error） |
| `license` | 否 | 字符串（Agent Skills 规则） | 声明这份 Harness Markdown 文档本身的许可证，或指向目录中的许可证文件 | 非字符串：`key-type`（Error） |
| `compatibility` | 否 | 字符串；存在时长度为 1 至 500 个字符（Agent Skills 规则） | 说明设计或配套资产对环境或工具链的前提要求（如有） | 非字符串：`key-type`（Error）；为空或超过 500 个字符：`compatibility-length`（Error） |
| `metadata` | 是（用于 `type`） | 键和值均为字符串的扁平 YAML 映射（Agent Skills 规则）；必须包含 `type: harness-markdown`；可含 `version` 及其他键 | 类型标记、设计版本，以及供工具或 Hub 使用的扩展键 | 缺失或 `type` 缺失/不匹配：`marker-type`（Error）；非映射或含非字符串值：`metadata-value`（Error） |
| `allowed-tools` | 否 | 字符串（Agent Skills 规则） | Agent Skills 中的工具预批准字段；设计文档不使用 | 非字符串：`key-type`（Error）；以字符串出现：`key-allowed-tools`（Warning） |

`license` 约束的是这份 Harness Markdown 文档本身，未必与它所描述项目的源代码许可证相同。

每份 Harness Markdown 文档都必须带有由两部分组成的**类型标记**，两部分均必填且区分大小写：

1. `description` 以精确文本 `[Harness Markdown]` 开头。
2. `metadata.type` 为精确字符串 `harness-markdown`。

两类读者各自读取其中一半：Agent 在浏览 skills 目录时在打开文件前先读 `description`，
而工具与索引读取结构化的 `metadata`。两者合起来就能在不打开正文的情况下识别文档。

在 YAML 中，不加引号的 `[` 会开启流式序列，
因此不加引号直接写 `description: [Harness Markdown] ...` 会导致 YAML 解析失败并报 `frontmatter-invalid`。
应当加上引号，或写成折叠块标量（`description: >-`），如下方骨架所示：

```yaml
---
name: <design-name>
description: >-
  [Harness Markdown] <Scope and premises of this design. Use when designing,
  auditing, or adapting a harness for matching constraints; not for routine
  coding tasks.>
metadata:
  type: harness-markdown
  version: "<design-version>"
---
```

**`description` 写作指南**（不由校验器检查）：
在 `[Harness Markdown]` 前缀之后、1024 个字符的上限之内，说明设计的适用范围与前提、
何时在设计或审计 harness 时按需打开，以及明确排除日常编码任务。
只看 `description` 的读者应当能判断这份设计是否契合自己的项目，
并明确知道普通编码任务不要加载它。
校验器只检查 `description` 是否为不超过 1024 个字符且以 `[Harness Markdown]` 开头的非空字符串，
不对前缀之后的措辞作任何报告。

### 4.3 Frontmatter 规则与 metadata 空间

顶层键与 `metadata` 的机械校验规则如下：

* **必填与可选标量键**：
  `name` 和 `description` 是必填的非空字符串（仅含空白字符视为空）。
  `license`、`compatibility` 与 `allowed-tools` 为可选键；存在时都必须是 YAML 字符串。

* **`name`、`description` 与 `compatibility` 的硬性规则**：
  遵循 [Agent Skills 规范](https://agentskills.io/specification)，违反以下任一条均为 Error。
  `name` 必须为 1 至 64 个字符，仅限 ASCII 小写字母（`a-z`）、数字（`0-9`）和单个连字符（`-`），
  首尾不得为 `-`，不得包含连续连字符（`--`），且必须等于存放 `SKILL.md` 的目录名。
  `description` 不得超过 1024 个字符（含 `[Harness Markdown]`）。
  `compatibility` 一旦出现，长度必须为 1 至 500 个字符（空字符串为 Error）。
  所有长度均按 Unicode 码点计数，
  因此 600 个汉字即便在 UTF-8 中超过 1024 字节，仍计为 600 个字符。

* **未知键、`allowed-tools` 与重复顶层键**：
  除六个已定义键外，任何顶层键都触发 Warning（`key-unknown`）而非 Error，
  并提示移入 `metadata`（若顶层出现 `version`，则指向 `metadata.version`）。
  当 `allowed-tools` 以字符串形式出现时，无论取何值，校验器只报告 Warning（`key-allowed-tools`）而不报 `key-unknown`，
  因为设计文档只供阅读，不授予任何工具权限；若其值不是字符串，则只报 `key-type`。
  顶层键重复出现属于 Error（`key-duplicate`）。

* **`metadata`、`metadata.version` 与扩展键**：
  遵循 [Agent Skills 规范](https://agentskills.io/specification)，
  `metadata` 必须是所有值均为字符串的扁平 YAML 映射。
  若 `metadata` 不是映射，校验器仅报告 `metadata-value`（不同时报告 `marker-type`）。
  若 `metadata` 内任意键的值不是字符串（列表、嵌套映射、数字、布尔值或 `null`），
  校验器对该键报告 `metadata-value`。
  形如数字的值（例如 `"1.0"`）必须加引号，因为 YAML 会把未加引号的 `1.0` 解析成数字。
  设计自身的版本写在 `metadata.version` 中，为自由字符串（如 `"alpha"`、`"2026-11"` 或 `"3"`），
  校验器不作解析或大小比较。
  除 `metadata.type` 与字符串值检查之外，校验器不解释 `metadata` 内的键，
  也不会将它们报告为未知键或重复键（即使重复出现或与顶层键同名）。
  Hub 或平台约定的扩展键（如 `tags`）由对应平台自行检查，不影响格式符合性。

### 4.4 多文件链接与参考资产

Harness Markdown 目录可以在 `SKILL.md` 之外存放其他文件：
包括承载正文的额外 Markdown 文件，以及脚本在内的各类资产。

**多文件相对链接等价性**：
目录中凡是由 `SKILL.md`（或递归地由其他已到达的 Markdown 文件）通过相对链接到达的 Markdown 文件，
都属于文档的一部分，与 `SKILL.md` 的正文具有同等地位。
作者可以把设计全写在 `SKILL.md` 中，也可以按主题拆到目录内的链接文件中。

**参考副本资产**：
正文之外附带的资产在任何文档中始终只是**参考副本**。
资产绝不是任何项目 harness 的现行实现，也绝不原地运行：
项目的任何命令、Hook 或检查都不得直接调用 Harness Markdown 目录里的脚本。
如果项目需要某个资产提供的功能，必须由项目明确决定后，改写并保留一份属于自己的副本。

附带资产时遵循四条写作建议（校验器不检查，由审查把关）：

* 每份资产都紧扣文档主题。
* 不依赖某一个具体项目的内部数据。
* 优先选择长期稳定的产物。
* 若实在无法避免包含项目特定占位信息，在 `SKILL.md`（或引入它的正文中）说明需要替换什么以及如何替换。

## 5. 自由的自然语言正文

`SKILL.md` 的 Markdown 正文与目录内通过相对链接到达的其他 Markdown 文件，
共同完整呈现 harness 设计。
它的结构规则只有一句话：**正文是完全自由的自然语言报告，不设任何必选章节，
没有规定的标题词汇表或章节顺序，不检查一级标题数量，也没有行数上限。**

作者应根据主题和所用语言自然组织标题与行文，无论英文、中文还是其他语言。
文档可以有一个一级标题、多个一级标题或没有一级标题；
可以在任意层级使用自定义标题、在不同子主题中复用相同标题，或拆成多个链接 Markdown 文件。
校验器对标题、语言和正文结构不做任何检查。

当设计涉及多个方面或面向复用时，应按**可组合的主题原子性**来组织标题与链接文件：
每个主题或链接文件聚焦一个内聚的工程关注点（如一类门禁、一条验证回路或一处权限边界），
便于独立阅读、权衡与组合，而不把不相关的主题缠在一起。

本规范中的正文写作指南不新增任何校验规则或必填字段。
为避免作者照抄死板模板，本规范**不包含任何一份完整的 Harness Markdown 填写示例文档**。

## 6. 编写与阅读指南

由于校验器不审查正文质量或设计充分性，清晰度取决于作者如何写、读者如何读。
本章全部内容均面向人与 Agent 提供沟通指导，**不构成任何机器校验规则或必填字段**。

### 6.1 语体与因果结构

采用**简明客观的工程报告与人机共读手册语体**：
直截了当的陈述句，让工程师与编码 Agent 都能顺畅通读。
避免寒暄客套与宣传润色，也避免删掉因果理由的电报式 Agent 缩写黑话。

按因果链组织设计说明——**范围/前提 → 决定 → 理由 → 机制/示例**：

1. **范围与前提**：促使这项决定成立的项目客观条件、约束或风险。
2. **决定**：harness 确立了什么边界、规则或不变量。
3. **理由**：为什么相比替代方案，这种权衡更契合上述前提。
4. **机制或示例**：harness 通过哪项检查、反馈回路、路由规则或简短行内示例落地该决定。

在机制旁边直接交代它依赖的前提，不要为了格式对称在无关段落机械重复同一背景。
两段对比草图可以说明前提如何驱动设计：

* 因为支付模块与外部合规团队共同维护，且变更事故代价极高（范围/前提），
  所以要求凡涉及该目录的改动必须通过专门的静态检查，且禁止 Agent 自行合并分支（决定）；
  确定性拦截能堵住未经审查的边界疏漏，同时不拖慢无关服务（理由与机制）。

* 因为仓库是预期寿命两个月的内部原型，且全程有工程师实时结对把关（范围/前提），
  所以 harness 省去预提交门禁与回归套件，只保留快速的本地单测反馈（决定）；
  重型门禁对迭代速度的损耗超过风险本身所需（理由与机制）。

### 6.2 区分设计意图与偶然实现细节

把架构层面的**设计意图**与源环境的**偶然实现**区分开。
说明为什么需要一条幂等的本地验证命令或一道人工确认门禁，
比直接贴一段没有解释的 CI YAML 或脚本胶水更容易跨技术栈迁移。

写清意图不代表只能写空泛原则。
当具体路径、CLI 契约、工具接口或客户端约束本身就是设计锁定的目标时，应准确写出。
当仓库不同局部采取不同策略时（例如核心库要求严格门禁，实验沙盒放宽检查），
就地写明局部差异与理由。
同样的尺度也适用于参考副本资产：正文承载设计意图，
资产只是供改写参考的材料，而非现成的线上配置。

### 6.3 按自然主题组织而非生硬分栏

运行时能力、知识检索、自检反馈、确定性门禁与行动权限常常围绕同一条工程工作流交织运作。
与其把一条完整的因果链生硬拆进彼此隔离的栏目，不如按报告所用语言的自然主题组织正文：
在最清楚的位置把共用的验证脚本介绍一次，在讨论门禁或权限时直接引用即可；
也可以把各自独立的主题拆进链接文件，以便模块化复用。

### 6.4 对缺省与未声明事项的审慎解释

任何自由文本报告都不可能穷尽工程项目的所有细节。
人与 Agent 在阅读一份 Harness Markdown 文档时，须遵守三条审慎原则：

1. **缺少某个主题标题不等于禁用该机制。**
   没有单列门禁或长期维护的标题，绝不代表设计禁止它们；
   相关意图完全可能写在其他标题下或另一个链接文件里。
   如果 `SKILL.md` 链接了目录中一个并不存在的文件，应将该主题视为未作说明，切勿自行猜测内容。

2. **未提及的操作不等于默认授权。**
   如果文档对高风险或越界操作（如推送远端主干分支、修改生产配置、访问受限外部服务）只字未提，
   绝不能把沉默当作允许。应结合项目背景采取保守做法，或向人类确认。

3. **设计充分性由工程审查判断。**
   反馈回路是否闭合、门禁严厉程度是否匹配项目风险、信息是否足以建出可用的 harness，
   以及附带资产是否可用并符合写作建议，属于工程评审结论，而非格式校验器的裁定。

## 7. 符合性与校验

校验的基本单元是目录。
符合性完全取决于 Error：
**只要校验器对目录报告零个 Error，文档即符合本格式。**
Warning 只针对元数据与内部链接给出提示，不影响格式符合性。

**格式符合性**与**设计充分性**彼此独立。
通过校验只证明目录满足布局、UTF-8、frontmatter、类型标记与链接规则；
设计本身是否合理、完整或适用于具体项目，由工程审查判断。

### 7.1 错误（Error：导致格式不符合）

出现以下任一情形时，校验器必须按所示精确代码报告 Error，目录被判定为不符合本格式。
Markdown 正文中的任何问题都不构成错误。

1. **`encoding-invalid`**：
   `SKILL.md` 不是合法的 UTF-8 文本
   （校验器只报告此项并停止检查该目录）；
   或者由 `SKILL.md` 链接到达的某个 Markdown 文件不是合法的 UTF-8 文本
   （校验器对该文件报告 `encoding-invalid`，不读取其中的链接，继续检查目录其余部分）。

2. **`main-file-missing`**：
   目录中没有 `SKILL.md` 文件。
   校验器仅在目录第 1 行报告此项，不再检查该目录其余内容。

3. **`frontmatter-missing`**：
   `SKILL.md` 没有在第一行以独立 `---` 分隔行开头。

4. **`frontmatter-invalid`**：
   起始 `---` 没有匹配的结束 `---` 分隔行
   （此时不存在正文，且 `frontmatter-invalid` 是该目录唯一的发现）；
   或者分隔线之间的内容为空、不是合法 YAML，或不是 YAML 映射。
   当 `description` 以未加引号的 `[Harness Markdown]` 开头（YAML 会将其解析为畸形列表）时，
   校验器报告 `frontmatter-invalid`，并在消息中提示加引号或使用块标量。

5. **`key-missing`**：
   `name` 或 `description` 缺失、值为 `null`、为空字符串，或只含空白字符。
   当 `description` 缺失或为空时，不同时报告 `marker-prefix`。

6. **`key-type`**：
   `name`、`description`、`license`、`compatibility` 或 `allowed-tools` 存在，
   但值不是 YAML 字符串（如数字、布尔值、列表、映射，或可选键取值为 `null`）。
   当 `allowed-tools` 不是字符串时，仅报告 `key-type`（不报告 `key-allowed-tools`）。

7. **`key-duplicate`**：
   同一顶层键在 frontmatter 中出现多次。

8. **`name-format`**：
   `name` 包含 ASCII 小写字母（`a-z`）、数字（`0-9`）和连字符（`-`）之外的字符，
   以 `-` 开头或结尾，或包含连续连字符（`--`）。

9. **`name-length`**：
   `name` 超过 64 个字符（按 Unicode 码点计）。

10. **`name-directory`**：
    `name` 与存放 `SKILL.md` 的目录名不一致；消息应同时给出两者。

11. **`description-length`**：
    `description` 超过 1024 个字符（按 Unicode 码点计，含 `[Harness Markdown]`）。

12. **`compatibility-length`**：
    `compatibility` 存在且为空字符串（0 个字符）或超过 500 个字符（按 Unicode 码点计）。

13. **`marker-prefix`**：
    `description` 是非空字符串，但未以精确文本 `[Harness Markdown]` 开头（区分大小写）。

14. **`marker-type`**：
    `metadata` 缺失、缺少 `type` 键，或 `metadata.type` 不是精确字符串 `harness-markdown`（区分大小写）。
    若 `metadata` 存在但不是映射，仅报告 `metadata-value`，不报告 `marker-type`。

15. **`metadata-value`**：
    `metadata` 不是 YAML 映射，或 `metadata` 内部某个值不是 YAML 字符串
    （如列表、嵌套映射、未加引号的 `1.0` 等数字、布尔值或 `null`）。

### 7.2 警告（Warning：不影响格式符合性）

出现以下任一情形时，校验器报告所示精确代码的 Warning；文档仍然符合本格式。
正文标题或文字绝不触发任何警告。

1. **`key-unknown`**：
   frontmatter 包含六个已定义键
   （`name`、`description`、`license`、`compatibility`、`metadata`、`allowed-tools`）之外的顶层键。
   消息提示将其移入 `metadata`；若键名为 `version`，则指向 `metadata.version`。

2. **`key-allowed-tools`**：
   `allowed-tools` 以字符串形式出现在 frontmatter 中，无论取何值（不再报告 `key-unknown`）。

3. **`link-missing`**：
   `SKILL.md` 或已到达的 Markdown 文件中的相对链接指向目录内不存在的路径；
   报告在链接所在行（引用式链接报告在链接定义所在行）。

4. **`file-unreachable`**：
   目录中的某个文件未能通过任何受检链接从 `SKILL.md` 或已到达的 Markdown 文件到达；
   报告在该文件第 1 行。

### 7.3 不检查与无报告范围

为保障自由表达与平台独立性，校验器**不得**对以下内容报告任何错误或警告：

* **任何类型的标题**：
  缺少、单个或多个 H1 标题；缺失、重复、自定义、翻译或任意顺序的 H2–H6 标题；
  Setext 标题；以及目录中任何文件里的标题。

* **正文内容、语言与长度**：
  使用的自然语言、任何章节里的正文（哪怕章节为空），以及 `SKILL.md` 或链接文件的行数或字数。

* **主题所在文件与子目录名**：
  哪个文件存放哪个主题，以及配套文件放在 `scripts/`、`references/`、`assets/` 还是自定义子目录中。

* **`description` 在 `[Harness Markdown]` 之后的措辞**：
  前缀后面的文字是否遵循描述写作建议。

* **`metadata` 中除 `type` 与字符串值之外的内容**：
  `metadata` 内部的键名与取值（包括 `metadata.version`）、`metadata` 内的重复键、
  与顶层键同名的 `metadata` 内部键，以及平台特定的扩展规则。

* **目录存放位置**：
  设计 Hub、知识目录、skills 目录，或任何仓库之外的临时目录。

* **设计充分性与资产**：
  设计是否准确、完整或可搭建，是否点名特定工具或客户端，以及附带资产是否可用或符合写作建议。

### 7.4 链接与可达性检查的边界

检查内部链接（`link-missing`）与可达性（`file-unreachable`）时，校验器遵循以下边界：

* **读取链接的文件**：
  从 `SKILL.md` 的 Markdown 正文读取链接，并递归地从由此到达的每个 Markdown 文件读取链接。
  文件名以 `.md` 或 `.markdown` 结尾（不区分大小写）的文件视为 Markdown 文件。
  名称以点号（`.`）开头的文件不读取链接，指向目录之外的符号链接绝不打开。

* **受检的链接语法**：
  行内链接、图片与引用式链接计入检查
  （引用式链接通过链接定义计入，目标缺失时报告在定义所在行）。
  行内代码、围栏代码块、缩进代码块、HTML 注释与原始 HTML 中的文本不视为链接。

* **不作检查的链接**：
  带有 URI 方案的链接（`https:`、`mailto:` 等）、绝对路径（以 `/` 开头）、
  纯片段链接（`#topic`），以及解析后越出文档目录的相对链接均不检查，无论目标是否存在。

* **片段标识符**：
  指向目录内部的相对链接若带有 `#fragment` 后缀，检查目标是否存在时忽略该后缀；目标文件仍计为已到达。

* **可达性**：
  目录中的文件被 `SKILL.md` 的受检链接指向，或递归被已到达 Markdown 文件的受检链接指向，即计为已到达。
  仅被未到达文件链接的文件仍会触发 `file-unreachable`，连同该未到达文件自身一起报告。

* **指向目录的链接**：
  指向文档内部子目录的相对链接，只要该目录存在即视为解析成功（不报 `link-missing`），
  但不会继续展开，也不使其中的文件计为已到达。

* **点号开头的名称**：
  名称以点号开头的文件与目录（如 `.gitkeep` 或 `.cache/data.json`）既不检查可达性，也不读取链接。

* **主文件不可读或 frontmatter 未闭合**：
  当 `SKILL.md` 触发 `encoding-invalid` 或 frontmatter 未闭合（`frontmatter-invalid`）时，
  不读取任何链接，也不对目录报告可达性警告。
  当已到达的 Markdown 文件触发 `encoding-invalid`时，
  校验器对该文件报告 `encoding-invalid`，不读取其中的链接，并继续检查目录其余部分。

### 7.5 校验器接口、输出与实现

校验器以非交互方式运行，提供包含用法示例的 `--help`，
将发现输出到 stdout，将诊断信息输出到 stderr。
它要求传入**一个或多个**参数，每个参数是一个目录路径，或代表其所在目录的 `SKILL.md` 文件路径。
传入**零个路径**或任何无效路径（不存在的路径，或既不是目录也不是 `SKILL.md` 的文件）均视为参数错误：
校验器向 stderr 打印错误原因，不做任何校验，并以 `2` 退出。

每条发现包含严重级别（`error` 或 `warning`）、第 7.1 与 7.2 节定义的稳定代码、
说明问题与修复方式的消息，以及所涉文件与从 1 计数的行号：

```text
path:line: severity[code]: message
```

涉及整个文件的发现行号为 `1`；`main-file-missing` 使用目录路径与行号 `1`。
单次运行可检出的全部问题一并输出，排序为 `SKILL.md` 优先，其余文件按路径排序，同一文件内按行号升序排列。

退出状态码与选项：

* 零错误退出 `0`，至少一个错误退出 `1`，参数错误退出 `2`。
* `--strict`：除错误外，报告任何警告时也退出 `1`。
* `--json`：以 JSON 输出发现，每个受检目录一个对象，
  每条发现除 `line`、`severity`、`code`、`message` 外，
  还携带相对于该目录的 `file` 路径（`main-file-missing` 为 `SKILL.md`）。

两个官方实现共同落地本规范：随插件分发给用户的 Python 校验器，以及用于仓库检查的 TypeScript 校验器。
两者各自维护一套单元测试，覆盖第 7.1 与 7.2 节列出的全部发现代码。
