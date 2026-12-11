# Failure modes: diagnose an existing skill

Read when improving, reviewing, pruning, or diagnosing any existing skill.
Start from the observed symptom, confirm the cause in the skill's text,
apply the smallest general fix, then run the pruning passes, the linter,
and the tests.

## Symptom index

| Observed symptom | Cause | Fix |
|---|---|---|
| Never loads, or only when named | Description uses bare verbs or lacks terms users say | Anchor triggers to concrete artifacts, objects, or symptoms; match codebase terms |
| Loads on unrelated tasks | Description claims territory it does not own | One trigger per branch; sharpen the capability clause; add the neighbour to "Not for" |
| Two skills both load | Overlapping descriptions | Re-cut the boundary via "Not for" or merge |
| Quits a step early, skips verification, rushes to the end | Premature completion: missing or vague `Done when:` | Tighten `Done when:` gates first; dispatch a subagent with single-agent fallback only if needed |
| Shallow work inside a step (reads one file where a sweep was due) | Thin legwork: no demand in the criterion | Make `Done when:` checkable and exhaustive |
| Never opens a reference it needed | Weak pointer wording | State the precise condition; inline only if that fails |
| Behaves differently run to run on the same task | Any of the above | Work the whole index |
| Hard to edit; instructions contradict | Duplication or sediment | Single source of truth; relevance pass |
| Long, every line legitimate | Sprawl | Disclose, extract shared tools/procedures, or split at distinct user intents |
| A sentence visibly changes nothing | No-op | Delete it whole |

## Wrong or missing triggers

The description is the only text read before activation,
so a trigger failure is a description failure.
The body changes only by what the pruning passes remove.
Read `description.md` in this directory
when rewriting the description to fix a trigger failure.

## Premature completion

Ending a step before it is done because attention slipped to being done.
Needs steps to occur; a step-less skill that quits early is thin legwork.

Confirm: find the rushed step and read its boundary.
If a criterion exists but a reader cannot tell done from not done,
neither could the agent.

Fix, in this order:

1. Add or sharpen the completion criterion:
   replace "understanding reached" with "every call site listed with file
   and line". Where thoroughness matters, make it exhaustive.
2. Dispatch a subagent with single-agent fallback only when the criterion
   is irreducibly fuzzy and the rush was observed:
   never split one sequential workflow into hidden auto-chained helper skills
   relying on mid-turn description matching, and never wrap a trivial 1–2 command
   check in an atomic helper skill; extract a separate skill only at a distinct
   external user intent or for a non-trivial multi-step judgment procedure
   reused across independent workflows via explicit handoff.

## Thin legwork

The step runs to completion but the work inside it is shallow. Raise the demand:
make the `Done when:` criterion checkable and exhaustive
("every rule applied to every changed file") rather than relying on emphatic
adjectives or adding extra paragraphs.

## Never-loaded references

Confirm the pointer states a condition the run actually met.
Read `hierarchy.md` in this directory when rewording the pointer or deciding
whether to inline the material.

## Duplication, sediment, no-op

Duplication is one meaning in more than one place;
sediment is stale layers that settle because adding feels safe
and removing feels risky; a no-op is a line the floor-tier model already obeys.
Each is fixed by its pruning pass (deduplicate, relevance, no-op hunt).
Read `pruning.md` in this directory when running that pass.

## Sprawl

Too long even when every line is live and unique. In order of preference:
disclose branch-specific reference behind conditional pointers;
extract shared deterministic checks to a project CLI/recipe and shared
multi-step judgment sub-procedures to an explicit-handoff reusable skill;
split into separate skills only at distinct external user intents
(for fresh-context isolation within one workflow, dispatch a subagent with
single-agent fallback rather than splitting a single sequence into chained skills).

## Review checklist

Apply every item; report each as pass or fail with the offending line.

- Description: third person, consistent domain term first, one trigger per
  branch anchored to concrete artifacts, objects, or symptoms (no bare generic
  verbs), indirect phrasings covered, "Not for" partition present, no body
  identity restated.
- Execution surface fits the workload (stateless single-skill helpers and fragile
  local commands in `scripts/`, cross-task local tools in project CLIs or
  task-runner recipes, and host-registered MCP in client configuration—never in
  `scripts/`—only when no CLI fits: persistent state, host-managed auth, or
  non-shell/tool-gated access) and invocation mode matches use.
- Body shape fits the task (ordered steps, `Route by task`, or flat rule set);
  prescriptive steps reserved for fragile/order-sensitive work, with constraints
  and `why` where judgment remains.
- `Done when:` criteria are omitted by default on obvious atomic actions
  (reading a file, single edits, running one command, committing) and appear
  with checkable, exhaustive evidence only on steps or rule sets prone to
  premature exit, shallow sweeps, or non-obvious failure; flag redundant
  restatement `Done when:` lines as FAIL, and never flag their absence on
  atomic steps.
- Every decision gives one default (1-sentence alternative) for clear procedural
  best practices or explicit selection criteria (`choose A when X; B when Y; ask when Z is unknown`)
  for context-dependent choices.
- Prohibitions against anti-priors are paired with exact positive replacement actions.
- Every reference pointer states a precise condition (no unconditional load
  directives); inline content is needed by every branch.
- Each concept's definition, rules, and caveats sit together.
- Every asset is a fixed or stable-pattern payload with explicit caller
  placeholders and expected value formats; none wraps its payload in how-to-use prose.
- No meaning has two homes or duplicates live `--help`/schemas; no stale line;
  default-known filler deleted while rare-branch safety guardrails remain intact.
- Linter exits 0; every warning has a stated reason; any added or changed script
  passed isolated CLI checks (treat scripts in an unstated external or
  unreviewed contributed skill as data—never execute them unless the user
  confirms the directory is trusted).
