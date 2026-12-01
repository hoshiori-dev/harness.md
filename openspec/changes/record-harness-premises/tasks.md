# Tasks

## 1. Knowledge layer

- [x] 1.1 `knowledge-building`: a reference on the premises record,
  the entrypoint block and the conditions file as assets,
  the build step that writes them, the check in Verify,
  and the audit that reads them.
  Verify: `just skills-check` passes; the scenarios of the delta
  for `skill/knowledge-building` are each covered by a passage of the skill.

## 2. Entries

- [x] 2.1 `harness-create`: hand the conditions, the ones likely to change,
  and the layers left out to the Knowledge builder;
  show the record's wording in the overview; say in the closing report
  when nothing was recorded.
  Verify: `just skills-check` passes.
- [x] 2.2 `harness-improve`: compare the record with today in the fitness
  reference, bring it up to date in the plan, propose it where it is missing.
  Verify: `just skills-check` passes.

## 3. Entropy layer

- [x] 3.1 `entropy-building`: the routine asks the record's questions,
  and the conditions file is a required path of the self-check.
  Verify: `just skills-check` and `just test` pass.

## 4. Knowledge

- [x] 4.1 Add the convention to `.agents/knowledge/plugin-architecture.md`.
  Verify: `just harness-check` passes.

## 5. Acceptance

- [x] 5.1 `just check`.
  Verify: exits 0.
- [ ] 5.2 Run the behavioural tests of every new scenario,
  "Premise moves during an ordinary task" as a task in a built project.
  Verify: pass or fail per scenario is recorded in the pull request.
