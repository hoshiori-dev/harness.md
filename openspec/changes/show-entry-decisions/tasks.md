# Tasks

## 1. Shared rules

- [x] 1.1 Change the canon of `decision-rounds`, `plan-is-not-approval`,
  `nothing-lands-before-agreement`, and `layer-modes`
  in `.agents/knowledge/shared-blocks.md` and paste each into every skill
  that carries it; no skill body grows past its size advice.
  Verify: `just skills-check` passes with no body-size warning.

## 2. Builders

- [x] 2.1 In each of the seven builders, reword how a decision is returned
  (the three sources in place of "clearly better"),
  end the thickness rules in an open thickness where no condition selects one,
  and add the marks to `references/decisions.md`.
  Verify: `just skills-check` passes; no file under `skills/` says
  "clearly better"; each `decisions.md` names its marked decisions.

## 3. Entries

- [x] 3.1 `harness-create`: the thickness round with what is built,
  a reason, and the marks; the overview, its reference, the tables asset,
  the drafts, and the placeholder rule in the build and the final review.
  Verify: `just skills-check` passes; the scenarios of the delta
  for `skill/harness-create` are each covered by a passage of the skill.
- [x] 3.2 `harness-improve`: the same for its thickness round, plan,
  execution, tables asset, and final review.
  Verify: `just skills-check` passes; the scenarios of the delta
  for `skill/harness-improve` are each covered by a passage of the skill.

## 4. Knowledge and documentation

- [x] 4.1 Update `.agents/knowledge/plugin-architecture.md`
  and `.agents/knowledge/skill-quality.md`, the workflow paragraphs
  of `README.md` and `README.zh.md`, and the site's workflow pages
  in both languages.
  Verify: `just harness-check` and `just site-build` pass.

## 5. Acceptance

- [x] 5.1 `just gen --check` and `just check`.
  Verify: both exit 0.
- [ ] 5.2 Run the behavioural tests of every new or changed scenario
  through clean-context subagents on the least capable tier available.
  Verify: pass or fail per scenario is recorded in the pull request.
- [ ] 5.3 `just clients-validate`.
  Verify: the result is recorded in the pull request.
