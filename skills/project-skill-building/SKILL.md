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

Write down: the task unit (one coherent unit; too narrow collides,
too broad triggers unreliably);
the trigger list anchored to concrete artifacts, objects, or symptoms;
what the floor tier lacks; the invocation mode; the floor model tier;
and the execution surface (inline instructions, bundled `scripts/`,
project CLI or task-runner recipe, or host-registered MCP server owned by Environment when no CLI fits).
Calibrate specificity to fragility: write prescriptive steps only for fragile
or order-sensitive operations, and state constraints with `why` where judgment remains.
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

Before the first edit, set the evaluation tier from change risk and record the tier,
required cases with expected results (no prompt names the skill), or skip reason,
and subagent availability in writing:
- **Full suite** (new high-reach skills, trigger rewrites, restructures, or lower model floors):
  3+ triggers, 3+ near misses, 2+ outcome tasks with rubric, critical failures, and passing threshold.
- **Targeted regression** (localized instruction or `references/` edits):
  targeted trigger and outcome cases covering the edited behaviour.
- **Mechanical only** (typos, metadata, or confirmed low-risk internal fast paths):
  skip subagent cases; run `lint_skill.py` and isolated script CLI verification.
Read [references/testing.md](references/testing.md) when writing cases,
choosing baselines/rigidity checks or observation tier, or preparing a subagent run.
When clean-context subagents are unavailable, record that degradation for the
final report: cases are written, not run, the skill is never called tested,
and the authoring agent never grades its own output; isolated script CLI checks
still run.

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

### 6. Write the body

Choose the body shape that fits the task: ordered steps,
`## Route by task` dispatch for multi-branch skills, or a flat checklist/rule set.
Omit `Done when:` by default (never on obvious atomic actions or step restatements);
add checkable, exhaustive `Done when:` grounded in observable evidence
(no emphatic adjectives) only where premature exit, shallow sweeps,
or non-obvious failure warrants a gate.
Put rules every branch needs inline; disclose branch detail into `references/`
files, each linked at first mention as `Read references/x.md when <condition>`,
never "see references/" or an unconditional load directive.
Pair every anti-prior prohibition with its exact positive replacement action.
Never split one sequential workflow into hidden auto-chained helper skills
or wrap 1–2 command checks in atomic skills
(tighten `Done when:` gates first, then dispatch a subagent with single-agent fallback);
extract a skill only at a distinct user intent or an explicit-handoff shared judgment procedure.
Keep `assets/` strictly for fixed/stable payloads with explicit caller placeholders
and expected value formats, never wrapped in how-to-use prose.
Give one procedural default (1-sentence alternative) where best practice is clear,
and explicit selection criteria (`choose A when X; B when Y; ask when Z is unknown`)
on context-dependent diagnostic or multi-stack forks.
Read [references/hierarchy.md](references/hierarchy.md) when organising sections,
framing decisions, or writing `Done when:` criteria, and read
[references/value.md](references/value.md) when choosing body shapes,
calibrating specificity, or deciding split/reuse boundaries.

### 7. Bundle scripts

Bundle a script only when identical deterministic logic repeats across runs,
a step needs fragile local mechanical commands/flags, or output needs filtering
(1–2 line or run-varying commands stay inline).
Respect the project's runtime idiom: recommend Python with PEP 723 metadata
(stdlib first, plain `python3`) when portable or unsettled, or the project's
TypeScript runtime unless Deno is already present; confirm before adding any
runtime or writing.
Summarise output above ~10,000 characters behind `--full` or `--output` only
when output can grow unboundedly.
Verify every added or changed script in an isolated CLI environment
(`--help`, representative success, repeated-run idempotence, bad args exiting 2,
and any sibling `_test.py`) even when clean-context subagents are unavailable.
Read [references/scripts.md](references/scripts.md) when choosing script language
or writing, testing, or reviewing any bundled script.

### 8. Prune

Three passes over everything written or touched, description included, in order:
deduplicate across `SKILL.md`, `references/`, and live `--help` or schemas
(caching only shared, expensive or error-prone external traps);
relevance (delete stale or irrelevant lines);
no-op hunt (delete default-known filler whole on the floor tier while preserving
explicit low-frequency safety and edge-case guardrails; never reword filler softer).
No per-sentence draft deletion ledger is required.
Read [references/pruning.md](references/pruning.md) when running the passes
or weighing whether a guardrail protects a rare edge case.

### 9. Lint

Run the linter shipped with this skill,
[`assets/lint_skill.py`](assets/lint_skill.py), over the pruned skill:
`uv run <this-skill>/assets/lint_skill.py --skill <dir>` when `uv` is installed,
`python3 <this-skill>/assets/lint_skill.py --skill <dir>` otherwise
(same findings; `--json` for machine output).
`<this-skill>` is the directory this `SKILL.md` was loaded from.
Fix every error and re-run until it exits 0.
For each warning, apply it or write down why it does not apply.

### 10. Test

Run [references/testing.md](references/testing.md) when executing full-suite
or targeted regression subagent evaluations; for mechanical-only changes,
verify lint and isolated script CLI checks and record the skip reason.
With subagents, run triggers at least twice and outcome tasks once on the floor
tier in an isolated worktree with the candidate exposed (adding baselines and
strong-tier rigidity spot-checks per risk tier), observing loading in order:
host traces, turn-1 prompt plus follow-up query, or last-resort `SKILLS_LOADED:`
(noting observer-bias risk). Grade outputs via an uninvolved subagent.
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

## Gotchas

- The linter's reachability check follows one hop:
  a file linked only from a reference that `SKILL.md` links counts;
  one linked from a deeper file does not.
