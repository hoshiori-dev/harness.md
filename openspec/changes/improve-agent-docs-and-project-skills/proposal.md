# Proposal

Issue: [#63](https://github.com/hoshiori-dev/harness.md/issues/63).

## Why

Two core authoring skills, `knowledge-building` and `project-skill-building`, carry gaps between the methodology this plugin teaches and how agents execute day-to-day documentation and skill tasks:

- `knowledge-building` misses everyday direct requests to write, route, prune, or repair a single project document; leaves non-Claude host entrypoints (`GEMINI.md` and similar files) unconsolidated; lacks an over-splitting guard and reserved contract filename protection (`DESIGN.md`); relies on bare prohibitions instead of paired positive alternatives; and ships a dense `Premises` block in `assets/agents-md.md`.
- `project-skill-building` applies uniform procedural rigidity even where strong models need constraints and `why` rather than choreography; gives no guidance on choosing among inline instructions, skill `scripts/`, project CLIs/recipes, and host-registered MCP servers; mandates a single decision shape even for context-dependent diagnostic forks; restricts body shapes unnecessarily; applies output-cap and TypeScript-runtime defaults too rigidly; lacks risk-tiered behavioural testing and three-tier loading observation; omits mandatory isolated CLI checks when subagents are absent; and ships `lint_skill.py` without an unconditional-reference warning.
- Shipped descriptions total `7,816 / 8,000` characters, leaving `184` characters of headroom under the shared budget while companion assets (`entropy-building/assets/sync-skill.md`, `entropy-building/assets/reclamation-skill.md`), harness references (`symptoms.md`, `placement.md`), and repository rules (`.agents/knowledge/skill-quality.md`, `.agents/skills/plugin-development/SKILL.md`) need alignment with the updated authoring rules.

## What Changes

Domain: skill.
Clients: Claude Code, Codex, and Antigravity.
No entry is added or removed.

- Changed: `knowledge-building` loads for everyday direct single-document requests within its 240-character builder budget, supports a direct single-document fast path (with deterministic checks and entrypoint budget protection), consolidates host entrypoints onto `AGENTS.md` (distinguishing shadowing files such as `CLAUDE.md` from additive files such as `GEMINI.md`), restricts environment fact caching to shared repo-scoped facts while excluding machine-local facts, prevents over-splitting and protects reserved contract filenames, calibrates guidance to the weakest supported model without over-choreographing stronger models, pairs anti-prior guardrails with positive actions, and applies three-pass pruning that preserves rare-branch safety rules.
- Changed: `project-skill-building` balances capability-floor clarity against strong-model rigidity, guides execution-surface selection across inline instructions, skill `scripts/`, project CLIs or task-runner recipes, and host-registered MCP servers owned by Environment, anchors descriptions to concrete artifacts and consistent domain terms, supports `Route by task` dispatch and flat checklist bodies bound by checkable `Done when:` criteria, uses procedural defaults or diagnostic selection criteria as the choice warrants, forbids hidden mid-turn skill auto-chaining, enforces pure payload templates in `assets/`, respects project runtime idioms with mandatory isolated CLI verification for scripts, scales behavioural testing to risk with bare/prior baselines and three-tier loading observation, preserves rare-branch safety rules during pruning, and adds an unconditional-reference warning to `lint_skill.py`.
- Changed (companion harness, assets, and budget headroom):
  - `skills/knowledge-building/assets/agents-md.md`: tightened `Premises` section preserving its untrusted-input safety boundary.
  - `skills/entropy-building/assets/sync-skill.md` and `skills/entropy-building/assets/reclamation-skill.md`: aligned with `Not for` description clauses and checkable `Done when:` boundaries.
  - `skills/harness-improve/references/symptoms.md`, `skills/harness-architecture/references/placement.md`, and `skills/harness-create/references/final-review.md`: aligned with shadowing-vs-additive host entrypoint consolidation, execution-surface placement, over-splitting guards, and symptom diagnosis.
  - `.agents/knowledge/skill-quality.md` and `.agents/skills/plugin-development/SKILL.md`: aligned with the updated authoring, pruning, script-testing, and risk-tiered behavioural testing standards.
  - Near-ceiling 700-character descriptions (`harness-md`, `harness-architecture`, `openspec-workflow`, `lightweight-spec-workflow`, `spec-kit-workflow`, `spec-driven-development`): non-behavioural wording compression freeing headroom below the 8,000-character ceiling without altering trigger semantics.
- Unchanged: the `HARNESS.md` format, both format validators, `harness-reader`, `harness-verifier`, the four entry skills' workflows (`SKILL.md`), `harness-md-clean`, and the remaining six layer builders.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill/knowledge-building`: direct single-document fast path and trigger coverage, multi-host entrypoint consolidation, shared-only environment caching excluding machine-local facts, floor-tier calibration without strong-tier rigidity, over-splitting guard, reserved contract filename protection, paired guardrails, and three-pass pruning.
- `skill/project-skill-building`: execution-surface selection, floor-vs-rigidity balance, flexible body shapes, two-mode decision guidance, anti-chaining, asset purity, idiom-respecting script rules with isolated CLI testing, rare-branch-preserving pruning, risk-tiered behavioural testing with three-tier loading observation, and `lint_skill.py` unconditional-reference warning.

## Impact

- `skills/knowledge-building/`: `SKILL.md`, `references/`, and `assets/agents-md.md`.
- `skills/project-skill-building/`: `SKILL.md`, `references/`, `assets/lint_skill.py`, and `assets/lint_skill_test.py`.
- `skills/entropy-building/`: `assets/sync-skill.md` and `assets/reclamation-skill.md`.
- `skills/harness-improve/references/symptoms.md` and `skills/harness-architecture/references/placement.md`.
- `.agents/knowledge/skill-quality.md` and `.agents/skills/plugin-development/SKILL.md`.
- Near-ceiling 700-character `skills/*/SKILL.md` descriptions compressed non-behaviourally for global budget headroom.
- No generated client files (`.claude-plugin/*`, `.agents/plugins/marketplace.json`), `com.anthropic.claude-code/`, format specifications, or `HARNESS.md` validators change.

## Acceptance

**Becomes true:**

- `knowledge-building` triggers on direct single-document requests, executes the direct fast path with deterministic verification, consolidates host entrypoints without redundant pointers on additive files, excludes machine-local facts while bounding shared environment caching, prevents over-splitting, protects reserved contract filenames, pairs anti-prior prohibitions with positive actions, and preserves rare-branch safety guardrails during three-pass pruning (verified by the scenarios of `skill/knowledge-building`).
- `project-skill-building` guides surface selection across inline instructions, skill `scripts/`, project CLIs/recipes, and host-registered MCP servers owned by Environment, balances capability-floor clarity against strong-tier rigidity, supports `Route by task` and flat checklist bodies, applies procedural defaults or diagnostic selection criteria, rejects hidden auto-chaining, keeps `assets/` pure, verifies bundled scripts in isolated CLI runs, runs risk-tiered behavioural tests with three-tier loading observation, and warns on unconditional `references/` pointers in `lint_skill.py` (verified by the scenarios of `skill/project-skill-building` and `just test`).
- Companion assets, harness references, and repository skill-quality docs (`agents-md.md`, `sync-skill.md`, `reclamation-skill.md`, `symptoms.md`, `placement.md`, `.agents/knowledge/skill-quality.md`, `.agents/skills/plugin-development/SKILL.md`) align with the updated rules without contradictions (`just harness-check` and `just skills-check` pass).
- All 19 shipped descriptions stay within per-role caps (`<= 240`, `<= 400`, `<= 700`) and comfortably below `8,000` characters total via non-behavioural compression (`just skills-check` exits 0).
- `just check`, `just spec-check`, `just test`, and `just clients-validate` pass, and behavioural tests for the updated skills pass in clean-context subagents and are recorded in the pull request.

**Stays true:**

- No skill or agent is added or removed; seven layers with one builder each remain, and `just gen --check` produces no diff.
- The `HARNESS.md` format, `spec/spec.md`, `spec/spec.zh.md`, and both `HARNESS.md` validators remain unchanged; existing conforming `HARNESS.md` files remain conforming.
- `knowledge-building` preserves `Owns the Knowledge layer` in its description, never routes ordinary tasks to `HARNESS.md`, treats marked directories in the knowledge folder as one unit, and never invents a `HARNESS.md` or unsettled premises record.
- `lint_skill.py` runs with zero external dependencies on plain `python3` and preserves all existing checks and exit codes (`0`, `1`, `2`).
- Nothing written into a target project names the plugin, its skills, or its agents (`deposited-files-stand-alone`).
