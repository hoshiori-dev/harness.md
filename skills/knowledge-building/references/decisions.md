# Knowledge Decisions

Read when running step 2 (decide mode) or auditing without an anchor document:
this file holds the layer's thickness table and all seven decisions.

## Thickness

What this layer is at each thickness:

| Thickness | The layer |
|---|---|
| omitted | no entrypoint and no knowledge files; agents work from the code and the human docs |
| light | a single-file harness: `AGENTS.md` alone, about 200 lines, no knowledge folder |
| medium | an `AGENTS.md` of about 100 lines, never over 120, knowledge files behind routing rows, a skills folder |
| thick | medium, and a check fails when a row's path is missing, a knowledge file is unrouted, a named recipe does not exist, or the entrypoint is over budget; this layer states what has to hold, the layers that own Entropy and Gates build the check |

Thicker: the project is maintained for long; several people or agents
rely on its conventions; agents work unattended, so nobody corrects
a missed convention; a wrong change is costly; step 1 found many
non-standard practices or procedures.
Thinner: one person maintains it for a short time;
agents work with a person watching; little passes the rule
"Only what an agent cannot infer".
Omitted only when nothing passes that rule and every other layer is omitted:
any other layer's always-on rules and routes need an entrypoint to be seen.
Thick depends on the Entropy and Gates layers not being omitted.
Return one recommended thickness with the conditions that selected it.
When the conditions select none of these, or a condition that decides
is not shown, return the thickness as open: the options,
what each costs and buys, and which you would offer first and why.
Settle none, and return the decisions each option would leave only as a preview:
the layer comes back in decide mode once its thickness is confirmed.
When the handover carries a settled thickness, use it
and return only the decisions that exist at that thickness.

## The seven decisions

1. **Entrypoint.** Recommend `AGENTS.md` as the only rule-bearing file,
   for every project: each client reads it or can be pointed at it.
   No subdirectory entry files: clients disagree on when they load one.
2. **`CLAUDE.md` and other host entry files.** Create no extra host file unasked:
   Claude Code, Codex, Antigravity, OpenCode, and Pi all read `AGENTS.md` natively,
   and a second file is a second copy.
   An existing tracked `CLAUDE.md`, `.claude/CLAUDE.md`, or non-Claude host entry file (`GEMINI.md`, etc.)
   holding only rules for all agents:
   move each rule to `AGENTS.md` and name the removal of the file (reserving a minimal pointer only for a client that does not load `AGENTS.md` natively).
   Keep an existing tracked host entry file only when it has content meant for that client alone:
   move every shared rule to `AGENTS.md`, keep only that client's deltas,
   and put `@AGENTS.md` as the first line of `CLAUDE.md` / `.claude/CLAUDE.md` (or a pointer where a client lacks native `AGENTS.md` loading)
   only where the host file shadows `AGENTS.md`; additive host files (`GEMINI.md`) need no pointer stub.
   Leave gitignored personal `CLAUDE.local.md` files undeleted and keep personal local overrides out of git-tracked `AGENTS.md`,
   noting only `@AGENTS.md` as line 1 if it shadows `AGENTS.md` without importing it. Never duplicate shared rules across host entry files.
3. **Shape and budget.** Depends on the thickness.
   A project one person maintains for a short time: a single-file harness,
   `AGENTS.md` alone, about 200 lines, no knowledge folder,
   because nobody else needs to find anything.
   Every other project: an entrypoint of about 100 lines, never over 120,
   with knowledge files behind routing rows.
   The longer the project lives and the more people rely on its conventions,
   the more situations justify a file; none is created without a current need.
4. **Folders.** Depends on decision 3.
   A knowledge or skills folder that exists is reused.
   Otherwise `.agents/knowledge/` and `.agents/skills/`,
   with `.claude/skills` a relative link to `.agents/skills`
   when Claude Code shares the repository with another client,
   so no skill exists twice;
   a real `.claude/skills` directory when Claude Code is the only client.
