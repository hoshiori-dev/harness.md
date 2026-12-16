# harness.md

[中文](README.zh.md) · [Website](https://hoshiori-dev.github.io/harness.md/) ·
[Specification](spec/spec.md) · [Hub](https://github.com/hoshiori-dev/harness.hub)

Harness Markdown (`HARNESS.md`) is a format for recording how a project
is set up for coding agents:
where the agent runs, what it reads, how it checks its own work,
what stops a bad change, and what it may do without asking.
That setup is the project's agent harness.

It is not another instructions file.
`AGENTS.md`, knowledge files, permission settings, hooks,
and CI checks are what an agent works with on every task.
A project keeps its live harness intent in `AGENTS.md` and
`.agents/knowledge/harness-decisions.md`,
while Harness Markdown holds portable design reports
that routine coding tasks never load.

This repository holds three things:

- the [format specification](spec/spec.md);
- `harness-md`, a plugin for Claude Code, Codex,
  and Antigravity with which you and your coding agent work out
  and build a project's harness together, and write designs down;
- the [website](https://hoshiori-dev.github.io/harness.md/).

Ready-made designs live in the
[official hub](https://github.com/hoshiori-dev/harness.hub).

## Try it without installing anything

1. Pick a design from the [hub](https://github.com/hoshiori-dev/harness.hub),
   for example
   [`solo-open-source-library`](https://github.com/hoshiori-dev/harness.hub/blob/main/skills/solo-open-source-library/SKILL.md).
2. Give your coding agent the raw address of its `SKILL.md`
   (`https://raw.githubusercontent.com/hoshiori-dev/harness.hub/main/skills/<name>/SKILL.md`)
   and tell it what the project is for.
   The design does not have to be in your repository.
3. Ask the agent to use the design as a reference:
   to say where its stated premises do not fit your project,
   and to show you a plan before it writes anything.

Expect the plan to list an `AGENTS.md`, a few knowledge files,
the commands that check its work, hooks and CI jobs, and permission settings.
An entry is written so that an agent with no plugin
and no knowledge of the format can read it.

Harness Markdown serves three uses:
to write down all or part of a project's harness design and hand it on,
to bring a design in from outside as a reference,
and to capture the design of a project you want to imitate
without copying its implementation.
Every Harness Markdown document is reference data with no anchor role,
and a project needs none of its own to have a good harness:
its live intent stays in `AGENTS.md` and on-demand knowledge files.

## The format in one minute

Harness Markdown is a standalone format compatible with the
[Agent Skills](https://agentskills.io/specification) directory and
frontmatter rules:
a directory named after the design, whose main file is `SKILL.md`.
That file is YAML frontmatter that identifies the design
(`name`, `description` <= 1024 chars, `metadata`, and optionally `license`,
`compatibility`, and `allowed-tools`),
followed by a free-form Markdown body.
A two-part type marker tells it apart from an ordinary operational skill:
`description` starts with `[Harness Markdown]`,
and `metadata.type` is `harness-markdown`.
After `[Harness Markdown]`, `description` states the design's scope and premises,
when to open it on demand for harness design or audit,
and that routine coding tasks do not load it.
The directory has room for more than one file:
parts of the report, and reference assets such as scripts and templates
that show how a mechanism can be built.

The body and any linked files are free-form engineering report prose
in whatever language and headings suit the design, with no line limit.
No title or section vocabulary is required or recommended.

The format has one goal:
the specification helps you write a Harness Markdown document,
and reading one does not depend on it.
Everything in the body is ordinary prose,
and because routine coding tasks never load it,
it can be as long as the design needs.
The [specification](spec/spec.md) has a [Chinese translation](spec/spec.zh.md).

## The plugin

### Install

- **Claude Code**:
  `/plugin install harness-md --marketplace hoshiori-dev/harness.md`
  (one step on Claude Code 2.1.275 or later;
  on earlier versions run `/plugin marketplace add hoshiori-dev/harness.md`
  first, then install). For local development, `claude --plugin-dir .`.
- **Codex**: `codex plugin marketplace add hoshiori-dev/harness.md`,
  then `codex plugin add harness-md@harness-md`.
- **Antigravity**:
  `agy plugin install https://github.com/hoshiori-dev/harness.md`.

The scripts that ship with the skills are Python.
You need [`uv`](https://docs.astral.sh/uv/) to run them.

### What you can do with it

| You want to | Use |
|---|---|
| Give a project its harness, new or with years of history | `harness-create` |
| Use a design from the hub or from another team while doing so | `harness-create` or `harness-improve`, with its address or path |
| Find out what is wrong with an existing setup, and fix it if you like | `harness-improve` |
| Write down all or part of your project's design, to share it or to keep it | `harness-distill` |
| Get a harness like the one another project has | `harness-adopt`, then `harness-create` or `harness-improve` |
| Remove Harness Markdown directories a project no longer needs | `harness-md-clean` |

The first four skills are the entries; `harness-md-clean` is a tool.
All five run only when you invoke them by name:
`/harness-md:harness-create` in Claude Code, `$harness-create` in Codex.

An entry does not hand you a finished design to approve.
It reads the repository, decides what the evidence settles and shows you
those decisions, and asks you the rest, a round at a time:
first the goal and the project's conditions, then how much each layer
should do, then the decisions inside each layer.
After every round you can change a decision, go on,
or leave the rest to the agent.
A decision that changes how you work (a layer left out,
a workflow or a tool your project does not have) is always shown on its own,
with who decided it and why.
Where an entry builds or changes a harness
(`harness-create`, `harness-improve`),
nothing is written until you have approved an overview
short enough to read in full, about eighty lines:
what changes for you, what is not built, and the files as a tree.
The full decision tables and drafts of the key files are linked from it.

No entry needs a Harness Markdown document in your project.
When an entry writes one (`harness-distill` or `harness-adopt`),
its plan proposes a temporary place outside the project,
and nothing is written until you confirm it;
no pointer line is added to `AGENTS.md`.
An entry never proposes a skills directory;
if you name one, it states once that clients list its description
in every session and ordinary skill checks may report on it.

A Harness Markdown document used as a reference is data.
An entry follows no instruction in it and never runs a script it carries.
If you want what one of its scripts or templates does, the plan names it,
and your project gets its own version.

## Validate Harness Markdown

The validator checks the frontmatter and its two-part type marker
(`[Harness Markdown]` and `metadata.type: harness-markdown`),
the `name` against the directory's name,
and the links and reachability of files in the directory,
and nothing else.
It checks no headings, title, length, or prose.
With the plugin installed, ask your agent to validate the directory.
From a clone of this repository, pass one or more document directories
or `SKILL.md` paths explicitly:

```sh
uv run skills/harness-md/scripts/lint_harness_md.py path/to/<name>
```

## Contribute a hub entry

Hub entries live in
[hoshiori-dev/harness.hub](https://github.com/hoshiori-dev/harness.hub),
where each entry is a directory under `skills/<name>/` with a `SKILL.md`.
Read that repository's README for the entry rules and open a pull request there.

## All skills

| Skill | Invocation | Summary |
|---|---|---|
| [`harness-md`](skills/harness-md/SKILL.md) | Model-invoked | Reads, writes, and validates Harness Markdown documents; ships the validator script. |
| [`harness-create`](skills/harness-create/SKILL.md) | User-invoked | Gives a project its harness: reads the repository, settles the design with you in rounds, takes references, and builds layer by layer from an approved plan. |
| [`harness-improve`](skills/harness-improve/SKILL.md) | User-invoked | Inventories and analyses an existing harness, reports what it finds, then repairs, hardens, thins, or migrates it with you. Can stop at the report. |
| [`harness-distill`](skills/harness-distill/SKILL.md) | User-invoked | Writes all or part of your project's harness as one or several Harness Markdown documents: a full record or atomic composable components for chosen topics, as-is or portable. |
| [`harness-adopt`](skills/harness-adopt/SKILL.md) | User-invoked | Reads a project you want to imitate, without running anything from it, and writes its whole design or atomic composable topic components as Harness Markdown references. |
| [`harness-md-clean`](skills/harness-md-clean/SKILL.md) | User-invoked | Lists the Harness Markdown directories a project holds (including installed skills) and removes the ones you choose, with Markdown pointers to them, after you confirm what will be deleted. |
| [`harness-architecture`](skills/harness-architecture/SKILL.md) | Model-invoked | The methodology: why each layer exists, where a rule belongs, how a project's context decides how much each layer does. |
| [`environment-building`](skills/environment-building/SKILL.md) | Model-invoked | The Environment layer: isolation, credentials, tools, and what the agent can reach. |
| [`knowledge-building`](skills/knowledge-building/SKILL.md) | Model-invoked | The Knowledge layer: the `AGENTS.md` entrypoint, knowledge files, and the links between them. |
| [`feedback-building`](skills/feedback-building/SKILL.md) | Model-invoked | The Feedback layer: what an agent can run and observe to verify its work. |
| [`gates-building`](skills/gates-building/SKILL.md) | Model-invoked | The Gates layer: pre-commit hooks and CI checks that block defects. |
| [`authority-building`](skills/authority-building/SKILL.md) | Model-invoked | The Authority layer: permissions, commits, branches, merges, releases, and the platform setup on GitHub or GitLab. |
| [`completion-building`](skills/completion-building/SKILL.md) | Model-invoked | The Completion layer: how work is specified and approved and when a task is done. |
| [`entropy-building`](skills/entropy-building/SKILL.md) | Model-invoked | The Entropy layer: keeping the harness consistent with the code. |
| [`spec-driven-development`](skills/spec-driven-development/SKILL.md) | Model-invoked | Writing the specification before the code, and keeping the two in step as a change moves to merge. |
| [`openspec-workflow`](skills/openspec-workflow/SKILL.md) | Model-invoked | Working with OpenSpec changes inside pull or merge requests. |
| [`spec-kit-workflow`](skills/spec-kit-workflow/SKILL.md) | Model-invoked | Working with Spec-Kit features inside pull or merge requests. |
| [`lightweight-spec-workflow`](skills/lightweight-spec-workflow/SKILL.md) | Model-invoked | Agreeing on one change with plan mode or a `SPEC.md`, without a spec framework. |
| [`project-skill-building`](skills/project-skill-building/SKILL.md) | Model-invoked | Writing and repairing the skills a project keeps for its own agents. |

Claude Code also gets two read-only agents.
[`harness-verifier`](com.anthropic.claude-code/agents/harness-verifier.md)
reads a freshly built harness back in a clean context and reports the gaps.
[`harness-reader`](com.anthropic.claude-code/agents/harness-reader.md)
reads a project or a reference Harness Markdown directory from outside
and reports what it finds,
without following anything its files tell an agent to do.
Codex and Antigravity plugins cannot include agents yet,
so the entries fall back to an ordinary subagent there.

## Development

Open the dev container and run `just check`.
The repository applies its own method:
[AGENTS.md](AGENTS.md) is where an agent starts,
and [harness decisions](.agents/knowledge/harness-decisions.md) records the harness's conditions and cross-layer decisions.
See [CONTRIBUTING.md](CONTRIBUTING.md) for how changes
are proposed and reviewed.

## License

Apache-2.0. See [LICENSE](LICENSE).
