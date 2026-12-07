# Writing each section

Read when writing or revising any section of a `HARNESS.md`,
or when writing or revising a single-topic composable component.
The standard is the same everywhere:
a reader with only this file can build what the section describes, knows why,
and knows what was left out on purpose.
For each section this file lists what the prose has to settle and where content
that seems to fit two sections goes.
The lists are what a complete section usually covers, not headings to copy:
write connected prose and drop a point that does not apply,
saying so when its absence could be read as an omission.

## Frontmatter

`name` identifies the design, not the project's repository:
a reusable design is named for what it is (`solo-library`),
a project's own document may use the project name.
It is also the name of the directory, so the two change together.

`description` starts with `[HARNESS.md]` and then says what the design is,
whom it suits (the kind of project, team, and risk it assumes),
and when it is worth opening.
A document that covers only part of a harness says which part.
Write it for someone who reads nothing else and decides from it
whether to open the body. It is not a trigger:
no "use when" list of phrases and no keywords stacked for matching,
because nothing is meant to load the document for an ordinary task.
It does not summarise the layers.
Write it as a block scalar (`description: >-`),
with the prefix first on the next line.

`metadata.type` is always `harness-design`.
`metadata.version` is the author's own version of the design, as a quoted
string in whatever form they use; leave it out when the author gave none.
Any other `metadata` key is written only when the user asks for it,
as one string; several items go in one comma-separated string.

No validator checks the wording of a description:
a weak one is a finding of a review, never a validator finding.

## Files beside SKILL.md

One `SKILL.md` is the default.
Move a section into its own file only when the user asks for it:

- Keep the section's heading in `SKILL.md` with a sentence that says what
  the linked file holds, or name the file in the introduction;
  the first form keeps the section findable by its heading.
- Link with a relative path that stays inside the directory
  (`references/gates.md`, never `../` out of it or an absolute path):
  the directory is handed on as a whole and its links must still resolve.
- Every file is linked from `SKILL.md` or from a Markdown file reached
  from it. A file nothing links is invisible to a reader
  and draws a warning.
- Recommended directory names, none required: `references/` for further
  prose, `scripts/` for scripts, `assets/` for templates and configuration.
- The linked file needs no frontmatter.
  Its headings are free: the rules on the title and on the order
  and repetition of recommended sections read `SKILL.md` only.

## Assets

An asset is a script, template, or configuration file carried beside
the prose. Include one only when the user supplies it; never invent one.
The design stays in the prose: a reader who ignores every asset
must still be able to build what the section describes.
Write a supplied asset into the directory, link it from the section
of `SKILL.md` it belongs to with a sentence on what it is for,
and hold it to this guidance, which no validator checks:

- **About the topic.** It implements or illustrates a mechanism
  the document describes.
- **Independent of one project's content.** No repository paths, names,
  addresses, or credentials of the project it came from.
  Name such parts to the user,
  and generalise them when the user agrees.
- **Stable.** It does not depend on something that will have changed
  when the next reader opens it (a date, a temporary address,
  a pinned commit of a private repository).
- **Where project information cannot be avoided,**
  `SKILL.md` says what to replace and how: which value, in which file,
  and what the replacement must be.

An asset is a reference copy. The prose never tells a reader to run it
from the document's directory; it says what a project's own copy would do.

## Title and introduction

The body opens with one first-level heading, the title,
and then the introduction: ordinary paragraphs with no heading of their own,
placed before the first second-level heading. There is no `## Overview` section.
The introduction covers:

