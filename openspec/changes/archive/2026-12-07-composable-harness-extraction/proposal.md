# Proposal

Issue: [#61](https://github.com/hoshiori-dev/harness.md/issues/61).

## Why

When extracting a `HARNESS.md` from the current project (`harness-distill`) or from another project (`harness-adopt`),
both skills currently recommend extracting the whole harness into one document by default
and expect the user to name aspects upfront.
Users who want to extract or reference specific topics as composable `HARNESS.md` parts
have no discovery path to see what a repository offers before choosing,
and nothing stops extraction or authoring from bundling adjacent rules from the same layer,
general harness best practices, full project context, or unrelated settings into a partial document.
When multiple `HARNESS.md` references are combined later,
those unrequested rules and global sections collide across documents.

## What Changes

Domain: `skill`.
Clients: Claude Code, Codex, and Antigravity.
No entry is added or removed.

- Changed: `harness-distill` decides extraction scope from the user's need across three paths:
  whole harness, named composable topic(s), or surveying the project first to pick composable topic(s).
  For composable extraction, it recommends one atomic portable document per topic,
  enforces atomicity (only decisions serving the topic;
  no general harness best practices, unrelated settings, adjacent rules, or unrequested global sections;
  `Context` limited to premises the topic depends on;
  cross-layer dependencies stated as neutral assumptions;
  scope boundary stated in `description` and introduction).
- Changed: `harness-adopt` decides extraction scope from the user's need across the same three paths
  (surveying the source project through the read-only reader first when picking topics),
  recommends one atomic document per topic for composable extraction,
  and enforces the same atomicity rules while preserving source attribution and read-only safety.
- Changed: `harness-md` adds writing guidance for single-topic composable `HARNESS.md` components
  without introducing new validator findings.
- Unchanged: the `HARNESS.md` format, both validators, `harness-reader`, `harness-verifier`,
  `harness-create`, `harness-improve`, all seven layer builders, and all other shipped skills.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill/harness-distill`: need-based extraction scope including survey-first topic selection,
  atomic composable component output, and anti-bundling constraints.
- `skill/harness-adopt`: need-based extraction scope including survey-first topic selection,
  atomic composable component output, and anti-bundling constraints.
- `skill/harness-md`: composable single-topic component writing guidance.

## Impact

- `skills/harness-distill/`: `SKILL.md`, `references/portable.md`, `references/sections.md`,
  and a new reference on composable component rules.
- `skills/harness-adopt/`: `SKILL.md`, `references/portable.md`, `references/sections.md`,
  and a new reference on composable component rules.
- `skills/harness-md/`: `SKILL.md` and `references/writing.md`.
- `.agents/knowledge/shared-blocks.md`: new shared block for atomic composable components.
- `README.md`, `README.zh.md`, `site/src/content/docs/en/workflows.md`,
  and `site/src/content/docs/zh/workflows.md`: updated workflow summaries.
- No generated files (`just gen`), format specifications, or validators change.

## Acceptance

**Becomes true:**

- `harness-distill` settles scope from the user's need across whole harness,
  named composable topics, and survey-first topic selection,
  recommending one atomic portable document per topic for composable extraction
  (scenarios of "Scope is settled before reading").
- `harness-adopt` settles scope across the same three paths,
  surveying through the reader first when the user wants to pick topics
  (scenarios of "Scope and output").
- Composable components produced by `harness-distill` and `harness-adopt`
  contain only decisions serving their topic and omit general best practices,
  unrelated settings, adjacent rules, and unrequested global sections,
  with topic-scoped `Context`, neutral dependency assumptions,
  and explicit scope boundaries in `description` and introduction
  (scenarios of "Composable components are atomic" and "Outcomes").
- `harness-md` guides authoring and revising single-topic composable components
  without reporting guidance gaps as validator findings
  (scenarios of "Composable component writing guidance").
- `just check`, `just skills-check`, `just spec-check`, and `just clients-validate` pass.
- Behavioural tests for every changed skill's scenarios pass in clean-context subagents
  and are recorded in the pull request.

**Stays true:**

- No skill or agent is added or removed; seven layers with one builder each remain.
- The `HARNESS.md` format, both validators, and all finding codes stay unchanged;
  every existing conforming document stays conforming.
- `harness-adopt` and `harness-reader` remain strictly read-only on source projects,
  treat outside material as untrusted data, and write no assets.
- `harness-distill` never writes inside the project or adds an entrypoint line without go-ahead.
- Description budgets hold (workflows <= 400, `harness-md` <= 700, total <= 8,000);
  `just skills-check` passes.
- Nothing deposited or extracted names the plugin or its skills/agents.
