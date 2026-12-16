# Writing Parts of a Distilled Report

Read before writing frontmatter, introduction, or non-layer parts of a
distilled Harness Markdown (`HARNESS.md`) report, and when writing a layer's
text yourself because no installed skill claims the layer.
Use free-form engineering report prose and natural headings in the same language
as the request, with no line limit and no forced English heading list or H1 rule.

## The writing standard

It applies to every part of the report, a builder's text included.

- **Decision, causal reason, premise, embodiment.** For each rule or mechanism
  let the reader see what was decided, why,
  which condition the decision depends on,
  and which file, command, or tool carries it out.
  A reason follows the marking rule: stated with its location,
  inferred with its evidence, or "reason not recorded".
- **Intent and incidental detail kept apart.** Say which specifics
  the project locks in (the entrypoint or a check requires them)
  and which are only the way it is done today.
  When nothing shows which one a detail is, say so.
- **One place per fact.** A condition stated in premises is referred to,
  not repeated, where decisions depend on it.
  A mechanism that serves several layers is explained once,
  where it reads most naturally, and mentioned in the others.
- **Explicit about what is absent.** What was looked for and not found
  is written as an observation. An absent topic tells a reader nothing.
- **Plain.** No word that needs a tool or a methodology to understand.
  A term the project uses is defined where it first appears.
- **As long as needed.** No ordinary task loads this file.
  Do not compress, and do not pad.
- **Harness, not inventory of the repository.** Facts the code states
  (a full directory listing, a command's flags) stay in the code.

## The frontmatter

The file is the document's `SKILL.md`. Its frontmatter holds:

- `name`: the name settled with the user in step 1.
  The document's directory has exactly this name.
- `description`: a block scalar (`description: >-`).
  It starts with `[Harness Markdown]`, then states scope and premises
  (what it covers, that it describes a harness as found or as a portable
  design, and whom it suits), when to open on demand for harness design or
  audit, and explicitly that routine coding tasks do not load it.
  Without the block scalar or quotes, YAML does not read
  a value that starts with `[` as text.
- `metadata.type: harness-markdown`, always:
  with the start of the description it marks the document's type,
  and a document missing either half does not validate.
- `metadata.version`: only when the user wants a version,
  written as a quoted string (`"1.0"`),
  because every `metadata` value is a string.
- `license` and any other `metadata` entry: only what the user states.

## Introduction and scope

Open the body cleanly in the user's language (no H1 title or fixed heading is
required by the format). Cover four things:

- who the harness serves (which people, which agents),
  from the entrypoint, the README, and the contribution documents;
- what it is meant to achieve, as stated there (or in
  `.agents/knowledge/harness-decisions.md`); when nothing states it,
  an inference marked as one;
- what it visibly does not manage (for example code style no check enforces);
- what stays with a human (who merges, who releases),
  from permission files and platform configuration.

A partial or composable report adds which topic(s) it covers and that
everything else is left out and undecided.

## Premises (project conditions)

The project's conditions, as prose, each with its source
(observed in a named file such as `.agents/knowledge/harness-decisions.md`,
or stated by the user):
what a wrong change costs, how long the project will be maintained,
who relies on its conventions, how unattended agents are,
the hosting platform, the clients in use.
Add the observed facts the harness fits: the stack, the task runner.
A condition nobody could give is "not recorded".
For a composable component covering one topic,
include only conditions that topic's decisions depend on.
Premises hold conditions, not decisions.

## Whole-harness cross-cutting aspects

When distilling a whole harness (omit in a composable component unless the
topic specifically requires them):

- **Invariants:** rules every task follows whatever it is about
  (entrypoint always-on rules and commit checks), with how each is upheld.
  "Stated only, nothing enforces it" is a finding worth writing.
- **Code shape (style):** formatter, linter, and type checker in use;
  how tests sit beside code; whether commands share one runner.
- **Key layout paths:** entrypoint, knowledge directory, skills directory,
  hooks/checks, permissions, CI, specs (not a full repo listing; missing
  paths named by artifacts go into open questions).

## The seven layers

Normally each layer's text comes from the skill that claims the layer.
Use this table to write a layer yourself when none does,
and to place a sentence that could belong to two layers.

| Layer | Holds |
| --- | --- |
| Environment | where agents run; the tools, scripts, and MCP servers they can call; which systems and credentials they can reach; what is deliberately not provided |
| Knowledge | what agents read while working (entrypoints, knowledge files, project skills) and when each loads |
| Feedback | which commands an agent runs, and what output or state it observes, to check its own change |
| Gates | the deterministic checks that stop a defect at commit, merge, or release whether or not the agent looked |
| Authority | what agents may do on their own, what needs a person's go-ahead, what only a person does; commit, branch, merge, and release rules |
| Completion | how a task's goal is agreed before work starts and what makes a piece of work finished |
| Entropy | how drift between the harness, the documents, and the code is found and repaired |

Three boundaries decide most doubtful sentences:

- that a tool exists and what it can reach is Environment;
  when an agent may use it without asking is Authority;
  how it is used to check a change is Feedback;
- a check an agent chooses to run is Feedback;
  the same check wired to block a commit or a merge is Gates;
- documents agents read while working are Knowledge;
  documents the harness's authors relied on are external design references.

## Open questions and design references

- **Open questions:** every contradiction with both locations and no chosen
  winner, every "reason not recorded" a reader would need, every defect
  noticed on the way, and every ungiven condition—each stating what depends on it.
- **Design references:** outside material the project itself cites as the basis
  of its practice (papers, vendor docs, external designs), listing only opened
  sources with what they were used for. Material agents read during tasks belongs
  under Knowledge.
