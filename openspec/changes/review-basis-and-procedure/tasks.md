# Tasks

## 1. The Completion layer owns review

- [x] 1.1 Add the review decision to `completion-building`:
  row 11 and its marks in `references/decisions.md`,
  the new `references/review.md` (forms, rows of a basis, finding forms,
  procedure, conditional rules), and the pointers in `SKILL.md`
  (description, steps 1, 2, 3, and 7).
  Closes the scenarios of "Review follows how unattended agents are"
  and "A review basis is taken from the project".
  Verify: `just skills-check` passes
  and the description stays within 240 characters.
- [x] 1.2 Add what build deposits:
  `assets/knowledge-review.md`, `assets/reviewer-brief.md`,
  and steps 4 and 5 of `SKILL.md`.
  Closes the scenarios of "Build deposits the review the decisions describe".
  Verify: `just skills-check` passes
  (placeholders only on `# CONFIGURE:` lines, both assets reachable).
- [x] 1.3 Add the review findings to `references/audit-findings.md`
  and the omitted-layer rule of `SKILL.md`.
  Closes the scenarios of "Audit reports review that cannot converge".
  Verify: `just skills-check` passes.

## 2. The Feedback layer builds no reviewer

- [x] 2.1 Take the reviewer out of `feedback-building`:
  `SKILL.md`, `references/decisions.md`, `references/audit-findings.md`,
  `references/review-pass.md`, `assets/knowledge-verification.md`,
  and delete `assets/reviewer-instructions.md`.
  Closes "Review handed over", "Client without subagents",
  "Reviewer that can write", "Decisions covered", and "Intent not recorded".
  Verify: `just skills-check` passes
  and no file under `skills/feedback-building/` builds a reviewer.
- [x] 2.2 Take the reviewer out of the Feedback row of the three
  thickness tables (`harness-create` `references/thickness.md`,
  `harness-improve` `references/fitness.md`,
  `harness-architecture` `references/context-defaults.md`)
  and say under the Completion table of the first where review is settled.
  Verify: `just skills-check` passes;
  the three tables are read side by side.

## 3. The entry and the manual

- [x] 3.1 Add the symptom row to `harness-improve`
  (`references/symptoms.md`).
  Closes the scenarios of "Review that does not converge is a symptom".
  Verify: `just skills-check` passes.
- [x] 3.2 Add `references/review.md` to `harness-architecture`
  and its pointer in `SKILL.md`.
  Closes the scenarios of "The method's account of review".
  Verify: `just skills-check` passes.

## 4. Acceptance

- [x] 4.1 `just gen`.
  Verify: no generated file changes.
- [x] 4.2 `just skills-check`.
  Verify: exits 0.
- [x] 4.3 `just check`.
  Verify: exits 0.
- [x] 4.4 Run the behavioural tests of every new or changed scenario
  of the four skills through clean-context subagents
  on the least capable tier, and record each result in the pull request.
  Verify: every scenario has a recorded pass or fail.
- [x] 4.5 `just clients-validate`.
  Verify: exits 0, or the pull request says which client was not available.

## 5. Review follow-up

- [x] 5.1 Correct the review start, scope, and outcome in the deposited rules
  and the methodology manual.
  Verify: the generated review runs before handoff, starts with the checks
  available before review, covers actual inputs and new components,
  uses a trusted context, and stops when a reviewer fails twice.
  A completed round with no findings can pass.
- [x] 5.2 Keep review checks on the current commit and review records
  within their approved audience. Check the actual scope a reviewer receives.
  Verify: cases for fixes requiring CI, checks on untrusted changes,
  a record with a restricted audience, updated input scope, and dynamic briefs.
- [x] 5.3 Use the contract as the source of the workflow skill's finish rules
  and keep check output inside the review's data boundary.
  Verify: the workflow marker reaches the contract before ready,
  and a red check's output is treated as evidence.
- [x] 5.4 Bind each review result to the commits the reviewer read.
  Verify: an outside update during review invalidates the older result.
- [x] 5.5 Keep shared verification and record rules in both review procedures.
  Verify: the one-reviewer and full forms retain the shared section,
  and the basis-only form omits it.
