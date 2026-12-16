<div align="center">

<h1>harness.md</h1>

<p><strong>Design, build, and share a project's coding-agent harness together.</strong></p>

<p><a href="https://agent-plugins.org"><img src="https://img.shields.io/badge/Agent_Plugins-v1.0.0-111827?style=flat-square" alt="" title="Agent Plugins v1.0.0"></a>&nbsp;<img src="https://img.shields.io/badge/clients-Codex_%C2%B7_Antigravity_%C2%B7_Claude_Code-1f6feb?style=flat-square" alt="" title="Supported clients: Codex, Antigravity, Claude Code">&nbsp;<a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-2da44e?style=flat-square" alt="" title="License: Apache-2.0"></a>&nbsp;<a href="https://hoshiori-dev.github.io/harness.md/"><img src="https://img.shields.io/badge/website-harness.md-0969da?style=flat-square" alt="" title="Website"></a>&nbsp;<a href="https://github.com/hoshiori-dev/harness.hub"><img src="https://img.shields.io/badge/hub-harness.hub-6e40c9?style=flat-square" alt="" title="Official Hub"></a></p>

<p><strong>English</strong> · <a href="README.zh.md">简体中文</a></p>

<p><a href="#installation">Installation</a> · <a href="#entry-points--scenarios">Entry Points &amp; Scenarios</a> · <a href="#why-it-works-this-way">Why It Works This Way</a> · <a href="#whats-included">What's Included</a></p>

</div>

A project's agent harness is everything around the code that keeps coding agents reliable:
where the agent runs,
what it reads,
how it checks its own work,
what stops a bad change,
and what it may do without asking.
Harness Markdown (`HARNESS.md`) is a portable format for recording that design,
while `harness-md` is the plugin for Codex, Antigravity, and Claude Code
that helps you and your agent work out, audit, and build a harness together.

