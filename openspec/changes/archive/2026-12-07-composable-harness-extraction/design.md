# Design

## Context

See `proposal.md` for motivation.

Current state of the three affected skills:

- `skills/harness-distill/SKILL.md` is 405 lines; description is 371 / 400 characters.
  Step 1 currently recommends "The whole harness" unconditionally
  and offers "One document (recommended) or several" without distinguishing whole-harness extraction from composable topic extraction,
  nor does it offer surveying the project first before choosing topics.
- `skills/harness-adopt/SKILL.md` is 404 lines; description is 385 / 400 characters.
  Step 1 currently recommends "The whole harness" unconditionally and "One document" unconditionally,
  and reads the source project only after scope is fixed in step 1.
- `skills/harness-md/SKILL.md` is 401 lines; description is 682 / 700 characters.
  `skills/harness-md/references/writing.md` explains partial documents briefly,
  but gives no guidance on atomicity, excluding unrelated settings/best practices,
  or stating cross-layer dependencies neutrally for composable components.
- Total description budget across all shipped skills is 7,816 / 8,000 characters
  (184 characters of total headroom; 29 on `harness-distill`, 15 on `harness-adopt`, 18 on `harness-md`).
- Both `harness-create` (`references/references.md`) and `harness-improve` (`references/references.md`)
  already support reading multiple `HARNESS.md` references and explicitly refuse to merge conflicting decisions silently.
  Keeping extracted composable components atomic directly eliminates spurious conflicts at composition time.

## Goals / Non-Goals

**Goals:**

- Support three user-need-driven extraction modes (whole harness, named composable topics, survey-first topic selection)
  in both `harness-distill` and `harness-adopt`.
  Checked by the scenarios of `Scope is settled before reading` (`harness-distill`)
  and `Scope and output` (`harness-adopt`).
- Enforce strict atomicity for composable components across `harness-distill`, `harness-adopt`, and `harness-md`:
  topic-only decisions, no general harness best practices, no unrelated settings or adjacent same-layer rules,
  topic-scoped `Context`, neutral cross-layer assumptions, and explicit scope boundaries in `description` and introduction.
  Checked by the `Composable components are atomic` and `Composable component writing guidance` scenarios
  and by clean-context behavioural tests.
- Keep all `SKILL.md` files under the 500-line advisory warning and all skill descriptions within budget.
  Checked by `just skills-check`.
- Keep all shared rules synchronized via `.agents/knowledge/shared-blocks.md`.
  Checked by `just skills-check`.

**Non-Goals:**

- Modifying the `HARNESS.md` format specification (`spec/spec.md`), format specs, or validators (`scripts/lint_harness_md.ts`, `skills/harness-md/scripts/lint_harness_md.py`).
- Changing `harness-reader` (`com.anthropic.claude-code/agents/harness-reader.md`), `harness-verifier`, `harness-create`, `harness-improve`, or any layer builder.
- Adding a new skill, agent, or `metadata` field.
- Building a runtime merge/composition engine for `HARNESS.md` files (`harness-create` and `harness-improve` already weigh multiple references).

## Decisions

### 1. Three extraction paths driven by user need

In step 1 of `harness-distill` and `harness-adopt`,
when the invocation does not already settle scope,
ask what the user wants rather than recommending whole-harness extraction unconditionally:
(a) the whole harness,
(b) specific composable topic(s) already named or narrowed in conversation, or
(c) survey the repository first and present candidate topics to choose from.
For composable extraction, recommend one atomic portable document per topic.

*Rejected:* Always surveying the whole project before asking.
That slows down users who already know they want the whole harness or one specific topic.
*Rejected:* Keeping only "whole harness" vs "named aspects" without a survey-first path.
Users imitating an unfamiliar repository or auditing what parts of their own setup are worth extracting
often do not know which topics exist until a read-only survey lists them.

### 2. One atomic document per topic as the composable default

When the user chooses composable extraction (whether via named topics or survey-first selection),
recommend one document per topic (portable by default in `harness-distill`; always portable in `harness-adopt`),
while still allowing the user to group closely coupled topics into one document if explicitly requested.

