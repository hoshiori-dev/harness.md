# Value: what a skill adds

Read when deciding whether a requested skill adds anything a bare agent lacks,
choosing the execution surface or specificity level, selecting a body shape,
or deciding whether to split a workflow.

## Two ways a skill earns its load

- **Context provision**: supplying what the agent does not already have:
  project-specific conventions, non-obvious procedures,
  exact formats and commands. Skip explanations of standard concepts.
- **Output restriction**: reducing variance so the same process runs every time,
  with the patterns below. The goal is the same process on every run,
  not identical output.

A skill may do one or both.
One that does neither on the least capable model the project runs restates what
the agent already does.

## Write to the floor

"The agent" is not one model.
A project skill runs on whatever tier the project's agents use,
so every model-relative judgement (what the agent lacks,
what counts as standard,
whether a sentence is a no-op) is made against the least capable tier the skill
must carry. A stronger model tolerates a restriction it does not need;
a weaker one breaks without it.

Teach the approach, not one worked instance:
instructions must survive task variation.
Balance floor-tier explicitness against strong-model rigidity by calibrating
specificity to fragility: write prescriptive ordered steps only for fragile or
order-sensitive operations; where judgment remains across valid variations,
state constraints and `why` rather than micro-choreographing steps.
Write for agents: directive, no pleasantries.

## Execution surface

Choose the lightest execution surface that fits the workload:

- **Inline instructions**: reasoning, context, judgment, and one- or two-line
  commands that vary with task context.
- **Bundled `scripts/`**: stateless single-skill helpers, deterministic
  parsers/validators/formatters, and fragile local mechanical commands or long
  flag assembly—kept at zero inactive session cost until the skill loads.
- **Project CLI or task-runner recipe**: local tools and JSON-emitting helpers
  shared across unrelated tasks, composable in the shell with zero inactive
  context cost.
- **Host-registered MCP servers**: configured in client settings by the layer
  that owns Environment and gated by Authority (never placed inside `scripts/`),
  and reserved for cases where no CLI suffices—persistent state or connections,
  host-managed authentication, or non-shell/tool-gated external access.

## Instruction patterns

Use each where it applies, none by obligation.

- **Gotchas**: non-obvious facts the agent would get wrong
  by reasonable assumption (naming inconsistencies, soft deletes,
  endpoints that lie).
  Add one only when a correction reveals a reusable failure;
  "validate inputs" adds no signal.
- **Checklists**: for multi-step workflows with dependencies or gates.
- **Validation loops**: do, validate, fix, repeat.
  A validator whose errors say what is wrong and how
  to fix it lets the agent self-correct without a round trip to the user.
- **Plan, validate, execute**: for batch or destructive operations:
  a structured plan, validated against a source of truth, then executed.
  The validation is never skipped.
- **Templates (assets)**:
  strictly for fixed or stable-pattern payloads the agent copies or lightly fills,
  with explicit caller placeholders and expected value formats.
  Content needing task-specific judgement, broad rewriting,
  or flexible organisation becomes instructions, never an asset.
  Usage prose about when and how to apply the asset belongs in `SKILL.md`
  or a reference; never wrap a copied payload in how-to-use prose.

## Granularity

Each split spends one of two loads:
another model-invoked skill adds a description to every turn (context load);
another user-invoked skill adds something the human must remember to call
(cognitive load).

- **Do not over-split:** never split one sequential workflow into hidden
  auto-chained helper skills relying on mid-turn description matching (first
  tighten `Done when:` gates, then dispatch a subagent with single-agent
  fallback if isolation is still needed), and never wrap a trivial 1–2 command
  check in an atomic helper skill.
- **Do not copy-paste shared capabilities across workflows:** when multiple
  independent workflows rely on the same capability, pick the lightest
  non-duplicating home by what is shared:
  - deterministic local checks or commands → a project CLI or task-runner recipe;
  - static facts, thresholds, or policy → a shared knowledge file;
  - a non-trivial, multi-step judgmental sub-procedure → a dedicated reusable
    skill invoked by callers via **explicit handoff or explicit load** (never
    probabilistic mid-turn description matching).

Split into a separate skill only at a distinct external user intent, or when
multiple independent workflows reuse a non-trivial multi-step judgment procedure
via explicit handoff.
