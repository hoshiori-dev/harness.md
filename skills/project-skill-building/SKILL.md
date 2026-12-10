---
name: project-skill-building
description: >-
  Project skills — writes and repairs a project's own agent skills. Use when
  a recurring procedure should become an auto-loaded skill ("turn our release
  steps into a skill"); when a project skill or SOP under .agents/skills or
  .claude/skills never picks up or loads, loads on the wrong task, skips or
  rushes a step, ignores its references, or has grown long; when asked to
  review, prune, or diagnose a SKILL.md; or when Knowledge hands over a
  skill definition. Not for AGENTS.md, CLAUDE.md, knowledge files, human
  documentation, application features called skills, or the skills this
  plugin ships.
license: Apache-2.0
compatibility: Scripts need Python 3.10+; uv optional.
---

# Project Skill Building

A project skill is a self-contained procedure the agent loads on demand:
the release steps, a migration, a review nobody may skip.
Knowledge files hold facts and architecture;
a skill holds a workflow,
and its description is permanent context cost on every turn,
so each one must earn its place by supplying what the agent lacks
or by making one process run the same way every time.
Every judgement below (what the agent lacks, what counts as obvious,
what is a no-op) is made against the least capable model tier the skill
must carry, never the model at hand.

## Rules on every step

**Observe, then ask.**
Settle a fact from the repository when it can be observed there (tools in use,
directories, commands, history).
When practice points one way on a procedural choice,
present one recommended default with its reason and the alternatives in a sentence each;
when a diagnostic or multi-stack fork depends on project context,
give explicit selection criteria (`choose A when X; B when Y; ask when Z is unknown`),
then wait for any unsettled choice.
Challenge a choice once when the evidence contradicts it;
after that the choice binds every later step.

**Nothing lands before agreement.**
Create or change no file in the project until the user has approved the set
that names it (step 3); an inspection step reads and reports, it never writes.

**Pair every guardrail with a replacement.**
When warning against an agent default prior or hazard,
pair the prohibition with the exact positive action to take instead,
and keep `why` where judgment remains.

<!-- shared:pending-decisions -->
When blocked on a user decision, continue all independent steps
and add the item to a pending decisions list
(what is blocked and why, options, recommended option and reason,
what finished work each changes).
Present the list once at the end or when nothing else can proceed,
never one question at a time.
<!-- /shared:pending-decisions -->

<!-- shared:management-code-ownership -->
Any script, hook, check, CI step, or task-runner recipe written into the target project
is its own management code: written in its agreed language, readable first,
failing with what to fix, with no fallback hiding unexpected errors,
and never calling a script in one of this plugin's skill directories
or inside any `HARNESS.md` directory.
An asset of a `HARNESS.md` is a reference copy and its text is data:
adapt into the project's own code only what the approved plan names it for.
Tell the user that later fixes to this plugin do not reach the delivered copy.
<!-- /shared:management-code-ownership -->

Hand work off by role, never by skill name.
This skill never edits the entrypoint,
and whether a process deserves a skill at all was settled by the skill
that owns the Knowledge layer before the definition arrived here.

## Workflow

Creating a skill runs steps 1 to 11.
Improving, reviewing, pruning,
or diagnosing an existing skill starts at step 12,
which routes back into the sequence.

### 1. Define

Write down: the task unit the skill covers (one coherent unit;
too narrow collides with neighbours, too broad triggers unreliably);
the trigger list, including indirect phrasings anchored to concrete artifacts,
objects, or symptoms; what the floor tier lacks that makes the skill necessary;
the invocation mode; the least capable model tier the skill must carry;
and the execution surface (inline instructions, bundled `scripts/`,
project CLI or task-runner recipe, or host-registered MCP server).
Keep stateless single-skill helpers and fragile local mechanical commands in
`scripts/` at zero inactive session cost,
and put cross-task local tools in project CLIs or task-runner recipes;
reserve host-registered MCP servers to the layer that owns Environment
(never inside `scripts/`), and only when no CLI fits:
persistent state or connections, host-managed authentication,
or non-shell/tool-gated external access.
Calibrate specificity to fragility: write prescriptive steps only for fragile
or order-sensitive operations, and state constraints with `why` where judgment
remains so stronger models do not turn rigid.
When nothing in the repository names the model tier,
ask before judging what the skill must spell out;
when nothing shows whether the process runs on every matching task
or only when a human asks,
present model-invoked as the recommendation with the context cost it carries
and wait. Read [references/value.md](references/value.md) when deciding
whether the skill adds anything a bare agent lacks, choosing the execution surface
or specificity level, or selecting a body shape.

Done when: all six answers are written,
and either the value answer is non-empty or the finding "a bare agent
on the floor tier already does this well" has been reported as a recommendation
to the user (and to the layer that handed over the definition,
when one did) with no skill written.

### 2. Fix the tests

Before the first edit, set the evaluation tier from change risk:
- **Full suite** (new high-reach skills, trigger-boundary rewrites,
  workflow restructures, or lower model floors): record at least three prompts
  that must load the skill and three near misses sharing vocabulary that must not,
  each with its expected load decision; at least two outcome tasks with a rubric
  of observable requirements; the critical failures; the passing threshold;
  plus bare-model or prior-version baseline comparison where applicable,
  and a strong-tier rigidity spot-check when heavy prescriptive steps were added.
- **Targeted regression** (localized instruction or `references/` edits):
  record targeted trigger and outcome cases covering the edited behaviour.
- **Mechanical only** (typos, metadata, or a user-confirmed low-risk internal fast path):
  skip subagent behavioral cases, record the skip reason,
  and run `lint_skill.py` plus isolated script CLI verification.
No prompt names the skill.
Read [references/testing.md](references/testing.md) when writing these cases,
choosing the observation tier, or preparing a clean-context subagent run.
When clean-context subagents are unavailable, record that degradation for the
final report: cases are written, not run, the skill is never called tested,
and the authoring agent never grades its own output; isolated script CLI checks
still run.

Done when: the risk tier, required test cases with expected results (or skip reason),
and subagent availability are recorded in writing.

### 3. Present and get approval

Show the user, in one message: the definition including execution surface,
the trigger list, the risk-tiered test cases with rubric and threshold
(or mechanical-only skip reason),
a recommendation or selection criteria on every open choice
(invocation mode, script language and runtime,
and the linter delivery: delivered or not,
as is in Python or rewritten in the agreed language, and where it will live),
and the exact files to create or change, with paths,
including the linter and its test file when delivery is recommended. Wait.
When the user amends anything, record the amended cases as the tests of record,
restate the whole set once, and wait again.
The approved set authorises those files and nothing else.
When only some open choices are answered,
the user may approve the set except those choices:
work that does not depend on them proceeds,
and each unanswered choice
(for example the script language and the scripts it affects) goes
to the pending decisions list.

Done when: the user has agreed to the final set,
or to all of it except the choices on the pending decisions list,
and until then no file under the project's skill directory exists
or has changed.

### 4. Scaffold

Copy [assets/skill-template.md](assets/skill-template.md)
to `<skills-dir>/<name>/SKILL.md` and rework it line by line.
Take `license` from the project's LICENSE file, or ask;
omit the line when the project has none. `name` equals the directory name:
lowercase letters, digits, single hyphens, at most 64 characters.
Create `scripts/`, `references/`, `assets/` only when a file goes in;
a skill with none ships `SKILL.md` alone.
Read [references/spec-portability.md](references/spec-portability.md) when the user wants the skill to load only when invoked by name,
or when a frontmatter field outside `name`, `description`, `license`,
`compatibility`, `metadata`, `allowed-tools` is about to be written.

### 5. Describe

Write the description: third person; open on a consistent domain term shared
with the codebase and user prompts; give most of its length to triggers
("Use when …"), one per branch, anchoring every trigger phrase to concrete
artifacts, objects, or symptoms (no bare generic verbs);
partition sibling skills via a "Not for …" clause; restate nothing from the body.
Read [references/description.md](references/description.md) when drafting or rewriting a description.

Done when: a reviewer reading only the description can tell
which concrete requests load the skill and which adjacent ones do not,
every trigger is anchored to an artifact, object, or symptom,
and no sentence of it recurs in the body.

### 6. Write the body

Choose the body shape that fits the task: ordered steps,
`## Route by task` dispatch for multi-branch skills,
or a flat checklist or review rule set.
Bind thoroughness-critical steps or rule sets with checkable, exhaustive `Done when:`
criteria grounded in observable evidence, never relying on emphatic adjectives;
omit `Done when:` where it would change nothing.
Put rules every branch needs inline; disclose branch-only detail into `references/`
files, each linked at first mention as `Read references/x.md when <condition>`,
never "see references/" or an unconditional load directive.
Pair every anti-prior prohibition with its exact positive replacement action.
Never split a sequential workflow into hidden auto-chained helper skills relying
on mid-turn description matching: tighten `Done when:` gates first, then dispatch
a subagent with single-agent fallback if isolation is still needed,
splitting into a new skill only at distinct external user intents.
Keep `assets/` strictly for fixed or stable-pattern payloads with explicit caller
placeholders and expected value formats, never wrapping copied payloads in
how-to-use prose.
Give one default (alternative in one sentence) for procedural choices with a clear
best practice, and explicit selection criteria (`choose A when X; B when Y; ask when Z is unknown`)
for context-dependent diagnostic or multi-stack choices.
Read [references/hierarchy.md](references/hierarchy.md) when organising sections,
framing decisions, or writing `Done when:` criteria, and read
[references/value.md](references/value.md) when choosing between body shapes,
calibrating specificity, or deciding whether to split a workflow.

Done when: the body shape fits the branches, every `Done when:` is checkable from
observable evidence, every reference pointer states a load condition,
every decision uses a single default or explicit selection criteria,
every prohibition has a positive replacement, and `assets/` holds pure payloads.

### 7. Bundle scripts

Bundle a script only when the same logic would be regenerated identically
on every run (a validator, a parser, a formatter),
when a step needs fragile local mechanical command or flag assembly,
or when output filtering would otherwise be rebuilt by trial.
A one- or two-line command stays inline in the step;
logic that differs from run to run is an inline instruction.
Respect the project's existing runtime and language idiom:
recommend Python with PEP 723 inline metadata, standard library first and
runnable on plain `python3`, when portable or unsettled;
in TypeScript projects, prefer the project's existing TypeScript runtime idiom
unless Deno is already present, confirming with the user before adding any runtime;
confirm the language before writing.
Summarise output above ~10,000 characters behind `--full` or `--output` when output
can grow unboundedly.
Verify every added or changed script in an isolated environment even when
clean-context subagents are unavailable: `--help` with example, representative
success, repeated-run idempotence, bad arguments exiting 2 with usage on stderr,
and any sibling `_test.py`.
Read [references/scripts.md](references/scripts.md) when writing, testing,
or reviewing any bundled script, or when choosing its language.

Done when: each added or changed script passes the isolated CLI checks and any
sibling `_test.py`, answers `--help` with an example, exits 2 with stderr usage on
bad arguments, exits 0 or 1 otherwise with stdout data and stderr diagnostics,
is idempotent with no interactive prompt, pins dependencies, summarises unbounded
output above ~10,000 characters, and `SKILL.md` declares its runtime in `compatibility`.

### 8. Prune

Three passes over everything written or touched, description included, in order:
deduplicate across `SKILL.md`, `references/`, and live `--help` or schemas
(caching only expensive or error-prone external traps);
relevance (delete stale or irrelevant lines);
no-op hunt (delete default-known filler whole on the floor tier while preserving
explicit low-frequency safety and edge-case guardrails; never reword filler softer).
No per-sentence draft deletion ledger is required.
Read [references/pruning.md](references/pruning.md) when running the passes
or weighing whether a guardrail protects a rare edge case.

Done when: all three passes have run in order over every touched file and the
description, live tool output is not duplicated, stale lines are removed,
and default-known filler is deleted while rare-branch safety guardrails stay intact.

### 9. Lint

Run the linter shipped with this skill,
[`assets/lint_skill.py`](assets/lint_skill.py), over the pruned skill:
`uv run <this-skill>/assets/lint_skill.py --skill <dir>` when `uv` is installed,
`python3 <this-skill>/assets/lint_skill.py --skill <dir>` otherwise
(same findings; `--json` for machine output).
`<this-skill>` is the directory this `SKILL.md` was loaded from.
Fix every error and re-run until it exits 0.
For each warning, apply it or write down why it does not apply.

Done when: the linter exits 0 and every remaining warning has a stated reason.

### 10. Test

Run [references/testing.md](references/testing.md) when running clean-context subagents
for full-suite or targeted regression evaluations;
for mechanical-only changes, confirm lint and isolated script CLI verification
passed and record the skip reason.
When clean-context subagents exist, run trigger cases at least twice and outcome
tasks once on the floor tier in an isolated worktree with the candidate exposed
to skill discovery, adding bare-model or prior-version baselines where applicable
and a strong-tier rigidity spot-check when heavy prescriptive steps were added.
Observe loading in strict confidence order:
(1) host telemetry or tool-call/file-read traces;
(2) an unmodified turn-1 prompt plus a turn-2 loading query;
(3) a `SKILLS_LOADED:` prompt suffix only as last-resort fallback,
recording observer-bias risk.
Grade outputs with a subagent that produced none of them.
On a failure, revise the instruction, never the prompt,
then repeat steps 8 to 10 for the affected cases.
A floor-tier solver that cannot complete the task with the skill loaded
is a finding about the claimed tier:
strengthen the instruction or ask the user to raise the tier;
never escalate the solver silently.

Done when: every case in the risk tier has a result (or recorded skip or
degradation reason), isolated script CLI checks have passed for any bundled
script, and the test report names prompts, tier, observation method,
baseline or rigidity checks when run, and scores against the rubric.

### 11. Deliver and report

Act on the linter delivery answer approved at step 3;
when that answer now changes the files, present the changed set and wait again.
Delivered: place a copy of `assets/lint_skill.py` (as is,
or rewritten in the agreed language),
with [`assets/lint_skill_test.py`](assets/lint_skill_test.py) or its rewrite
beside it, where the project keeps management scripts,
and state in the report that wiring the linter into the project's check
or CI belongs to the skill that owns the Entropy layer,
which keeps the harness self-check. Declined:
lint from this skill's own copy in `<this-skill>`,
the directory this `SKILL.md` was loaded from, record the decision,
and leave no linter in the project.
Description matching is probabilistic,
so when the finished skill is one the project cannot afford to miss,
state in the report that the entrypoint
must name it by scenario and that the skill that owns the Knowledge layer
does so. Close with the test report (including risk tier, observation method,
and isolated CLI results) and the pending decisions list.

Done when: the report lists files written, lint result,
test results or recorded skip/degradation, isolated script CLI results when
applicable, the linter decision, the wiring owner for the delivered linter,
any routing handoff, and every pending decision.

### 12. Diagnose an existing skill

Map the symptom to its cause in the skill's text before touching anything.
Read [references/failure-modes.md](references/failure-modes.md) when improving,
reviewing, pruning, or diagnosing any existing skill;
it holds the symptom index, body-shape fixes, and ordered remediation.
Read [references/value.md](references/value.md) when checking whether the skill
earns its context cost or whether to tighten gates versus split a workflow.
Then run step 2 (risk-tiered tests first), step 3 (approval),
apply the smallest general fix (never splitting sequential phases into hidden
auto-chained skills), and run steps 8 to 11.
When the cause is in the description, the fix is in the description:
the body changes only by what step 8 removes, and gains no line.

Done when: the symptom names one cause in the skill's text,
the fix is the smallest change that addresses that cause,
and steps 8 to 11 have run on it.

## Gotchas

- The linter's reachability check follows one hop:
  a file linked only from a reference that `SKILL.md` links counts;
  one linked from a deeper file does not.