*Rejected:* Recommending one combined partial document for multiple topics.
Combining topics in one file creates monolithic partial references that cannot be independently mixed and matched
and increases cross-reference conflicts.

### 3. Shared block plus on-demand `references/composable.md` and `writing.md` guidance

Extract the core atomicity invariant into a new shared block `composable-component` in `.agents/knowledge/shared-blocks.md`,
used by `harness-distill` and `harness-adopt`,
and place detailed scoping, negative examples (what to exclude: best practices, adjacent same-layer rules,
global Invariants/Style/File Structure unless requested), neutral assumption phrasing,
and review checklist items into a conditional `references/composable.md` in both skills
(loaded only when extracting composable components).
In `skills/harness-md/references/writing.md`, add a dedicated subsection on composable single-topic components
referenced conditionally from `skills/harness-md/SKILL.md`.

*Rejected:* Inlining all composable rules and examples into `SKILL.md`.
`harness-distill/SKILL.md` (405 lines), `harness-adopt/SKILL.md` (404 lines), and `harness-md/SKILL.md` (401 lines)
are already close to the 500-line warning threshold, and whole-harness runs should not pay context for composable-only rules.

### 4. Keep `harness-reader` layer-based and filter topics in `harness-adopt`

In `harness-adopt`, survey-first mode runs `harness-reader` across all seven layers to produce the candidate topic list,
and named-topic mode maps each topic to the relevant layer(s) for `harness-reader`
and filters out adjacent rules in step 4 using `references/composable.md`.

*Rejected:* Extending `harness-reader` to accept free-text topic filters.
`harness-reader` is deliberately layer-scoped and read-only; keeping topic selection and atomicity filtering
in `harness-adopt` avoids changing the Claude Code agent spec and keeps Codex/Antigravity fallback behaviour identical.

### 5. Keep the `HARNESS.md` format and validators unchanged

Scope boundaries, excluded areas, and cross-layer assumptions are expressed in `description`, introduction,
and `Context` prose rather than adding a new frontmatter key or validator finding code.

*Rejected:* Adding a `metadata.scope` or `composable` key checked by the validator.
The format intentionally imposes zero required body sections or semantic lint rules on prose,
and adding validator rules would break the format stability invariant.

### 6. Recommend portable design for composable extraction in `harness-distill`

When `harness-distill` runs in composable mode, recommend a portable design
(with project-specific names generalised and defects excluded) while still allowing as-is description if the user explicitly asks for it;
when `harness-distill` runs for the whole harness, retain the existing default (as-is description, or portable when chosen).

*Rejected:* Forcing portable-only for all `harness-distill` runs.
Users sometimes need an accurate as-is snapshot of their own project.

## Files

Planned edits after `spec:approved`:

- `.agents/knowledge/shared-blocks.md`: add `composable-component` shared block.
- `skills/harness-distill/SKILL.md`, `references/portable.md`, `references/sections.md`, new `references/composable.md`.
- `skills/harness-adopt/SKILL.md`, `references/portable.md`, `references/sections.md`, new `references/composable.md`.
- `skills/harness-md/SKILL.md`, `references/writing.md`.
- `README.md`, `README.zh.md`, `site/src/content/docs/en/workflows.md`, `site/src/content/docs/zh/workflows.md`.
- No files under `.claude-plugin/`, `.agents/plugins/`, or `com.anthropic.claude-code/` change (`just gen` produces no diff).

## Risks / Trade-offs

- **Weak-model bundling bias** -> Models tend to inject "helpful" general harness best practices or adjacent rules from the same layer.
  Mitigated by an explicit negative checklist in `references/composable.md` and a mandatory atomicity check in the review step of `harness-distill` and `harness-adopt`.
- **Extra round in survey-first mode** -> Surveying before choosing topics adds one read step before finalizing scope.
  Mitigated by allowing users who already know their topic or want the whole harness to skip surveying completely.
- **Tight description budgets** -> `harness-distill` (371/400), `harness-adopt` (385/400), and `harness-md` (682/700) have limited room (total 7,816/8,000).
  Descriptions are user-invoked/format-triggered and already cover partial extraction; any description edits must stay strictly within individual and total budgets (`just skills-check`).
