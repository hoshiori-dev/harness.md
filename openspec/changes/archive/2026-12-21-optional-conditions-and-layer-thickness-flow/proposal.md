# Proposal

Issue: [#76](https://github.com/hoshiori-dev/harness.md/issues/76).

## Why

Today, `harness-create` requires a full upfront project-management conditions questionnaire (including mandatory goal-statability and clients/model questions) and presents all seven layer thicknesses in one summary table with abstract levels (`omitted`, `light`, `medium`, `thick`). `harness-improve` likewise asks upfront conditions without distinguishing large overhauls from localized fixes, and thickness options do not consistently spell out what choosing each level concretely changes for the project.

## What Changes

Domains: `skill` (with matching documentation updates in `site/src/content/docs/en/workflows.md` and `site/src/content/docs/zh/workflows.md`; no `site` spec behaviour changes). Clients touched: `Claude Code`, `Codex`, `Antigravity`.

Entries changed (none added, none removed):
- Entries: `harness-create`, `harness-improve` (plus shared block updates for `decision-rounds` across the four entries, and `layer-thickness` across `harness-create`, `harness-improve`, `harness-architecture`, and the seven layer builders).

End state:
- **Light opening**: After observing the repository, `harness-create` clarifies only necessary baseline facts (goal if missing, non-goals, stack for an empty repository, existing contradictions), deferring clients and weakest model until the optional conditions interview or the specific layer decisions that need them.
- **Optional conditions interview**: Right after baseline facts, `harness-create` (and large-scale `harness-improve`) asks whether the user wants a project-management conditions interview (convention audience, maintenance horizon, wrong-change cost, unattendedness, goal statability) to assist layer thickness design. Choosing yes runs the interview and derives builder recommendations; choosing no skips the interview (including goal statability) and fabricates no unasked condition in premises or `.agents/knowledge/harness-decisions.md`, while still offering a recommended default when the stated goal or repository state clearly leans one way.
- **Ordered, impact-bearing layer thickness selection**: Regardless of whether the conditions interview ran, all seven layers (`Environment`, `Knowledge`, `Feedback`, `Gates`, `Authority`, `Completion`, `Entropy`) are stepped through in order for user thickness choice, leaving question-tool batching to the client framework. Every option names concrete deliverables (files, tools, checks, workflows) and states concrete project impact (protection gained, workflow or maintenance overhead added, or risks left open), rather than bare thickness labels.
- **Mandatory layer thickness decisions**: Offering "leave the rest to the agent" delegates remaining non-thickness decisions; layer thicknesses are delegated only on explicit user instruction.
- **Scoped `harness-improve` flow**: Rebuilds or large overhauls touching all layers offer the optional conditions interview and ordered impact-bearing thickness selection across all layers; localized improvements cover only touched layers with impact-bearing options, list untouched layers unchanged, and skip goal-statability when Completion is not touched.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill`: Update `Entries decide in rounds`, `Thickness per layer`, and `The thickness round says what is built` so layer thicknesses are explicit user choices (delegated only on explicit instruction), options include concrete deliverables and project impact, and repo/goal evidence can set defaults even without a conditions interview.
- `skill/harness-create`: Update `The design is settled in rounds`, `The project's conditions`, `The premises are recorded with the harness`, and `Outcomes` for the light opening, optional conditions interview, ordered seven-layer impact-bearing thickness selection, and skipped-interview premises recording.
- `skill/harness-improve`: Update `The work is settled in rounds` and `Whether the goal can be stated is a condition` to distinguish full-harness overhauls from localized improvements.

## Acceptance

**Becomes true:**

- `just spec-check` passes with `openspec/changes/optional-conditions-and-layer-thickness-flow/` carrying no `tasks.md` before `spec:approved`.
- `just check` passes across specs, skill checks, harness checks, unit tests, and site build.
- Clean-context behavioural scenarios pass for `harness-create` (assisted interview path, skipped-interview path with repo/goal defaults, mandatory thickness selection, impact-bearing options) and `harness-improve` (large overhaul vs localized edit).
- `just clients-validate` confirms the plugin loads cleanly in Claude Code, Codex, and Antigravity.

**Stays true:**

- No file in the target project is created or modified before the user approves the overview.
- Existing working conventions (task runner, lint config, branch/commit style, spec carrier) are preserved unless the user asks to change them.
- Unasked project-management conditions are never fabricated in `AGENTS.md` or `.agents/knowledge/harness-decisions.md`.
- All shipped skill descriptions remain within budget (`just skills-check`), every `SKILL.md` stays under 500 lines, and `just gen --check` and `just validate` pass.