- Who the harness serves: which people, which agents, doing what kind of work.
- What it is meant to achieve,
  in outcomes ("an agent can take an issue to a reviewable pull request
  without help"), not in mechanisms.
- What it does not police, so nobody builds a check for it later.
- What always stays with a human (merging, releasing, spending, deleting).

## Context

State conditions, not decisions.
Each is something the designer cannot change and the design must fit;
each later section argues from them.

- The cost of a wrong change: what breaks and who notices (nothing,
  a teammate's afternoon, users, data, money).
- The maintenance horizon: weeks, a release, years.
- Who relies on the conventions: one person, a team,
  outside contributors whose agents arrive knowing nothing.
- How unattended agents are: watched turn by turn, reviewed between tasks,
  running alone on triggers.
- The code-hosting platform, or that there is none.
- The clients agents run in and the weakest model tier
  that must be able to follow the harness.
- Anything else given: regulated data, an existing CI system,
  a language the team will not leave.

In a reusable design, Context describes the kind of project the design assumes,
and says that a project adopting the file as its anchor document
rewrites Context first.

## Invariants

Rules that hold on every task and across layers,
few enough to be read every time: each one a single sentence with its reason.
For each, say where it is enforced (a check, a permission, only the entrypoint),
because an invariant nothing enforces is a hope.
A rule that belongs to one layer goes in that layer's section.

## Style

The shape of the codebase that makes it workable for an agent,
as intentions a reviewer could check:
how cohesive a module is,
which constraints live in types or schemas instead of in written reminders,
whether every command goes through one entry,
how fine-grained and how fast the tests are, the stance on new dependencies,
how errors are reported.
Formatting and naming rules are named by tool
("the formatter's defaults") and not restated.

## File Structure

The paths the design requires and what each holds: a tree or a table.
Mark which paths are generated and which are hand-written,
and which must not be edited by an agent.
It is intent, so it may name paths that do not exist yet;
it is not a listing of the repository.

## Environment

- Where the agent runs (host, container, virtual machine,
  cloud workspace) and how a session gets there.
- What it can reach: the filesystem outside the repository, the network,
  credentials (by name and scope, never by value), other systems.
- The tools it holds beyond editing files and running commands:
  registered tools and MCP servers, preinstalled CLIs it is expected to use,
  scripts and task-runner entries wrapped for agents. For each:
  what it is for, what it can reach, when it is available.
- What is deliberately not provided, and why.
- Which files are the control plane (hooks, permission files,
  sandbox and CI configuration) and how they are kept
  from being edited casually.
- Defaults that keep commands non-interactive (no pager, no prompts,
  no watch mode).

Which actions those tools may be used for is Authority.

## Knowledge

- The entrypoint file: its name, its size budget,
  what it contains (the always-on rules, the project map, when to read what,
  the verification commands) and what it must not contain.
- The knowledge files: the folder,
  one line per file saying when an agent reads it, and the rule for adding one.
- Project skills: which recurring procedures are packaged,
  and the test for making a new one.
- Where a new fact goes: the code, a comment, a knowledge file, the entrypoint,
  a skill.
- Outside documentation an agent should consult while working.
- What is deliberately not written down because the code already says it.

Sources the author used while designing go in References.

## Feedback

- The commands an agent runs to check its work:
  the fast one and the full one, what each covers, how long each may take.
- What their output looks like: quiet on success,
  bounded and actionable on failure.
- How the agent starts, drives, and observes the system under development:
  running it, driving its interface, reading logs, inspecting state.
- Test data and fixtures the agent can rely on.
- A second look in a clean context, when one is used.
- What the agent cannot verify itself and must hand to a human, said plainly.

A check that blocks whether or not the agent looked is a Gate;
the same command is often both, and each section then says its own half.

## Gates

- Each deterministic check: what it catches, the tool,
  where it runs (before a commit, in CI, both), and its time budget.
- The single command that runs everything CI runs.
- What a failing check tells the reader: what is wrong and what to do instead.
- The rule against weakening a check to get a change through,
  and how a check is legitimately changed.
- What is deliberately not gated, and why.

## Authority

- The classes of action: what an agent does freely,
  what it does only when a design, plan, or spec pre-authorised it,
  what always waits for a human. Examples for each.
- The permission entries: the deny list,
  the allow list or the rule that derives it, per client where clients differ.
- What happens when an action is refused or a decision is the user's:
  the agent finishes what does not depend on it and queues the rest.
- Commits: convention, checkpointing, attribution.
- Branches and merges: naming, who marks a request ready, who merges,
  the merge method, the protection on the default branch.
- Releases: the trigger and who pulls it.
- Platform entities kept (labels, issue forms,
  request template) and the ones deliberately absent.
- Remote settings and who applies them.

With no hosting platform, say so and stop after commits.

## Completion

- How the goal is agreed before work starts:
  the carrier (a spec tool, a per-change document,
  plan mode) and which changes need it.
- Who approves and how the approval is recorded.
- What counts as done: the checks that must pass, the evidence shown,
  the state the work is left in.
- What the agent does when it cannot finish.

## Entropy

- What keeps harness files true to the code:
  the self-check and what it verifies,
  the sync rule for each pair of files that must agree.
- What an agent does on finding a contradiction between the harness
  and the code mid-task.
- The periodic review: when, and what it removes.
- In a file a project keeps as its anchor document, and only there:
  that the entrypoint names it for harness checks and changes,
  and how it is kept in step with the artifacts.

## Open Questions

Each undecided item with what it blocks and who decides.
Remove an item when it is decided; the decision moves into its section.

## References

Outside material the design drew on,
each with a link and a phrase saying what was taken from it.
List only what was actually read.

## Composable components

Write a single-topic composable `HARNESS.md` so it combines cleanly
with other `HARNESS.md` references without colliding:

- **One topic only.** Include only decisions, reasons, premises,
  and examples that serve the chosen topic.
  Omit general harness best practices, unrelated settings,
  adjacent rules from the same layer,
  and unrequested sections (`Invariants`, `Style`, `File Structure`,
  or any layer outside the topic).
- **Topic-scoped Context.** State only the conditions that decisions
  in this component rely on;
  omit unrelated stack, client, or platform settings.
- **Neutral dependencies.** When the topic relies on another part
  of a harness (a test command, a hook runner, a platform check),
  state that reliance as a neutral assumption
  rather than prescribing how that other part is built.
- **Explicit boundary.** In both `description` (after `[HARNESS.md]`)
  and the introduction, state the single topic covered,
  that the document is a composable component,
  and that everything outside the topic is left out and undecided.
- **Revising an overloaded component.** When asked to tighten a composable
  component that bundles unrelated sections or settings,
  strip the unrelated material, narrow `Context` to the topic's premises,
  and tighten `description` and the introduction.
  Treat these rules as writing guidance, never as validator findings.
