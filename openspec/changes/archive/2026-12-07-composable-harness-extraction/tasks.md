# Tasks

## 1. Shared block and `harness-distill` composable extraction

- [x] 1.1 Add the `composable-component` shared block to `.agents/knowledge/shared-blocks.md` and implement need-based extraction scope (whole harness, named composable topics, survey-first topic selection) and atomic composable component rules in `skills/harness-distill/SKILL.md`, `skills/harness-distill/references/composable.md`, `skills/harness-distill/references/portable.md`, and `skills/harness-distill/references/sections.md`. Closes the `harness-distill` scenarios of "Scope is settled before reading", "Composable components are atomic", and "Outcomes" ("Composable topic component, atomic"). Verify: `just skills-check` and `just check` pass with no warnings on skill files.

## 2. `harness-adopt` composable extraction

- [x] 2.1 Add the `composable-component` shared block and implement need-based extraction scope (whole harness, named composable topics, survey-first topic discovery through the read-only reader) and atomic composable component rules in `skills/harness-adopt/SKILL.md`, `skills/harness-adopt/references/composable.md`, `skills/harness-adopt/references/portable.md`, and `skills/harness-adopt/references/sections.md`. Closes the `harness-adopt` scenarios of "Scope and output", "Composable components are atomic", and "Outcomes" ("Public repository, composable topic component"). Verify: `just skills-check` and `just check` pass with no warnings on skill files.

## 3. `harness-md` composable guidance and documentation

- [x] 3.1 Add single-topic composable component writing and revising guidance to `skills/harness-md/SKILL.md` and `skills/harness-md/references/writing.md`, and update workflow summaries in `README.md`, `README.zh.md`, `site/src/content/docs/en/workflows.md`, and `site/src/content/docs/zh/workflows.md`. Closes the `harness-md` scenarios of "Composable component writing guidance". Verify: `just skills-check`, `just harness-check`, `just site-check`, and `just check` pass.

## 4. Acceptance

- [x] 4.1 Run `just gen` and verify no generated file changes (`just gen --check` exits 0).
- [x] 4.2 Run `just skills-check` and verify it exits 0 with all descriptions and bodies within budget.
- [x] 4.3 Run `just check` and verify it exits 0.
- [x] 4.4 Run the behavioural tests of every new or changed scenario of `harness-distill`, `harness-adopt`, and `harness-md` through clean-context subagents on the least capable model tier available, and record each scenario's pass or fail in the pull request. Verify: every scenario passes and is recorded.
- [x] 4.5 Run `just clients-validate` and verify it exits 0.

## 5. Review follow-up

- [x] 5.1 Scope step 6 defect checks and survey-first `Done when:` in `harness-distill`, judge composable review checklists by topic boundary across touched layers in `harness-distill` and `harness-adopt`, and align `Triggering` ("Invoked by name with no argument") in `specs/skill/harness-distill/spec.md`. Verify: `just skills-check`, `just spec-check`, and `just check` pass with no warnings.
- [x] 5.2 Align `composable-component` shared block and `harness-distill` `Triggering` ("Invoked by name for one aspect") for explicit topic combining, move `harness-adopt` survey-first topic derivation after read-only git convention and licence checks, and align `harness-distill` "Composable topic component, atomic" assumption phrasing. Verify: `just skills-check`, `just spec-check`, `just check`, and `openspec instructions apply --change "composable-harness-extraction" --json` pass.