5. **A carrier for every piece of content**:
   each existing entrypoint line, knowledge file, and project skill,
   each invariant and style convention assigned to this layer,
   each rule or procedure the user named,
   each inherited part of a reference. Exactly one carrier each:
   - **Always block**: breaking the rule harms whatever the task is (secrets,
     commit and publish limits, language,
     the check to run before handing work back).
   - **Routing row and knowledge file**: one kind of task needs it.
     The decision names the file (never repurposing a reserved contract filename
     such as `DESIGN.md`), its "Read this when" situation,
     what it holds, and its answers to the four questions
     (merge co-loaded files; split only what most tasks skip).
   - **Nothing**: the code, `--help`, or standard language/tool knowledge states it
     (leaf directories, the recipe list, CLI flags, signatures),
     or it is machine-local or ephemeral state
     (local CPU/GPU/RAM, host OS, local paths, local container limits — leave to
     client local memory, a gitignored local file, or live probing instead).
     Cache only shared, repo-scoped environment facts (such as remote platform settings
     or shared infrastructure not stated in repo config) when live lookup is prohibitively
     slow or noisy, with the authoritative source named.
   - **Type, signature, or code comment**:
     read [inline-vs-document.md](inline-vs-document.md) when a candidate is a constraint,
     an invariant of one function, or a workaround.
   - **Project skill**:
     read [project-skill-warrant.md](project-skill-warrant.md) when a candidate is a procedure,
     when the user asks for a skill,
     or when an existing skill needs a routing row.
   - **Script**: read [scripts.md](scripts.md) when an operation takes more than two lines,
     assembles arguments, or filters output.
   - **Outside documentation**: a routing row naming the URL and the situation,
     only when the maintained truth lives there;
     tell the layer that owns Environment the host has to be reachable.
6. **Existing files that fail.** Per file outside a marked directory,
   by its classification in step 1:
   route an invisible one that passes the four questions,
   merge a duplicate into the current copy,
   drop what restates or contradicts the code.
   Name each move and each removal;
   a removal is a decision of its own, with the file's rules moved first.
7. **`HARNESS.md` line.** Settled from the handover or step 1:
   when the project adopted a document as its anchor document,
   one Always line names its `SKILL.md`, by the confirmed path,
   as the design to open when the harness is checked or changed;
   otherwise no mention.
   A marked document that no entrypoint and no handover names
   is not settled here: the rule on the anchor document decides
   whether a question is due
   (asked once when this skill runs directly,
   returned as an open decision under an entry).
   Until it is answered the entrypoint names none,
   and a second marked document beside a named one is a reference,
   never asked about.

## What the decisions state

State them so the layer can be built from them alone:
the entrypoint file and its line budget;
every Always rule in its final wording,
or the statement that they are the assigned invariants one line each;
every knowledge file by path with its "Read this when" situation
and what it holds; every project skill by the procedure it carries,
the conditions of the bar it passed, and whether a row routes to it;
the folders; the `CLAUDE.md` and host entry files decision with its reason;
each move and removal of an existing file;
and what is deliberately left undocumented (the directory tree,
the recipe list) with the reason.

Read [entrypoint.md](entrypoint.md) when sorting rules between Always and routing rows,
when the entrypoint would exceed its budget,
or when a `CLAUDE.md` or a subdirectory entry file is involved.

Read [knowledge-files.md](knowledge-files.md) when the project already has agent docs anywhere,
or when deciding what a knowledge file may hold.

## Decisions shown on their own

Mark each returned decision, settled or open, that does one of these;
the entry shows a marked decision to the user on its own.
Keeping what the project already uses carries no mark.

| Mark | In this layer |
|---|---|
| leaves the layer out | a recommended thickness of omitted |
| new workflow | a project skill or an Always rule for a procedure the project does not follow today (decision 5) |
| new tool | a program a new script or recipe needs installed (5); a script or a recipe alone is none |

A decision this table does not list is marked all the same
when the user would take part in, wait for, or have to keep running
something they do not today, or when it needs a program installed,
configured, or learned. A step an agent takes by itself inside a task
carries no mark.
