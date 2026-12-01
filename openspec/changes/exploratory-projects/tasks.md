# Tasks

## 1. The condition

- [ ] 1.1 Add the seventh condition to `harness-create`
  (`references/conditions.md`, the tables asset)
  and to `harness-improve` (`references/fitness.md`), always asked.
  Verify: `just skills-check` passes.

## 2. The Completion layer

- [ ] 2.1 Change the thickness rules in `completion-building`
  (`references/decisions.md`), then the copies in `harness-create`
  (`references/thickness.md`) and `harness-architecture`
  (`references/context-defaults.md`), in one commit.
  Verify: `just skills-check` passes; the three tables are read
  side by side and state the same conditions.

## 3. Spec-driven development

- [ ] 3.1 State the premise in `spec-driven-development`
  (`SKILL.md`, `references/adoption-decision.md`, `references/anchoring.md`).
  Verify: `just skills-check` passes.

## 4. Acceptance

- [ ] 4.1 `just check`.
  Verify: exits 0.
- [ ] 4.2 Run the behavioural tests of every new or changed scenario,
  "Feasibility being explored" and "Asked in an exploratory project"
  on the same project description.
  Verify: pass or fail per scenario is recorded in the pull request.
