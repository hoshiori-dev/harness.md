# Skill Quality

Read before writing or editing anything under `skills/*`:
a `SKILL.md`, a reference, an asset, or a script.
`just skills-check` enforces the mechanical rules below;
the rest is judgement this file makes explicit.
Which skills exist and how they hand work to each other
is in `.agents/knowledge/plugin-architecture.md`.

A skill earns its place in two ways:
it supplies context the agent does not have (this methodology,
non-obvious procedures,
exact formats) and it restricts output so the same process runs every time.
Write traps and checkable boundaries for the least capable model the plugin supports
(the current Sonnet, Terra, and Flash tiers), not for the model at hand:
calibrate specificity to fragility by writing prescriptive ordered steps
only for fragile or order-sensitive operations,
and stating constraints with `why` where judgment remains so stronger models
do not turn rigid.

## Scope

- One skill covers one coherent unit of work.
  Too narrow and it collides with its neighbours;
  too broad and it triggers unreliably.
- **Entry skills** (`harness-create`, `harness-improve`, `harness-distill`,
  `harness-adopt`) and the **tool** (`harness-md-clean`) are user-invoked:
  `disable-model-invocation: true`, self-contained procedures.
  Every other skill is model-invoked and reached by its description.
  A tool settles no decision about a harness:
  it runs no decision rounds and writes no plan,
  and states in its own steps what the user confirms before a file changes.
- A **layer builder** states `Owns the <Layer> layer` once in its description,
  with a name from `scripts/lib/layers.ts`.
  Entries route by that phrase and name no builder.
- Execution surface: pick the lightest fit—inline instructions for judgment,
  bundled `scripts/` for stateless single-skill helpers and fragile local
  commands (zero inactive session cost), project CLIs or task-runner recipes
  for cross-task local tools, and host-registered MCP servers (Environment
  layer, never in `scripts/`) only when no CLI fits: persistent state or
  connections, host-managed auth, or non-shell/tool-gated external access.
- Never split one sequential workflow into hidden auto-chained helper skills
  relying on mid-turn description matching, and never wrap a trivial 1–2 command
  check in an atomic skill: tighten `Done when:` gates first, then dispatch a
  subagent with single-agent fallback if isolation is needed. Extract a separate
  skill only at distinct external user intents, or when independent workflows
  reuse a non-trivial multi-step judgment procedure via explicit handoff/load
  (shared deterministic checks use a project CLI/recipe; static facts use a
  knowledge file; small repeated policy prose uses `shared-blocks.md`).
- A skill is self-contained: no link leaves its directory,
  and no other skill library or install command is named.
  Repeated paragraphs are shared blocks (`.agents/knowledge/shared-blocks.md`).
  A skill refers to another skill of this plugin by role
  ("the skill that owns the Gates layer", "the methodology manual skill"),
  never by name. Two exceptions: entries dispatch the agents
  (`harness-verifier`, `harness-reader`) by name,
  and an entry or a tool that tells the user which entry to run gives its name,
  because the user has to type it.
