import type { Lang } from "../lib/paths";

const en = {
  siteDescription:
    "Harness Markdown (HARNESS.md) records the design of a project's agent harness in free-form, Agent Skills-compatible prose. Read the specification, browse the hub, or install the plugin.",
  nav: { spec: "Specification", hub: "Hub", plugin: "Plugin" },
  navLabel: "Main",
  skip: "Skip to content",
  languageMenu: "Language",
  externalSite: "external site",
  // Punctuation for generated lists ("label: value", "name (note)").
  colon: ": ",
  parens: (text: string) => ` (${text})`,
  actions: {
    copy: "Copy Markdown",
    copied: "Copied",
    more: "More page actions",
    menu: "Page actions",
    copyAs: "Copy as Markdown",
    viewAs: "View as Markdown",
    newTab: "opens in a new tab",
    source: "View source on GitHub",
    copyFailed: "Copy failed. Open “View as Markdown” and copy the text from there.",
  },
  footer: { source: "Source on GitHub", license: "Apache-2.0 licence" },
  home: {
    heading: "What Harness Markdown is",
    what: [
      "Harness Markdown (<code>HARNESS.md</code>) records the design of a project's agent harness: where a coding agent runs, what it reads, how it checks its own work, what stops a bad change, and what it may do without asking. The entrypoint, knowledge files, permission settings, hooks, and CI checks implement that design.",
      "A Harness Markdown document is a directory whose main file is <code>SKILL.md</code>, compatible with Agent Skills frontmatter and directory rules, with a free-form report body in whatever language and headings suit the design. You write one to pass a project's design on, weigh an outside design from the hub as a reference, or capture another project's design without copying its files. Every document is reference data with no anchor role: a project keeps its live harness intent in <code>AGENTS.md</code> and on-demand knowledge files, and needs no Harness Markdown document of its own.",
      "The specification helps you write a Harness Markdown document; reading one does not depend on it. An agent that has never seen the specification, with no plugin installed, can still read the report and act on it.",
    ],
    nextHeading: "Where to go next",
    next: [
      {
        path: "/spec/",
        external: false,
        label: "Read the specification",
        note: "The whole format, on one page.",
      },
      {
        path: "",
        external: true,
        label: "Browse the hub",
        note: "Ready-made designs on the hub's own site, to give your coding agent as a reference.",
      },
      {
        path: "/plugin/",
        external: false,
        label: "Install the plugin",
        note: "Skills that design, build, extract, and audit a harness in Claude Code, Codex, and Antigravity.",
      },
    ],
  },
  spec: {
    title: "Specification",
    description:
      "The Harness Markdown format specification: what the format is for, Agent Skills-compatible frontmatter, free-form body guidance, and what a validator reports.",
    toc: "On this page",
  },
  plugin: {
    title: "Plugin",
    nav: "Plugin documentation",
  },
  notFound: {
    title: "Page not found",
    body: "There is nothing at this address.",
    home: "Go to the home page",
  },
};

type Strings = typeof en;

const zh: Strings = {
  siteDescription:
    "Harness Markdown（HARNESS.md）以自由书写的报告记录项目的 Agent harness 设计，并兼容 Agent Skills frontmatter。可以阅读格式规范、浏览 Hub，或安装插件。",
  nav: { spec: "规范", hub: "Hub", plugin: "插件" },
  navLabel: "主导航",
  skip: "跳到正文",
  languageMenu: "语言",
  externalSite: "外部站点",
  colon: "：",
  parens: (text: string) => `（${text}）`,
  actions: {
    copy: "复制 Markdown",
    copied: "已复制",
    more: "更多页面操作",
    menu: "页面操作",
    copyAs: "复制为 Markdown",
    viewAs: "查看 Markdown 版本",
    newTab: "在新标签页打开",
    source: "在 GitHub 上查看源文件",
    copyFailed: "复制失败。请打开“查看 Markdown 版本”，从那里复制全文。",
  },
  footer: { source: "GitHub 源码", license: "Apache-2.0 许可证" },
  home: {
    heading: "Harness Markdown 是什么",
    what: [
      "Harness Markdown（<code>HARNESS.md</code>）记录一个项目的 Agent harness 设计：编码 Agent 在哪里运行，读什么，怎样检查自己的工作，什么会拦住一次错误的改动，哪些事它可以不问就做。入口文件、知识文件、权限配置、Hook 和 CI 检查据此搭建。",
      "一份 Harness Markdown 文档是一个主文件为 <code>SKILL.md</code> 的目录，兼容 Agent Skills 的目录和 frontmatter 规则，正文是自由书写的工程报告，标题和语言按设计需要来定。它可以用来把项目的设计交给别人，把 hub 里的外部设计拿来作参考，或者提炼另一个项目的设计而不照搬它的文件。每份文档都只是参考资料，不承担锚定角色：项目把实际生效的 harness 意图留在 <code>AGENTS.md</code> 和按需读取的知识文件里，不需要自己留一份 Harness Markdown。",
      "写 Harness Markdown 时可以对照规范，读懂它不靠规范。Agent 即使从没见过规范，也没装任何插件，照样能读懂这份报告并照着做。",
    ],
    nextHeading: "接下来看什么",
    next: [
      { path: "/spec/", external: false, label: "阅读规范", note: "完整的格式定义，一页读完。" },
      {
        path: "",
        external: true,
        label: "浏览 hub",
        note: "独立站点上的现成设计，可以作为参考交给编码 Agent。",
      },
      {
        path: "/plugin/",
        external: false,
        label: "安装插件",
        note: "一组 skill，在 Claude Code、Codex 和 Antigravity 里设计、构建、提取和审计 harness。",
      },
    ],
  },
  spec: {
    title: "规范",
    description:
      "Harness Markdown 格式规范：格式的定位、兼容 Agent Skills 的 frontmatter、自由正文写作指引，以及校验器报告什么。",
    toc: "本页目录",
  },
  plugin: {
    title: "插件",
    nav: "插件文档",
  },
  notFound: {
    title: "找不到页面",
    body: "这个地址下没有内容。",
    home: "回到首页",
  },
};

const strings: Record<Lang, Strings> = { en, zh };

export function ui(lang: Lang): Strings {
  return strings[lang];
}
