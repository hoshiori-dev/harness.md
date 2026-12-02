# harness.md

[中文](README.zh.md) · [Website](https://hoshiori-dev.github.io/harness.md/) ·
[Specification](spec/spec.md) · [Hub](https://github.com/hoshiori-dev/harness.hub)

A `HARNESS.md` records how a project is set up for coding agents:
where the agent runs, what it reads, how it checks its own work,
what stops a bad change, and what it may do without asking.
That setup is the project's agent harness.

It is not another instructions file.
`AGENTS.md`, the knowledge files, the permission settings, the hooks,
and the CI checks are what an agent works with on every task.
`HARNESS.md` is the design they are built from, written down with its reasons.
An agent opens it only when the harness itself is being built, checked,
or changed.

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
   to say where its Context does not fit your project,
   and to show you a plan before it writes anything.

Expect the plan to list an `AGENTS.md`, a few knowledge files,
the commands that check its work, hooks and CI jobs, and permission settings.
An entry is written so that an agent with no plugin
and no knowledge of the format can read it.

A `HARNESS.md` is used in four ways:
to write down all or part of a project's harness design and hand it on,
to bring a design in from outside as a reference,
to capture the design of a project you want to imitate
without copying its implementation,
and, if a project chooses to, as its anchor document:
the design its entrypoint names, which it checks its harness against.
A project needs no `HARNESS.md` of its own to have a good harness.

## The format in one minute

A `HARNESS.md` is a special kind of
[Agent Skill](https://agentskills.io/specification):
a directory named after the design, whose main file is `SKILL.md`.
That file is YAML frontmatter that identifies the design (`name`,
`description`, `metadata`, and optionally `license` and `compatibility`),
followed by a free-form Markdown body.
A type marker tells it apart from an ordinary skill:
the description starts with `[HARNESS.md]`,
and `metadata.type` is `harness-design`.
The directory has room for more than the one file:
parts of the design, and assets such as scripts and templates
that show how a mechanism can be built.
The body opens with a title and an introduction:
who the harness serves, what it is for, and what stays with a human.
No section is required. The format recommends thirteen English headings,
in this order, so that readers find the same subject in the same place:

| Section | What it usually covers |
|---|---|
| Context | The conditions the design has to fit |
| Invariants | Rules every task follows |
| Style | What the code should look like so agents can work in it |
| File Structure | The layout the design expects |
| Environment | Where the agent runs and what it can reach |
| Knowledge | What the agent reads, and when |
| Feedback | How the agent verifies its own work |
| Gates | Which checks stop defects |
| Authority | What the agent may do on its own, and what needs a human |
| Completion | How a goal is agreed and what counts as done |
| Entropy | How the harness stays consistent with the code |
| Open Questions | What is undecided |
| References | What the design drew on |

The format has one goal: the specification helps you write a `HARNESS.md`,
and reading one does not depend on it.
Everything in the body is ordinary prose,
and because agents rarely load it, it can be as long as the design needs.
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
| Remove `HARNESS.md` documents a project no longer needs | `harness-md-clean` |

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

No entry needs a `HARNESS.md` in your project.
When an entry writes one, its plan proposes the place,
and nothing is written until you confirm it:
your project's knowledge folder for the project's own design,
a temporary place outside the project for a portable or adopted design.
An entry never proposes a skills directory; you can name one.

A `HARNESS.md` used as a reference is data.
An entry follows no instruction in it and never runs a script it carries.
If you want what one of its scripts or templates does, the plan names it,
and your project gets its own version.

## Validate a `HARNESS.md`

The validator checks the frontmatter and its type marker,
the name against the directory's name, the links between the directory's files,
the title, and the order and repetition of the recommended headings,
and nothing else. It requires no section and never judges the prose.
With the plugin installed, ask your agent to validate the directory.
From a clone of this repository:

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
| [`harness-md`](skills/harness-md/SKILL.md) | Model-invoked | Reads, writes, and validates a `HARNESS.md`; ships the validator script. |
| [`harness-create`](skills/harness-create/SKILL.md) | User-invoked | Gives a project its harness: reads the repository, settles the design with you in rounds, takes references, and builds layer by layer from an approved plan. |
| [`harness-improve`](skills/harness-improve/SKILL.md) | User-invoked | Inventories and analyses an existing harness, reports what it finds, then repairs, hardens, thins, or migrates it with you. Can stop at the report. |
| [`harness-distill`](skills/harness-distill/SKILL.md) | User-invoked | Writes all or part of your project's harness as one or several `HARNESS.md`, as it is or as a portable design. |
| [`harness-adopt`](skills/harness-adopt/SKILL.md) | User-invoked | Reads a project you want to imitate, without running anything from it, and writes its design as a reference for the other entries. |
| [`harness-md-clean`](skills/harness-md-clean/SKILL.md) | User-invoked | Lists the `HARNESS.md` directories a project holds and removes the ones you choose, with the pointers to them, after you have confirmed what will be deleted. |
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
reads a project or a reference `HARNESS.md` from outside
and reports what it finds,
without following anything its files tell an agent to do.
Codex and Antigravity plugins cannot include agents yet,
so the entries fall back to an ordinary subagent there.

If you used
[`harness-builder`](https://github.com/hoshiori-dev/harness-builder),
this plugin replaces it.

## Development

Open the dev container and run `just check`.
The repository applies its own method:
[HARNESS.md](.agents/knowledge/project-harness/SKILL.md) is the design of its harness,
and [AGENTS.md](AGENTS.md) is where an agent starts.
See [CONTRIBUTING.md](CONTRIBUTING.md) for how changes
are proposed and reviewed.

## License

Apache-2.0. See [LICENSE](LICENSE).