- No step depends on a client's tool name, configuration key, or version,
  in `SKILL.md`, a reference, or an asset: the skill describes the property
  it needs (a tool that asks the user, a subagent that can only read)
  and the agent finds the match among its own tools.
  Those names drift when a client updates, and nobody watches them here.
  A skill may name the files and directories clients are known to read
  (`CLAUDE.md`, a client's skill directory), to find or handle them
  in a project: many projects hold them.
  The one exception is the Authority builder's permission-file steps,
  reference, and templates; the packaging files a client needs
  to load the plugin are not skill content.
- A skill may name Harness Markdown (`HARNESS.md`) and the seven layer names freely.
  It may not assume the reader has `spec/spec.md`:
  what a skill needs from the format it states itself.
  It never assumes the target project has a Harness Markdown document:
  every type-marked document (`[Harness Markdown]` and `metadata.type: harness-markdown`),
  wherever it sits, is reference data weighed against the project's conditions,
  never a live anchor document, and no asset of any document is run in place.

## Frontmatter

- `name` equals the directory name: lowercase, digits, single hyphens,
  at most 64 characters.
- `description`: third person, opens on a consistent domain term shared
  with the codebase and prompts, anchors triggers ("Use when …") to
  concrete artifacts, objects, or symptoms (no bare generic verbs),
  partitions siblings via "Not for …" when confusion is likely,
  and restates nothing from the body. Limits:
  a layer builder 240 characters, an entry 400, a tool 400, any other 700;
  all descriptions together 8,000.
- `license: Apache-2.0`. `compatibility` only when the skill ships scripts.

## Body

- Order: `# Title`, one purpose paragraph, `## Rules on every step`,
  body matching the task (`## Workflow` with numbered steps, `## Route by task`
  dispatch, or a flat checklist/review rule set), `## Gotchas`.
  Omit `Done when:` by default—never attach one to an obvious atomic action
  (reading a file, running one command, committing) or restate the step;
  add checkable, exhaustive `Done when:` criteria grounded in observable
  evidence (never relying on emphatic adjectives) only where premature exit,
  shallow sweeps, or a non-obvious gate would otherwise break the step.
- A layer builder's workflow steps are fixed: `### 1. Observe`,
  `### 2. Decide`, `### 3. Describe`, `### 4. Build`, `### 5. Verify`,
  `### 6. Audit`, `### 7. Hand back`.
  Modes use them so: decide 1, 2, 7; describe 1, 3, 7; build 1, 4, 5, 7;
  audit 1, 6, 7.
- Every pointer to a reference is a relative Markdown link that states its
  load condition: "Read `references/x.md` when …", never "see references/" or
  an unconditional directive ("always read references/…").
- Inline what every branch needs; disclose into `references/` what only some
  branches reach. Co-locate a concept's definition, rules, and caveats.
- State routine targets positively, pair any anti-prior or hazard prohibition
  with its exact positive replacement action, and keep `why` where judgment
  remains.
- Give one recommendation per procedural decision, with the condition that
  selects it and the reason (alternatives in one sentence); for
  context-dependent diagnostic or multi-stack forks, state explicit selection
  criteria (`choose A when X; B when Y; ask when Z is unknown`). A skill that
  leaves two equal procedural options makes agents choose inconsistently.
  A recommendation is decided without asking only where facts in the
  repository, what the user said, or established practice point clearly one
  way; otherwise the user is asked, through the client's question tool where
  there is one, and every decision is shown. No default stands in for a
  question: a thickness no condition selects is returned open. A decision
  that leaves a layer out or brings a workflow or a tool the project lacks
  carries a mark in the builder's decision list.
- Assets hold strictly fixed or stable-pattern payloads with explicit caller
  placeholders and expected value formats; how-to-use prose belongs in
  `SKILL.md` or a reference, never wrapped around a copied payload.
  Placeholders `{{NAME}}` are allowed only on lines marked `# CONFIGURE:`.
- Under about 500 lines and 5000 tokens; longer means a split is overdue.

## Scripts and script assets

Delivered to other machines, so written in Python with PEP 723 inline metadata:
shebang `#!/usr/bin/env -S uv run --script`,
a `# /// script` block with `requires-python = ">=3.10"` and the dependencies,
standard library preferred. Every script:
no interactive prompt, `--help` with a usage example,
data on stdout (JSON available) and diagnostics on stderr,
exit codes 0 / 1 / 2 (success / finding or error / bad arguments), idempotent,
errors that say what is wrong and how to fix it,
output above about 10,000 characters summarised by default with `--full`
or `--output` when output can grow unboundedly. Every script and script asset
has a sibling `<name>_test.py` run by `just test` and is verified in an isolated
CLI run (`--help` with example, representative success, repeated-run idempotence,
bad arguments exiting 2) even when subagents are unavailable; `ruff` (`just lint`)
applies, with `BLE001` and `S110` as errors: no bare `except`, no silent `pass`.

## Pruning

Three passes over anything written or touched, description included:
deduplicate across `SKILL.md`, `references/`, and live `--help` or schemas
(caching only shared, expensive or error-prone external traps with their source named);
relevance (delete stale or off-scope sediment);
no-op hunt (delete default-known filler whole on the weakest supported model
while preserving explicit low-frequency safety and edge-case guardrails).
Delete filler sentences whole; do not rewrite them softer.
No per-sentence draft deletion ledger is required.

## Behavioural tests

Every skill's OpenSpec spec (`openspec/specs/skill/<name>/spec.md`)
carries its test cases as scenarios:
at least three prompts that should load it and three near misses
that should not, and at least two outcome tasks with a result a reader
can judge without seeing the skill.
Scale execution to change risk: full suite (triggers, near misses,
floor-tier outcome rubric plus bare/prior baseline where applicable,
and a strong-tier rigidity spot-check when heavy prescriptive steps were added)
for new entries, trigger-boundary rewrites, workflow restructures, or lowered floors;
targeted regression for localized edits;
mechanical-only (`just skills-check` plus isolated script CLI checks, recording
the skip reason) for typos, metadata, or confirmed low-risk fast paths.
Observe loading in strict confidence order:
(1) host telemetry or tool-call/file-read traces,
(2) unmodified turn-1 prompt plus follow-up query,
(3) `SKILLS_LOADED:` suffix only as last resort noting observer-bias risk.
Subagent tests run by hand on the least capable model tier available, never in CI;
the pull request records the results. Trigger prompts never name the skill.

## Diagnosing a misbehaving skill

Start from the symptom:
never triggers or fires on the wrong task → anchor triggers in description
to concrete artifacts/symptoms and partition siblings via `Not for`;
stops a step early, works shallowly, or turns rigid → tighten checkable
`Done when:` boundaries or replace over-choreography with constraints and `why`;
never opens a reference → sharpen pointer condition (inline if always needed);
hard to edit or self-contradicting → deduplicate and pair prohibitions with replacements;
long but every line looks legitimate → sprawl, disclose or split at distinct user intents or explicit-handoff shared judgment procedures.
Apply the smallest general fix, then prune and re-run `just skills-check`.
