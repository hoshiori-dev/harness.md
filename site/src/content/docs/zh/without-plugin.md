---

title: 不装插件使用 Harness Markdown
description: 不安装任何东西，用任意编码 Agent 把 hub 里的一份 Harness Markdown 文档当作参考来用。
order: 4
---

写一份 Harness Markdown 文档要对照规范，读懂一份不用。
所以 [hub](https://hoshiori-dev.github.io/harness.hub/) 里的条目，
任何编码 Agent 都能用，什么都不必装。

## 把条目交给 Agent，再说明目标

1. 在 [hub](https://hoshiori-dev.github.io/harness.hub/) 里挑一个条目，
   复制它的 `SKILL.md` 的地址
   （或从 [hoshiori-dev/harness.hub](https://github.com/hoshiori-dev/harness.hub) 仓库取 `skills/<name>/SKILL.md`），
   或者把这个文件下载到任意位置。
2. 告诉编码 Agent 这个项目要做什么，并把地址或路径给它。
3. 让它把这个条目当作参考，来设计你项目的 harness。

像下面这样说就够了：

```text
这个项目是一个命令行工具，用来在两块硬盘之间同步照片库。请阅读
<地址> 上的 Harness Markdown 文档作为参考，和我一起为这个项目设计 Agent harness。
它写明的前提是为另一类项目写的：先告诉我哪些地方和这个项目对不上，
在创建任何文件之前先给我看计划。
```

最后一句不能省。hub 条目带着原作者设定的前提：
改坏的代价有多大，项目要维护多久，有没有人盯着 Agent 干活。
你的项目总会有几处不一样，所以要看哪些决定的理由建立在那些前提上，
把它们重新过一遍。

条目不必放进你的仓库，也可以同时给 Agent 不止一份。

一个条目是一个目录。`SKILL.md` 就是设计本身，
它可以链接到旁边的其他文件，包括脚本。
这些文件用来说明某个机制可以怎样实现：
让 Agent 给你的项目写一份自己的，不要直接运行它们。

## 建完之后：不需要留着条目

harness 建好之后不依赖这个条目。
项目实际生效的 harness 意图留在 `AGENTS.md` 和
`.agents/knowledge/harness-decisions.md`（有知识文件时）；
至于事实，比如一条命令实际做什么、一个路径是否存在，以代码为准。
项目不需要有自己的 Harness Markdown 文档。

如果想把自己项目的设计写下来分享或当作参考留存，
就让 Agent 写一份描述你现在这套 harness 的 Harness Markdown 文档，
而不是保留当初参考的那个条目。

## 少了什么

不装插件，Agent 靠的是这个条目和它自己的判断。
你少了校验器，少了那些知道每一层怎样设计、怎样建、怎样检查的 skill，
也少了构建之后在干净的上下文里把新文件重读一遍这一步。
对小项目来说，这笔交换往往划算。想手工检查格式的话，
[规范](../../spec/)的最后一节列出了校验器会报告的全部内容。
