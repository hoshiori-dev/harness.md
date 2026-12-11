# The Entrypoint

Read when sorting rules between Always and routing rows,
when `AGENTS.md` would exceed its budget,
when a `CLAUDE.md` or a subdirectory entry file is involved,
or when the user asks why a line is or is not in the entrypoint.

## Order

1. **Title and purpose**: the project name and one or two sentences.
2. **Always**: rules whose breach harms whatever the task is. They are few,
   and they come first because attention decays with position. The section
   ends with the directory map when the agreed decisions keep one: the long-lived
   top-level directories, one line each. A map that changes when a file is
   added is too detailed; leave the map out when the names explain
   themselves or an architecture document carries it, and route to that
   document instead.
3. **Premises**, when the handover carries the project's conditions:
   the block `premises.md` describes. It is never moved behind a row.
4. **When To Read What**: one row per situation, naming the file (and the
   section, when only part applies) or the skill to load.
5. **Validation**: one row per check, naming the recipe.
6. **Keep In Sync**: only when the handover says the Entropy layer's
   thickness is not omitted; then the heading
   and the marker `<!-- harness: keep-in-sync -->`, nothing else.
   The layer that owns Entropy fills it.

## The task-type test

Ask of each rule: does breaking it cause harm whatever the task is?
Yes → Always. Only on some tasks → a routing row.

| Rule | Class | Why |
|---|---|---|
| Run the formatter before committing | Always | every task can end in a commit |
| Never commit secrets | Always | any edit can leak one |
| Read the schema notes before touching the ORM | Routing row | only ORM work needs it |
| Release steps and rollback | Routing row to a skill or file | only release tasks |

Invariants the agreed decisions assign to this layer
pass this test by definition: each is one Always line.
When an invariant plainly concerns one kind of task,
keep the line and report the mismatch in the hand back
as a question for the user.

## Routing rows

- The condition is a situation or task the agent can recognise from its own work
  ("Changing a database migration", "A fixture fails to load"),
  never a topic heading.
- The row and the knowledge file's first line name the same situation.
- The table also declares where each kind of fact lives;
  organise it by source of truth,
  so two rows never point at two copies of one fact.

## Validation rows

Name the recipe (`just test`), read from the task runner;
never paste the raw command the recipe runs.
When no task runner is agreed,
name the plain command and report the missing recipe to the layer
that owns Gates.

## Why the budget

About 100 lines, never over 120, with a knowledge folder;
about 200 for a single-file harness. Always rules never leave for budget:
content behind a pointer loads only when the pointer's condition fires,
and an Always rule has no condition.
The budget exists to force the inline-or-route choice for every other paragraph
(question 4 of the four questions).

Over budget through routable content:
on a direct fast-path single-row addition, report the overrun for the user to decide
rather than silently splitting `AGENTS.md`.
Otherwise move the longest one-situation block behind a row the decisions allow,
or report the overrun as a deviation.
Over budget through Always rules alone: keep every rule and report it.

## Readability and guardrails

People review the entrypoint to confirm what agents will do.
Write plain sentences; never compress with private abbreviations or symbols.
Calibrate non-obvious traps and checkable boundaries to the weakest supported model tier
without micro-choreographing steps that make stronger models rigid.
State routine targets positively, pair any anti-prior or hazard prohibition
with the exact positive replacement action, and keep `why` where judgment remains.

## CLAUDE.md and other host entry files

Claude Code reads `AGENTS.md` by itself,
but only when the directory and its ancestors have no `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md`.
Additive host entry files (`GEMINI.md`, etc.) load alongside `AGENTS.md` rather than hiding it,
so they pose a duplication and drift risk rather than a shadowing risk. So:

| Situation | Result |
|---|---|
| No extra host entry file | create none |
| Existing tracked `CLAUDE.md`, `.claude/CLAUDE.md`, or host entry file (`GEMINI.md`, etc.) holds only shared rules | move each rule to Always or a routing row by the task-type test; then remove the file once agreed and confirmed (keep a minimal pointer only for a client that does not load `AGENTS.md` natively) |
| Existing tracked host entry file holds client-only content | move all shared rules to `AGENTS.md` and keep only that client's deltas; put `@AGENTS.md` as the first line of `CLAUDE.md` / `.claude/CLAUDE.md` (or a pointer where a client lacks native `AGENTS.md` loading) so shadowing files do not hide `AGENTS.md` — add no pointer stub to additive files such as `GEMINI.md` |
| Gitignored personal `CLAUDE.local.md` | leave it undeleted and keep personal local overrides out of git-tracked `AGENTS.md`; add `@AGENTS.md` on line 1 (or warn the user) only when it shadows `AGENTS.md` without importing it |

Claude Code expands the `@AGENTS.md` import, so both files read as one source without duplicate injection.
Never copy a rule into two host entry files, and never move personal local overrides into git-tracked `AGENTS.md`.

## Subdirectory entry files

The default is none:
clients disagree on whether and when they load a subdirectory file
and which file wins, so a rule placed there may never load.
When the agreed decisions name one (`packages/api/AGENTS.md`),
write it with local orientation only (what the directory holds,
its local commands by recipe name), open it with "The root `AGENTS.md` governs;
this file adds local orientation only.", and put no safety, commit,
or publishing rule in it and nothing that contradicts the root.

## Restructuring an oversized entrypoint

1. Number every line block and classify it:
   Always, routing row plus file, inline, stated by the code (drop),
   stale (drop), duplicate (keep the current copy).
2. Return the classification in decide mode, each move as a decision,
   with the four answers for each new file.
3. Move content only as the agreed decisions say;
   each moved block leaves a routing row in the same change.
4. When content moves into an existing architecture document,
   the row names the file and the target heading exactly,
   in inline code (`ARCHITECTURE.md`, section `## Data Flow`),
   so an agent finds it with `grep -n '^## Data Flow'`.
   Renaming that heading breaks the row;
   say so in the hand back for the layer that owns Entropy.
