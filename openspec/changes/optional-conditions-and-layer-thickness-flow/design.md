# Design

## Context

`harness-create`, `harness-improve`, `.agents/knowledge/shared-blocks.md`, `.agents/knowledge/plugin-architecture.md`, and `site/src/content/docs/{en,zh}/workflows.md` currently encode a fixed flow in which `harness-create` interviews all project-management conditions (including mandatory goal statability and clients/model) before presenting all seven layer thicknesses in a single summary table with abstract levels, and `harness-improve` similarly asks conditions upfront without clearly separating full-harness overhauls from localized edits.

## Goals / Non-Goals

**Goals:**

- Keep the opening light in `harness-create` by clarifying only necessary baseline facts first and deferring clients and weakest model until the optional conditions interview or layer decisions that need them. Checked by clean-context `harness-create` behavioural scenarios.
- Gate the project-management conditions interview (including goal statability) behind an explicit yes/no choice, fabricating no unasked condition in `AGENTS.md` or `.agents/knowledge/harness-decisions.md` when skipped while still offering repo- and goal-backed defaults. Checked by `harness-create` and `harness-improve` scenarios.
- Require explicit user thickness selection across all seven layers in order (or all touched layers in localized `harness-improve`), never delegated via generic "leave the rest to the agent" without explicit user instruction, with concrete deliverables and project impacts on every option. Checked by `skill` catalog scenarios and entry behavioural tests.
- Keep `just skills-check`, `just spec-check`, `just harness-check`, `just gen --check`, `just validate`, and `just site-build` passing with every `SKILL.md` under 500 lines and description budgets unchanged or within limits. Checked by `just check`.

**Non-Goals:**

- Changing the `HARNESS.md` format specification, `cli/lint` validators, or `agent/*` definitions (`harness-reader`, `harness-verifier`).
- Adding or removing shipped skills or layer builders, or bumping `plugin.json` version.
- Hardcoding client-specific question-tool batch sizes or UI behaviour; question grouping stays governed by `references/question-tools.md` and each client framework's tool limits.
- Turning localized `harness-improve` runs into full seven-layer or full conditions questionnaires.

## Decisions

1. **Split baseline facts from the optional conditions interview.**
   After observing the repository, `harness-create` establishes only baseline blockers (goal if omitted, non-goals, stack for an empty repo, existing rule contradictions) and immediately asks whether the user wants a project-management conditions interview to help set layer thicknesses. Clients and weakest model move out of the opening into the optional interview or per-layer decisions that actually depend on them (e.g., Knowledge entrypoints or Authority permission files).
   *Rejected:* Asking clients, weakest model, and goal statability upfront regardless of the user's answer, which preserves the heavy questionnaire the user wants to avoid.

2. **Offer repo- and goal-backed defaults even when the interview is skipped.**
   When the user declines the conditions interview, `harness-create` (and full-overhaul `harness-improve`) skips interviewing unasked conditions, invokes builders or derives concrete per-layer options from observed facts and stated goals only, and still marks a recommended default wherever the stated goal or observed repository state clearly leans one way (for example, a deploy pipeline or published package leaning toward non-omitted Gates).
   *Rejected:* Withholding recommendations completely on the "no" path, which forces unnecessary guesswork when repo evidence already gives a clear signal.

3. **Separate non-thickness delegation from layer thickness selection.**
   Update the `decision-rounds` and `layer-thickness` shared blocks so "leave the rest to the agent" offered at the end of a round covers remaining non-thickness decisions, while layer thicknesses require explicit user selection unless the user explicitly instructs the agent to choose them.
   *Rejected:* Allowing a generic "leave the rest" reply before the thickness round to auto-select all seven thicknesses, which contradicts the requirement that layer thicknesses are deliberate user choices.

4. **Leave question-tool batching to the client framework while enforcing layer order and impact-bearing options.**
   `references/thickness.md` and `references/question-tools.md` require stepping through the seven layers in fixed order (`Environment`, `Knowledge`, `Feedback`, `Gates`, `Authority`, `Completion`, `Entropy`) and describing concrete deliverables plus project impact (protection gained, workflow or maintenance overhead added, or remaining risk) for every option, while letting the coding agent framework decide whether to emit one question call per layer or group them within tool limits.
   *Rejected:* Mandating strictly 7 separate single-question turns across all clients, which clashes with clients that batch multi-question tool calls cleanly.

5. **Scope `harness-improve` by change breadth.**
   When `harness-improve` runs a rebuild or large overhaul touching all seven layers' thicknesses, it uses the same flow as `harness-create`: optional conditions interview followed by ordered impact-bearing thickness selection across all seven layers. When the agreed work is localized (fixing drift, adding a check, adjusting one or two layers), it lists untouched layers unchanged and asks impact-bearing thickness choices only for touched layers, skipping goal statability when Completion is untouched.
   *Rejected:* Running the full seven-layer thickness walk on every `harness-improve` invocation, which adds friction to small repairs.

6. **Persist only observed facts and settled choices when the interview is skipped.**
   `AGENTS.md` and `.agents/knowledge/harness-decisions.md` record only conditions actually settled (observed or answered), stated goals, key cross-layer decisions (`Why`), and omitted layers with reasons and reopen triggers; unasked project-management conditions are never invented or backfilled.
   *Rejected:* Filling in assumed values for horizon or team size in `harness-decisions.md`, which causes false premise-drift alarms later.

## Affected Implementation Files (Planned After `spec:approved`)

- **Shared blocks & architecture contract**:
  - `.agents/knowledge/shared-blocks.md` (`decision-rounds`, `layer-thickness`) and matching blocks across the skills that carry them (`harness-create`, `harness-improve`, `harness-distill`, `harness-adopt`, `harness-architecture`, and the seven `*-building` skills).
  - `.agents/knowledge/plugin-architecture.md`.
- **Entry skills & references**:
  - `skills/harness-create/SKILL.md`, `references/conditions.md`, `references/thickness.md`, `references/new-project.md`, `references/existing-project.md`, `assets/harness-plan.md`.
  - `skills/harness-improve/SKILL.md`, `references/fitness.md`.
- **Documentation mirrors**:
  - `site/src/content/docs/en/workflows.md`, `site/src/content/docs/zh/workflows.md`.
- **Client-specific & generated files**:
  - None under `com.*`, `.claude-plugin/*`, or `.agents/plugins/marketplace.json` (no changes to `plugin.json` or `com.anthropic.claude-code/agents/`; verified by `just gen --check` and `just clients-validate`).

## Risks / Trade-offs

- **Skill body length & description budget**: Updating `decision-rounds`, `layer-thickness`, `harness-create/SKILL.md`, and `harness-improve/SKILL.md` could approach the 500-line skill limit or description budgets -> Keep detailed option-impact guidance in `references/thickness.md` and verify with `just skills-check`.
- **Nine-skill shared block drift**: Editing `layer-thickness` touches 10 skills and `decision-rounds` touches 4 entries -> Copy byte-for-byte from `.agents/knowledge/shared-blocks.md` and verify with `just skills-check`.
