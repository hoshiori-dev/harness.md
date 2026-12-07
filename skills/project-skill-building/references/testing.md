# Behavioural tests

Read when choosing the evaluation risk tier, writing test cases,
selecting a loading observation method, or running clean-context subagent tests.

## 1. Risk-tiered evaluation before the first edit

Scale subagent evaluation to change risk:

- **Full suite** (new high-reach skills, trigger-boundary rewrites, workflow
  restructures, or lowered model floors): at least three trigger prompts mixing
  direct and indirect phrasing, three near misses sharing vocabulary, and two
  outcome tasks with an observable rubric, critical failures, and passing
  threshold. Include a bare-model or prior-version baseline comparison where
  applicable, and a strong-tier rigidity spot-check when heavy prescriptive
  steps were added.
- **Targeted regression** (localized instruction or `references/` edits):
  targeted trigger and outcome cases covering the edited behaviour.
- **Mechanical only** (typos, metadata, or a user-confirmed low-risk internal
  fast path): skip subagent behavioral cases, record the skip reason, and run
  `lint_skill.py` plus isolated script CLI verification.

Each rubric item is judged without seeing the skill.
The critical failures and passing aggregate are declared before any output exists.

Every solver (trigger and outcome alike, except the strong-tier rigidity
spot-check) runs on the least capable model tier the skill claims to carry,
with task text, inputs, tools, and limits equal across solvers.
A stronger solver clears the rubric on its own priors and certifies a skill
that breaks below the tier it claims; the floor tier is also the cheaper run.
When the host fixes the solver model or a run escalates,
the result certifies only the tier that ran.
Always run isolated script CLI checks for any added or changed script,
even when clean-context subagents are unavailable.

## 2. Observing whether the skill loaded

Observe loading in strict confidence order:

1. **Tier 1 — Host telemetry or execution traces**: skill-load telemetry,
   tool-call logs, or file-read traces showing the candidate `SKILL.md` loaded.
2. **Tier 2 — Unmodified turn-1 prompt plus follow-up query**: send the trigger
   prompt cleanly without any suffix, then ask in turn 2 which skills or files
   guided the response.
3. **Tier 3 — `SKILLS_LOADED:` suffix (last-resort fallback only)**: when neither
   Tier 1 nor Tier 2 is possible, append this line without naming the skill,
   and record observer-bias risk with the results:

```text
End your answer with SKILLS_LOADED: <comma-separated skill names or none>.
List only skills whose bodies you actually loaded; do not load a skill
merely to report it.
```

A missing or malformed report invalidates a Tier 3 attempt.

## 3. Isolation

Create a disposable worktree detached at the current HEAD immediately
before each run, copy in the complete candidate (staged, unstaged,
and intended untracked files), and keep every output outside version control.
Make the candidate visible to each solver's normal skill discovery.
Each writing solver gets its own worktree and output directory;
concurrent writers never share one.

When no worktree can be created or the candidate cannot be exposed,
run in the best available environment,
note which version of the skill
(installed or candidate) the observation reflects,
and record the degradation with the results. A degradation never blocks the run;
it is reported with it.

Never tell a trigger-test solver to use the target skill.

## 4. Running and grading

- **Trigger accuracy**: a fresh clean-context subagent per attempt.
  Run each case at least twice, up to three attempts:
  it passes when two valid attempts match the expected decision,
  fails when two contradict it,
  and is otherwise skipped and reported as inadequate observability.
- **Outcome quality**: one solver per task in its own worktree;
  keep every output, failures included.
  An output counts only when the observation shows the skill loaded;
  the same three-attempt limit applies.
  Compare against a bare-model or prior-version baseline where applicable in
  full-suite runs, and spot-check an outcome on a strong-tier solver when heavy
  prescriptive steps were added to confirm they do not cause brittle failure.
- **Independent grading**: anonymise the solvers and give outputs, rubric,
  and critical failures to a clean-context subagent that produced none of them.
  The floor rule binds solvers, not graders:
  grade on a model capable of applying the rubric reliably.
  Require a score and concrete evidence per item.
  Accept only with no critical failure and an aggregate
  at or above the declared threshold.

## 5. Report and clean up

Record prompts, risk tier (and any skip reason), observation tier (noting
observer-bias risk for Tier 3), solver tier, rubric, results, scores,
baseline or rigidity checks when run, isolated script CLI results, evidence,
every degradation, and every skipped case with its reason.
Remove every test worktree, snapshot, fixture, and output.
Confirm the authoring worktree holds only the intended changes.