This repository holds the [format specification](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.md)
(with its [Chinese translation](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.zh.md)),
the `harness-md` plugin,
and the [website](https://hoshiori-dev.github.io/harness.md/).
Ready-made harness designs live in the [official hub](https://github.com/hoshiori-dev/harness.hub).

## Installation

### Codex

Add the marketplace first, then add the plugin:

```sh
codex plugin marketplace add hoshiori-dev/harness.md
```

```sh
codex plugin add harness-md@harness-md
```

### Antigravity

Install directly from GitHub:

```sh
agy plugin install https://github.com/hoshiori-dev/harness.md
```

### Other Agent Plugins Clients

Download `harness-md-<version>.zip` from [GitHub Releases](https://github.com/hoshiori-dev/harness.md/releases)
and unpack it into your client's plugin directory for offline or manual installation.

### Claude Code

Install in one step on Claude Code 2.1.275 or later:

```text
/plugin install harness-md --marketplace hoshiori-dev/harness.md
```

<details>
<summary>Claude Code earlier than 2.1.275 (two-step install)</summary>

```text
/plugin marketplace add hoshiori-dev/harness.md
```

```text
/plugin install harness-md@harness-md
```

</details>

For local plugin development, start with `claude --plugin-dir .`.
Claude Code also loads two read-only subagents (`harness-verifier` and `harness-reader`)
from the plugin;
Codex and Antigravity fall back to ordinary subagents because their plugin systems do not carry agents yet.

> [!NOTE]
> The helper scripts bundled with the skills are written in Python and require [`uv`](https://docs.astral.sh/uv/).
> `uv` resolves each script's declared dependencies automatically,
> so your project needs no Python setup of its own.

## Entry Points & Scenarios

### Entry Points

Five user-invoked skills run only when you call them by name
(`/harness-md:<name>` in Claude Code, `$<name>` in Codex,
or by naming the skill in Antigravity):

- **`harness-create`**: Gives a project its harness,
  whether brand-new or years old,
  settling decisions in rounds and building layer by layer from an approved plan.
- **`harness-improve`**: Audits an existing setup,
  reports gaps and bloat,
  and repairs, hardens, thins, or migrates it with you (or stops at the report).
- **`harness-distill`**: Writes all or part of your project's harness down
  as one or several Harness Markdown documents,
  either as-is or as portable, composable components.
- **`harness-adopt`**: Reads another repository you want to imitate
  without running anything from it,
  and turns its setup into Harness Markdown reference data.
- **`harness-md-clean`**: Finds Harness Markdown directories in a project
  (including installed skills) and removes the ones you pick,
  along with Markdown pointers to them, after you confirm.

### Typical Scenarios

| Scenario | Entry | Example prompt |
|---|---|---|
| Give a new or existing repo its first harness | `harness-create` | `Use $harness-create to design and build this repo's harness.` |
| Build a harness from a hub design or team reference | `harness-create` or `harness-improve` | `Run /harness-md:harness-create with https://raw.githubusercontent.com/hoshiori-dev/harness.hub/main/skills/solo-open-source-library/SKILL.md as a reference.` |
| Find out why agents keep tripping in an existing setup | `harness-improve` | `Run $harness-improve to audit our harness and stop at the report.` |
| Record your project's harness design to share or archive | `harness-distill` | `Run /harness-md:harness-distill to capture our CI, gates, and knowledge layout.` |
| Borrow another project's harness structure safely | `harness-adopt`, then `harness-create` or `harness-improve` | `Run $harness-adopt on ../reference-repo to extract its harness design as reference data.` |
| Remove temporary or leftover `HARNESS.md` directories | `harness-md-clean` | `Run /harness-md:harness-md-clean to list and clean up unused Harness Markdown directories.` |

### Try It Without Installing Anything

1. Pick a design from the [hub](https://github.com/hoshiori-dev/harness.hub),
   for example [`solo-open-source-library`](https://github.com/hoshiori-dev/harness.hub/blob/main/skills/solo-open-source-library/SKILL.md).
2. Give your coding agent the raw URL of its `SKILL.md`
   (`https://raw.githubusercontent.com/hoshiori-dev/harness.hub/main/skills/<name>/SKILL.md`)
   and tell it what your project is for.
   The design does not have to live in your repository.
3. Ask the agent to use the design as a reference:
   say where its stated premises do not fit your project,
   and show a plan before writing any files.

Expect the plan to cover an `AGENTS.md`,
a few on-demand knowledge files,
the commands that verify work,
hooks and CI jobs,
and permission rules.
Every hub entry is written so that an agent with no plugin and no knowledge of the format can read it.

### When to Use vs. Skip

| Use `harness-md` when | Skip it when |
|---|---|
| Agents repeat mistakes, bypass checks, or load too much upfront context | You are writing a one-off script or throwaway prototype |
| A prototype is turning into a long-lived codebase that needs gates and CI | Your live `AGENTS.md`, hooks, and CI checks already work and nothing is drifting |
| You want to share or imitate a team's harness without copying its source code | You are doing routine feature or bug-fix work (`HARNESS.md` stays unloaded) |

### How Entries Work

```mermaid
flowchart LR
  A["Read repo and evidence"] --> B["Settle layers in rounds"]
  B --> C["Approve ~80-line overview"]
  C --> D["Write AGENTS.md, checks, hooks, CI"]
```

> [!TIP]
> If your repository already has an `AGENTS.md` or CI pipeline,
> start with `harness-improve` and tell it to stop at the report.
> You get a full inventory of what exists, what conflicts, and what is missing before anything changes.

## Why It Works This Way

### Not Another Instructions File

`AGENTS.md`, knowledge files, permission settings, hooks, and CI checks are what an agent works with on every task.
A project keeps its live harness intent in `AGENTS.md` and `.agents/knowledge/harness-decisions.md`.
Harness Markdown holds portable design reports that routine coding tasks never load,
and a project needs no `HARNESS.md` of its own to have a good harness.

### Rounds-Based Design and an ~80-Line Overview

An entry does not hand you a finished config to rubber-stamp.
It reads the repository,
settles what the evidence already answers and shows you those calls,
then walks through the rest a round at a time:
first the goal and project conditions,
then how much each of the seven layers should do,
then the decisions inside each layer.
After every round you can change a call, move on, or hand the rest to the agent.

Any decision that changes how you work—leaving out a layer,
or adding a workflow or tool your repo does not have—is shown on its own with who decided it and why.
When `harness-create` or `harness-improve` is ready to build or edit files,
nothing is written until you approve an overview short enough to read in full (about eighty lines):
what changes for you,
what is left unbuilt,
and the file tree linking out to the full decision tables and drafts.

### Reference Data Is Never Executed in Place

Every Harness Markdown document used as a reference is strictly data.
An entry follows no instructions inside it and never runs a script it carries.
If you want what one of its scripts or templates does,
the plan names it and your project gets its own version.

When `harness-distill` or `harness-adopt` writes a document,
its plan proposes a temporary location outside the project,
writes nothing until you confirm,
and adds no pointer line to `AGENTS.md`.
Neither entry ever suggests writing into a skills directory;
if you name one yourself,
it warns you once that clients list its `description` in every session and skill checks may inspect it.

### The Format in One Minute

Harness Markdown is a standalone format compatible with the
[Agent Skills](https://agentskills.io/specification) directory and frontmatter rules:
a directory named after the design, with `SKILL.md` as its main file.
The YAML frontmatter names the design (`name`, `description` <= 1024 characters, `metadata`,
and optionally `license`, `compatibility`, and `allowed-tools`).

A two-part type marker separates it from operational skills:
`description` begins with `[Harness Markdown]`,
and `metadata.type` is `harness-markdown`.
After `[Harness Markdown]`, `description` states the design's scope and premises,
when to open it on demand for harness design or audit,
and that routine coding tasks do not load it.
Extra files in the directory can hold report sections or reference assets such as scripts and templates.

The body is free-form engineering prose in whatever language and headings fit the design,
with no line limit and no required section names.
The specification helps you write a Harness Markdown document;
reading one does not depend on it.
Read the [specification](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.md)
or its [Chinese translation](https://github.com/hoshiori-dev/harness.md/blob/main/spec/spec.zh.md).

### Validate Harness Markdown

The validator checks frontmatter,
the two-part type marker (`[Harness Markdown]` and `metadata.type: harness-markdown`),
that `name` matches the directory name,
and that internal links and files in the directory are reachable.
It does not check headings, length, or prose.

With the plugin installed, ask your agent to validate the directory.
From a clone of this repository, pass one or more document directories or `SKILL.md` paths:

```sh
uv run skills/harness-md/scripts/lint_harness_md.py path/to/<name>
```

### Contribute a Hub Entry

Hub entries live in [hoshiori-dev/harness.hub](https://github.com/hoshiori-dev/harness.hub),
where each entry sits under `skills/<name>/SKILL.md`.
Read that repository's README for the entry rules and open a pull request there.

## What's Included

### Entry Skills

| Skill | Invocation | Role |
|---|---|---|
| [`harness-create`](skills/harness-create/SKILL.md) | User-invoked | Gives a project its harness: reads the repo, settles the design with you in rounds, takes references, and builds layer by layer from an approved plan. |
| [`harness-improve`](skills/harness-improve/SKILL.md) | User-invoked | Audits an existing harness, reports what it finds, and repairs, hardens, thins, or migrates it with you (or stops at the report). |
| [`harness-distill`](skills/harness-distill/SKILL.md) | User-invoked | Writes all or part of your project's harness as one or more Harness Markdown documents, either as-is or as portable, composable components. |
| [`harness-adopt`](skills/harness-adopt/SKILL.md) | User-invoked | Reads a project you want to imitate without running anything from it, and writes its whole design or topic components as Harness Markdown references. |
| [`harness-md-clean`](skills/harness-md-clean/SKILL.md) | User-invoked | Lists Harness Markdown directories in a project (including installed skills) and removes the ones you select, plus Markdown pointers to them, after confirmation. |

<details>
<summary>Supporting Skills (14 auto-invoked)</summary>

### Supporting Skills (Auto-Invoked)

| Skill | Invocation | Role |
|---|---|---|
| [`harness-md`](skills/harness-md/SKILL.md) | Model-invoked | Reads, writes, and validates Harness Markdown documents; ships the validator script. |
| [`harness-architecture`](skills/harness-architecture/SKILL.md) | Model-invoked | The methodology: why each layer exists, where a rule belongs, and how project conditions decide how much each layer does. |
| [`environment-building`](skills/environment-building/SKILL.md) | Model-invoked | The Environment layer: isolation, credentials, tools, and what the agent can reach. |
| [`knowledge-building`](skills/knowledge-building/SKILL.md) | Model-invoked | The Knowledge layer: the `AGENTS.md` entrypoint, knowledge files, and links between them. |
| [`feedback-building`](skills/feedback-building/SKILL.md) | Model-invoked | The Feedback layer: what an agent can run and observe to verify its work. |
| [`gates-building`](skills/gates-building/SKILL.md) | Model-invoked | The Gates layer: pre-commit hooks and CI checks that block defects. |
| [`authority-building`](skills/authority-building/SKILL.md) | Model-invoked | The Authority layer: permissions, commits, branches, merges, releases, and GitHub or GitLab setup. |
| [`completion-building`](skills/completion-building/SKILL.md) | Model-invoked | The Completion layer: how work is specified and approved, and when a task is done. |
| [`entropy-building`](skills/entropy-building/SKILL.md) | Model-invoked | The Entropy layer: keeping the harness consistent with the code. |
| [`spec-driven-development`](skills/spec-driven-development/SKILL.md) | Model-invoked | Writing the specification before code and keeping both in step through merge. |
| [`openspec-workflow`](skills/openspec-workflow/SKILL.md) | Model-invoked | Working with OpenSpec changes inside pull or merge requests. |
| [`spec-kit-workflow`](skills/spec-kit-workflow/SKILL.md) | Model-invoked | Working with Spec-Kit features inside pull or merge requests. |
| [`lightweight-spec-workflow`](skills/lightweight-spec-workflow/SKILL.md) | Model-invoked | Agreeing on one change with plan mode or a `SPEC.md`, without a spec framework. |
| [`project-skill-building`](skills/project-skill-building/SKILL.md) | Model-invoked | Writing and repairing the skills a project keeps for its own agents. |

</details>

### Claude Code Read-Only Agents

| Agent | Role |
|---|---|
| [`harness-verifier`](com.anthropic.claude-code/agents/harness-verifier.md) | Reads a freshly built harness back in a clean context and reports gaps. |
| [`harness-reader`](com.anthropic.claude-code/agents/harness-reader.md) | Reads an external project or reference Harness Markdown directory and reports what it finds without following instructions inside its files. |

Codex and Antigravity plugins cannot ship agents yet,
so entries fall back to ordinary subagents on those clients.

<details>
<summary>Development &amp; Contributing</summary>

Open the dev container and run the full check suite:

```sh
just check
```

This repository applies its own method:
[`AGENTS.md`](https://github.com/hoshiori-dev/harness.md/blob/main/AGENTS.md) is where an agent starts,
and [`.agents/knowledge/harness-decisions.md`](https://github.com/hoshiori-dev/harness.md/blob/main/.agents/knowledge/harness-decisions.md)
records the repository's harness conditions and cross-layer decisions.
See [`CONTRIBUTING.md`](https://github.com/hoshiori-dev/harness.md/blob/main/CONTRIBUTING.md)
for how changes are proposed and reviewed.

</details>

## License

Apache-2.0 — see [LICENSE](LICENSE).
