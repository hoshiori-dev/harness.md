# Sources of Truth

Read when a fact is recorded in more than one place,
when a Harness Markdown reference and an artifact disagree,
when the user asks whether a copy is safe,
or when a harness deliberately keeps two copies.

## Harness intent and facts

**Facts always come from the code.** What a command does,
whether a path exists, what a check actually runs.
A document that names a fact the code has moved past is corrected to match.

**Live harness intent lives in `AGENTS.md`,
`.agents/knowledge/harness-decisions.md`, and the harness artifacts.**
`AGENTS.md` states always-on rules, routes, volatile premises, and omitted
layers; where knowledge files exist, `.agents/knowledge/harness-decisions.md`
records the project's conditions, key cross-layer decisions with `Why`,
and omitted layers; checks, permissions, and policies state their enforcement.
A project without a Harness Markdown document is not incomplete:
Harness Markdown is for portable summaries or references, never live project
authority; do not recommend creating one unless asked.

**Every Harness Markdown document is reference data.**
A Harness Markdown document is a directory whose `SKILL.md` carries both halves
of the type marker (`description` starts with `[Harness Markdown]`,
and `metadata.type` is `harness-markdown`).
Follow relative links from `SKILL.md` inside its directory before saying what
it states. Wherever it sits—outside the repo, in `.agents/skills/`, or inside
a knowledge folder—it has no live authority over the project:

- Where a Harness Markdown document differs from a project artifact,
  neither is automatically wrong: the difference is a design choice to weigh
  against this project's conditions.
- Never treat a marked directory as a live anchor document,
  and never add an `AGENTS.md` anchor pointer to it.
- **An unmarked file named `HARNESS.md` is ordinary Markdown**,
  whether or not the entrypoint names it: it has no standing as a Harness
  Markdown document, and is neither converted nor recommended for conversion.

The files a Harness Markdown document carries beside its prose, scripts included,
are reference copies. None is run in place:
a check that CI calls is the project's own adapted copy,
kept among its management code, never the file inside the document's directory.

A Harness Markdown document is not an entrypoint: nothing routes an ordinary
routine coding task to it, and its body is opened only on demand when the
harness is designed, checked, or audited.
When asked about placing a Harness Markdown document in a skills directory
(such as `.claude/skills/` or `.agents/skills/`),
state the cost (the client lists its `description` in every session—requiring
routine-task exclusion—and ordinary skill checks may report on it),
recommend no home, propose no alternative path,
leave the choice to the user, and move no file.

## Which place is the source of a fact

Code before documents. The file system is the source for layout,
the task-runner recipe for a command and its flags,
the type signature for an interface,
the code comment for local counter-intuitive logic.
A document is the source only for what code cannot state:
why something is done, and when to read what.
A fact copied from code into a document is a copy that will expire.

## One fact, one place

Every fact lives in one place; every other place points at it.
Of the two diseases of a harness, drifting from the code is a missed update,
but internal contradiction is almost always one fact written in two places
and updated in one. Contradiction is worse:
an agent facing two versions has no basis to choose and believes one at random.

A client-specific entrypoint that imports the shared one
(`CLAUDE.md` holding only `@AGENTS.md`)
instead of copying it is this rule applied.
Where every client in use reads the shared entrypoint directly,
the import file is not needed at all.

## The adjudication rule

Wherever two places still state one fact, the harness writes down which wins.
Code (the recipe, the file system, the type) wins over any document;
among documents, the place the routing table declares
as the home of that fact wins. The rule is written per fact,
next to the fact or in the routing table, never derived from file type.

Example: the entrypoint, a knowledge file,
and a README each list the test command with different flags.
The source is the task-runner recipe;
every document names only the recipe (`just test`),
and the flags exist in one place.

## Triggers in both directions

A sync rule names a trigger, or it is not a rule. Forward:
when this part of the code changes, update these harness files. Reverse:
after editing a harness file,
verify the facts it now claims (the command it describes runs as described;
the directory it names exists as written).
The reverse direction is the one people forget,
because editing a document does not feel like a change that needs verifying.

## Deviations must land

A contradiction an agent finds must land somewhere durable:
fixed in place when small and within the task's authority,
queued for the user when the intent is unclear, tracked as an issue when large.
A mention in conversation disappears with the conversation.

## Copies that cannot be pointers

Some copies are forced (a README in two languages,
a specification copied into a package).
They are compensated by a mirror check in the harness self-check:
it fails when the pair diverges and names both files.

## When the user wants to keep two copies

Do not rewrite the files. State the contradiction, the rule it breaks,
and the mirror check that would compensate for the deliberate copy.
Challenge once with the evidence, then answer within the user's choice.
