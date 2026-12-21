# Tasks

## 1. Shared Blocks and Architecture Contract

- [x] 1.1 Update `decision-rounds` and `layer-thickness` in `.agents/knowledge/shared-blocks.md`, sync byte-for-byte to every consuming `SKILL.md`, and update `.agents/knowledge/plugin-architecture.md`. Verify with `just skills-check` and `just harness-check` (closes `skill`: `Entries decide in rounds`, `Thickness per layer`, `The thickness round says what is built`).

## 2. Harness Create Workflow

- [x] 2.1 Update `skills/harness-create/SKILL.md` for the light opening, optional project-management conditions interview gate, ordered seven-layer impact-bearing thickness selection, mandatory thickness choices unless explicitly delegated, deferred clients/model, and non-fabricated premises handover. Verify with `just skills-check` (closes `skill/harness-create`: `The design is settled in rounds`, `The project's conditions`, `The premises are recorded with the harness`, `Outcomes`).
- [x] 2.2 Update `skills/harness-create/references/conditions.md`, `references/thickness.md`, `references/new-project.md`, `references/existing-project.md`, and `assets/harness-plan.md` with optional interview handling, per-layer concrete project impacts across all seven layers, repo/goal defaults when skipping the interview, and skipped-interview decision table templates. Verify with `just skills-check` and `just check-fast` (closes `skill/harness-create`: `The project's conditions`, `Outcomes`; `skill`: `The thickness round says what is built`).

## 3. Harness Improve Workflow

- [x] 3.1 Update `skills/harness-improve/SKILL.md` and `references/fitness.md` so rebuilds or large overhauls touching all seven layers offer the optional conditions interview and ordered impact-bearing thickness walk, while localized improvements cover only touched layers with impact-bearing options, list untouched layers unchanged, and skip goal statability outside Completion. Verify with `just skills-check` and `just check-fast` (closes `skill/harness-improve`: `The work is settled in rounds`, `Whether the goal can be stated is a condition`).

## 4. Workflow Documentation Mirrors

- [x] 4.1 Update `site/src/content/docs/en/workflows.md` and `site/src/content/docs/zh/workflows.md` in parallel to match the updated `harness-create` and `harness-improve` decision flows. Verify with `just site-check` and `just site-build`.

## 5. Final Verification

- [x] 5.1 Run `just gen --check`, `just skills-check`, `just check`, and `just clients-validate`, confirming all pass with zero errors.
- [x] 5.2 Run clean-context behavioural tests for the changed `harness-create` and `harness-improve` scenarios and record the results for PR #77.

## Workflow follow-up

- Archive `openspec/changes/optional-conditions-and-layer-thickness-flow/` on the branch after the maintainer's review.
