# Placement and Loading

Read before recommending a home for a rule, fact, or procedure,
or when the user wants to put a constraint in a subdirectory entrypoint, a hook,
or a skill. Ask first "when does the agent need this content?";
the home follows.

## Five ways content loads

| Content is needed | Home | Who decides it loads |
| --- | --- | --- |
| On every task | The always-on block at the top of the root entrypoint | Nobody; it is resident |
| By task type | A knowledge file named in the entrypoint's routing table, or a critical project skill the entrypoint names by situation | The agent, from the routing table |
| By location | A subdirectory entrypoint or path-matched rules (client-dependent) | The client, when the agent touches that location |
| By action | An event-triggered hook around a class of tool call (client-dependent) | The client, when the event fires |
| As a recognisable side procedure | A description-matched skill | The client, by description similarity |

The first two work in every client.
The last three load without the agent having to realise it needs the content,
with the limits below.
A Harness Markdown document (`HARNESS.md`) has the shape of a skill directory
but is not a side procedure and is no home in this table:
when asked about placing one in a skills directory
(such as `.claude/skills/` or `.agents/skills/`),
state the cost (the client lists its `description` in every session—requiring
routine-task exclusion—and ordinary skill checks may report on it),
recommend no home, propose no alternative path,
leave the choice to the user, and move no file.

## Homes that are not documents

Prefer the strongest cheap mechanism.
A rule a machine can enforce does not belong in prose.

| Content | Home |
| --- | --- |
| A rule a formatter, linter, or type checker can enforce | That tool's configuration (a gate), never an entrypoint line |
| A constraint the code can express | A type, a schema, an assertion |
| A fact the code already states (layout, command flags, an interface) | Nowhere else; point at the code or the task-runner recipe |
| A local "why we did this" | A comment beside the code |
| A long command with argument assembly, fragile mechanical steps, or output filtering | Bundled skill `scripts/` (stateless single-skill helpers at zero inactive session cost), or a project CLI / task-runner recipe (cross-task local tools) |
| A capability no CLI gives (persistent session/state, host-managed auth, or non-shell/tool-gated external access) | A host-registered MCP server in client configuration (owned by Environment, gated by Authority; never inside a skill's `scripts/`) |

## Placement by content

- A rule whose violation costs the same whatever the task (secret handling,
  commit discipline, the validation command):
  the always-on block of the root entrypoint.
  Not a subdirectory file (it may not load),
  not a knowledge file (it loads only when routed),
  not a skill (matching is probabilistic).
- Information or architecture needed for one class of task:
  a knowledge file with a routing line that says when to read it.
- A recurring, non-obvious procedure that is fragile, ordered, or branching:
  a project skill (using bundled `scripts/` for single-skill stateless helpers
  and fragile local commands; cross-task local tools belong in project CLIs or
  task-runner recipes, and host-registered MCP servers belong in Environment's
  client configuration—never in `scripts/`—only when no CLI fits: persistent
  state, host-managed auth, or non-shell/tool-gated access);
  when a miss causes harm,
  the entrypoint routes to it by situation ("when about to do X, use Y").
- A reserved contract filename (`DESIGN.md`, etc.):
  never repurpose as casual notes or invent schemas without its format
  specification; store ordinary notes in a named knowledge file behind a
  routing row.
- Something needed only when editing one directory,
  in a team on one client confirmed to load it:
  a subdirectory entrypoint, supplementary only.
- A host entry file (`CLAUDE.md`, `GEMINI.md`, etc.):
  consolidate shared rules into `AGENTS.md`, remove host entry files carrying
  only shared rules (reserving a minimal pointer only where a client lacks
  native `AGENTS.md` loading), or keep only host-specific deltas (with
  `@AGENTS.md` where the host file shadows `AGENTS.md`, as in `CLAUDE.md`),
  never duplicating shared rules.
- A sync rule ("when X changes, update Y"):
  a line in the root entrypoint that names its trigger;
  a hook or a sync skill only when the project has many such rules.
- The design rationale of the harness itself (conditions, key cross-layer
  decisions with `Why`, and omitted layers):
  `AGENTS.md` holds volatile premises and omitted layers with reasons and
  reopen triggers; where knowledge files exist, `.agents/knowledge/harness-decisions.md`
  (a standard routed file opening with `Read this when …`, routed from `AGENTS.md`
  only for checking or changing the harness or when a premise moves) holds full
  conditions, key cross-layer decisions (`Why`), and omitted layers.
  In a single-file harness, volatile premises and omitted layers stay in `AGENTS.md`.
  Never route routine tasks to a Harness Markdown document or treat one as a
  live anchor document.
- An entrypoint or a draft of one: apply the lines above to each block,
  then report the resulting line count against the budget (about 100 lines;
  about 200 when it is the whole harness of a small project).
  Always-on rules are never squeezed out to meet it.

Before any split into a new file, four questions:
how does the agent know it needs the file; what does it gain;
how much irrelevant content rides along;
is the extra read cheaper than inlining?
Merge small files that always load together,
and split out only what most tasks skip when pointer load and jump cost
justify a file.

## Client caveats

Location and action loading depend on the client,
and clients disagree on when a subdirectory file loads and on what wins
when several apply.
A project may rely on those modes only when the team uses one client confirmed
to support them; mixed or undecided teams use them for local,
supplementary information only.

Clients differ here, and they change:
some load an instruction file only from the root or the working directory,
some also from ancestors, some from a subdirectory once the agent works in it,
and some support rules matched by path.
Check the current documentation of each client in use before relying on any.
The `agents.md` convention itself fixes only "nearest to the edited file wins"
and defines no loading moment.

When the repository does not show which clients the team uses,
ask before recommending location or action loading.

## The defensive rule for subdirectory files

Never waived, in any client:
a subdirectory entrypoint carries no rule
that must take effect and never contradicts the root.
The file may never load, and which file overrides which differs between clients.
Safety rules and commit discipline live only in the root entrypoint.

## Hooks

A hook that blocks a class of operation is a gate;
one that injects "remember to update X" after an operation is a reminder.
A hook is not the default home of a sync rule.

## Description matching is probabilistic

Good enough for an optional helper skill.
For a critical procedure (a release, a compliance review before commit),
a miss equals not having the skill, so the entrypoint names it by situation.
The test: if the honest answer to "how does the agent know it needs this?"
is "we hope the description matches", and a miss causes harm,
route it explicitly.
Likewise, never split sequential phases of one workflow into hidden
auto-chained helper skills relying on mid-turn description matching,
and never wrap a trivial 1–2 command check in an atomic skill:
tighten `Done when:` gates first, then dispatch a subagent with single-agent
fallback if isolation is still needed.
Extract a separate skill only at distinct external user intents,
or when multiple independent workflows reuse a non-trivial multi-step judgment
procedure via explicit handoff or load—never copy-pasting the procedure across
skills or stuffing a multi-step workflow into a knowledge file
(put shared deterministic checks in a project CLI or task-runner recipe,
and shared static policy or thresholds in a knowledge file).
