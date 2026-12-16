# Auditing Gates

Read when running the audit step:
what to look for, and how each finding is classed and disposed.
The source of truth is the project's recorded gate decisions and premises
(in `AGENTS.md`, `.agents/knowledge/harness-decisions.md`,
or the checks knowledge file) when present,
otherwise what the decide step recommends for the project's conditions.

## What to look for

- a check the source of truth names with no hook entry, recipe, or CI job:
  **missing**, **medium** (**high** for the secret scan);
- a check that runs but the project's recorded check decisions do not name:
  **stale**, **low**, disposition: update the recorded decisions to account for it or remove the check;
- a check that cannot fail (`|| true`, `continue-on-error`, `allow_failure`,
  a skipped job the gate counts as success, a `paths:`
  filter on the workflow carrying the gate): **contradictory**, **high**;
  not a job the gate does not count (or in a pipeline with no gate)
  that an agreed decision, recorded check decision,
  or its own comment in the pipeline names as advisory,
  unless the source of truth requires that check to block;
- a hook slower than the budget (such as running the full test suite before commits):
  **excessive**, **medium**;
- a hook without the secret scan: **missing**, **high**;
- a custom check whose message lacks the rule or the alternative,
  or that passes on unreadable input: **missing**, **medium**;
- CI jobs that run commands differing from the recipes:
  **contradictory** or **duplicated**, **medium**;
- unpinned actions or images: **missing**, **high**;
  a workflow triggered by `pull_request_target` running pull-request code: **contradictory**, **high**;
- check output that arrives as a full log although the tool has a quiet mode:
  **excessive**, **low**;
- a configuration change that weakened a rule
  (`git log -p` on the check configuration:
  a deleted rule, a widened exclusion with no reason): **contradictory**, **high**;
- a design gap: the conditions say a wrong change
  is costly or agents run unattended,
  and the recorded gate setup gates less than the decide step recommends for them:
  **missing**, **medium** (**high** when a safety boundary is missing).

## What each finding carries

Each finding takes the form the skill's rule on findings gives:
class, severity, evidence, source of truth, one proposed disposition.
Evidence is `path:line` or a command and its output;
for a slow hook, the measured or reported time.
The source of truth is the recorded check decision or premise when present,
or the condition that calls for the gate.
The disposition is one of: fix the artifact
(a slow hook: move the tests to CI and a scoped recipe),
or update the recorded decisions or premises
(a check that runs without a recorded decision; a design gap).
