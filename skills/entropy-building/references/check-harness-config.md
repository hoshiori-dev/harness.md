# Self-Check Configuration

Read when deciding where the harness self-check lives and in which language,
and when configuring, porting, or wiring it.

The check exits 2 on an input it cannot use instead of skipping it,
because a skipped check looks like a passed one; a port keeps that.

## Settings from observation

Set every `# CONFIGURE:`
line of [the script](../assets/check_harness.py) from what the observation found
and the agreed decisions say.

| Setting | From |
|---|---|
| `ENTRYPOINT` | the entrypoint file (`AGENTS.md`) |
| `KNOWLEDGE_DIRS` | each knowledge directory (`.agents/knowledge`) |
| `EXTRA_DOCS` | other harness documents (`CLAUDE.md`, `ARCHITECTURE.md`); never a file of a `HARNESS.md` |
| `TASK_RUNNER`, `RUNNER_FILE` | `"just"` + `justfile`, `"make"` + `Makefile`, `"npm"` + `package.json`; `None` without a runner |
| `MIRROR_PAIRS` | each confirmed pair, source side first (the finding tells the agent to correct the second file), with the heading lines of the sections that must match in each file; `[]` compares the whole files |
| `IGNORE_PATHS` | only mentions the user confirms are deliberately not repository paths (gitignored, generated) |
| `TIER2`, `ENTRYPOINT_BUDGET`, `SKILL_DIRS` | `True` when the agreed decisions turn the second tier on; the budget agreed for the entrypoint; the project skill directories |
| `REQUIRED_PATHS` | exactly the list of required paths the handover carries (a trailing slash requires a directory), with or without an anchor document; `[]` and a reported gap when it carries none; never a path parsed out of prose |
| `DESIGN_DOC`, `DESIGN_VALIDATOR` | `None` unless the project adopted an anchor document; then read [design-document.md](design-document.md) |

Tier 1 checks links and backticked paths in the entrypoint, knowledge files,
and extra documents; backticked task-runner mentions (`` `just test` ``)
against the runner's recipe list;
that every knowledge file is referenced from the entrypoint; the mirror pairs;
the required paths; and the design document.
A directory inside a knowledge directory whose `SKILL.md` carries
the type marker of a `HARNESS.md` is one unit to the check:
the entrypoint has to name its `SKILL.md`,
and no file inside it is held to a link, path, recipe, or reachability rule;
a unit the entrypoint does not name is one `knowledge-reachable` finding.
The check reads the marker from frontmatter lines, without a YAML library:
a `description` that starts with `[HARNESS.md]` (quoted or a block scalar)
and a `type: harness-design` line under `metadata`.
A port keeps both, and runs no file inside such a directory.
Tier 2 checks project skill frontmatter (name equals directory,
description present and at most 1024 characters)
and the entrypoint's line budget; while it is off, stderr says so.

## Language and placement

Put the script where the project's management scripts live (`scripts/`).
The Python is a reference implementation. Default:
keep it when the project's management language
is Python or the project has none;
write a port when the project manages itself in another language,
because the team must read and maintain its own checks.
Take the language from the agreed decisions when they name it,
otherwise from the management scripts the project already has.
A port (TypeScript on Node or Deno, for example) keeps the same settings,
rule ids, messages, JSON shape, and exit codes.
A port lists recipes from `just --summary` (not `just --list`,
which adds comments and groups),
from `make -pRrq` minus the entries under `# Not a target:`,
or from the `scripts` keys of `package.json`.
The Python copy needs only `python3`;
introduce uv as a project dependency only when the agreed decisions name it.

## Wiring

1. Add one recipe (`harness-check: python3 scripts/check_harness.py`,
   or the runner's equivalent).
2. Add that recipe to the aggregate `check` recipe (or the runner's equivalent),
   so the full check runs it with every other check.
3. Fill the `# harness:`
   slot left in the CI workflow with a job that runs the recipe,
   shaped like the jobs beside it, and delete the slot comment.
4. Where the agreed decisions say the gate depends on the self-check,
   add that job to the gate's dependencies (`needs` on GitHub,
   the gate's job list on GitLab),
   so the required gate fails when the self-check fails.
   Otherwise wire it as advisory, below.

Blocking wiring holds when the aggregate recipe runs the self-check
and the gate depends on the job.

### Advisory wiring

Where the gate does not depend on the self-check,
a failing self-check must stay visible and block no merge:
it fails neither the gate nor a job or hook a merge requires.

- Keep the job out of the gate's dependencies,
  and never name it among the checks the platform requires.
  On GitHub that is enough.
- On GitLab, when "Pipelines must succeed" is set or the setting is unknown,
  any failed job blocks the merge:
  give the job `allow_failure: true`
  and a comment saying it is the advisory harness self-check by agreement.
  The pipeline then shows the failure as a warning.
  This is the one job that carries the flag; it hides nothing,
  because no gate counts it.
- When a required CI job or a commit or push hook runs the aggregate recipe,
  step 2 would block through it:
  leave the self-check out of the aggregate
  and report that as a deviation with the fact behind it.

Say in the hand back which form was wired and what a failure does.

When the workflow has no slot,
add the job beside the other check jobs and report that the slot was missing.
When the project has no CI checks workflow,
add the job to the pending decisions list as a need for the layer
that owns Gates. Run the recipe once and put its output in the hand back.

## A check script that already exists

Report what it checks. Default:
extend it with the checks it lacks
when it is in the project's management language and the team maintains it;
replace it only when the agreed decisions say so.
Never run two self-checks side by side.
