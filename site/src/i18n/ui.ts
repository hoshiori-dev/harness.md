import type { Lang } from "../lib/paths";

/** The thirteen second-level headings the specification recommends, in order (spec/spec.md section 5.2). */
export const SECTIONS = [
  "Context",
  "Invariants",
  "Style",
  "File Structure",
  "Environment",
  "Knowledge",
  "Feedback",
  "Gates",
  "Authority",
  "Completion",
  "Entropy",
  "Open Questions",
  "References",
] as const;

const en = {
  siteDescription:
    "A HARNESS.md records the design of a project's agent harness. Read the format specification, browse ready-made designs on the hub, or install the plugin.",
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
    heading: "What a HARNESS.md is",
    what: [
      "A <code>HARNESS.md</code> records the design of a project's agent harness: where a coding agent runs, what it reads, how it checks its own work, what stops a bad change, and what it may do without asking. The entrypoint file, the permission files, the hooks, and the CI configuration are built from it.",
      "Most often a HARNESS.md is a portable design. You write one to hand all or part of a project's harness design to others, you give one from the hub to your coding agent as a reference while it designs your project's harness with you, or you capture the design of a project you want to imitate without copying its implementation. A project may also choose to keep one as an anchor document, named in its entrypoint file: the lasting record of its design, changed rarely and opened only to check the harness for drift or to improve it. A project needs none of its own.",
      "The specification is there to help you write a <code>HARNESS.md</code>; reading one does not depend on it. An agent that has never seen the specification, with no plugin installed, can still read the file and act on it.",
    ],
    skeletonHeading: "What is in the file",
    skeletonLead:
      "A short frontmatter with the file's name and description, then a title, an introduction, and prose under whatever headings suit the design. The specification recommends these thirteen headings, in this order. None is required.",
    questions: [
      "the facts that shape the design: cost of a mistake, team, platform",
      "rules every task follows",
      "what the code should look like so agents can work in it",
      "the directories and files the design requires",
      "where the agent runs and what it can reach",
      "what the agent reads, and when",
      "how the agent verifies its own work",
      "the checks that stop defects",
      "what the agent may do on its own, and what needs a human",
      "how a goal is agreed, and what counts as done",
      "how the harness stays true to the code",
      "what is still undecided",
      "the material the design drew on",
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
      "The HARNESS.md format specification: what the format is for, the frontmatter, the recommended sections, and what a validator reports.",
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
  siteDescription: "HARNESS.md 记录一个项目的 Agent harness 设计。可以阅读格式规范、去 Hub 找现成条目，或安装插件。",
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
    heading: "HARNESS.md 是什么",
    what: [
      "<code>HARNESS.md</code> 记录一个项目的 Agent harness 设计：编码 Agent 在哪里运行，读什么，怎样检查自己的工作，什么会拦住一次错误的改动，哪些事它可以不问就做。入口文件、权限文件、Hook 和 CI 配置都照着它来建。",
      "多数时候它是一份可移植的设计：把一个项目的全部或部分 harness 设计写下来交给别人；从 hub 里挑一份交给编码 Agent，作为它和你一起设计项目 harness 时的参考；或者把想模仿的项目的设计提炼出来，而不照搬它的实现。项目也可以自己决定留一份当作锚定文档，并在入口文件里点名：长期的设计记录，很少改动，只在检查 harness 有没有漂移或者要改进它的时候才打开。项目不需要有自己的一份。",
      "写 <code>HARNESS.md</code> 时可以对照规范，读懂它不靠规范。Agent 即使从没见过规范，也没装任何插件，照样能读懂这份文件并照着做。",
    ],
    skeletonHeading: "文件里有什么",
    skeletonLead:
      "开头是一段简短的 frontmatter，写明文件的名称和说明；后面是标题、一段导言和正文，正文用哪些标题由设计决定。规范推荐下面十三个标题和这个顺序，没有一个是必选的。",
    questions: [
      "影响设计的项目条件：出错的代价、团队、平台",
      "每个任务都要遵守的规则",
      "代码应该是什么样，Agent 才能在里面工作",
      "设计要求的目录和文件",
      "Agent 在哪里运行，能碰到什么",
      "Agent 读什么，什么时候读",
      "Agent 怎样验证自己的工作",
      "拦住缺陷的检查",
      "哪些事 Agent 可以自己做，哪些需要人",
      "怎样对齐目标，怎样算做完",
      "harness 怎样与代码保持一致",
      "还没有决定的事",
      "这份设计依据的资料",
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
    description: "HARNESS.md 格式规范：格式的定位、frontmatter、推荐章节，以及校验器报告什么。",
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
