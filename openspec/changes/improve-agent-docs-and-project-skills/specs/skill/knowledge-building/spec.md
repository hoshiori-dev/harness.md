# Spec Delta

## MODIFIED Requirements

### Requirement: Triggering
The skill SHALL load,
from a description match within the 240-character builder budget (`Owns the Knowledge layer` preserved),
when a harness entry hands over the Knowledge layer,
or on direct requests to write, decide, describe, build, route, prune, repair, or audit a target project's agent entrypoint, knowledge files, or other agent-facing project documents,
and SHALL NOT load for writing a project skill's steps, for human documentation, or for checks, CI, and permissions.

#### Scenario: Oversized entrypoint
- **WHEN** the user says "our AGENTS.md is 400 lines and the agent ignores half of it; sort out what should stay in there"
- **THEN** the skill loads

#### Scenario: Workflow hands over the layer
- **WHEN** a harness entry hands over "build mode, Knowledge layer" with the project's conditions and the decisions agreed for the layer, the invariants assigned to it among them
- **THEN** the skill loads

#### Scenario: Where a rule belongs
- **WHEN** the user says "should our migration procedure live in the root agent instructions, a doc, or somewhere the agent loads only when needed?"
- **THEN** the skill does not load (the methodology manual answers a placement question; this skill loads when the files are to be changed)

#### Scenario: Orphaned agent docs
- **WHEN** the user says "we have a docs/agents folder nobody links to; do the agents even see those files?"
- **THEN** the skill loads

#### Scenario: Skill body request
- **WHEN** the user says "write the steps of our release skill so the agent stops skipping the changelog"
- **THEN** the skill does not load

#### Scenario: Human documentation
- **WHEN** the user says "rewrite the README so new contributors can get started faster"
- **THEN** the skill does not load

#### Scenario: Gate request
- **WHEN** the user says "add a pre-commit hook that blocks commits with failing lint"
- **THEN** the skill does not load

#### Scenario: Single knowledge file authored or pruned
- **WHEN** the user says "write a brief agent doc on our database migration quirks and trim out anything redundant from it"
- **THEN** the skill loads

### Requirement: Only non-inferable content is carried
The agent SHALL give every candidate one carrier (Always block, routing row and knowledge file, code, type or comment, project skill, script, or outside doc),
SHALL omit standard language or tool knowledge, code-stated facts, and machine-local or ephemeral facts
(caching only shared, repo-scoped environment facts when live lookup is prohibitively slow or noisy, naming their source),
and SHALL merge co-loaded files, splitting only what most tasks skip when pointer load and jump cost justify a file.

#### Scenario: Rule every task needs
- **WHEN** the candidates include "never commit secrets" and "read the schema notes before touching the ORM"
- **THEN** the first lands in the always-applicable block and the second as a routing row with a knowledge file

#### Scenario: Request to document the directory tree
- **WHEN** the user asks for a knowledge file listing every directory and task-runner recipe
- **THEN** the agent declines the listing, points at the file system and the task runner, and names the listing among what is deliberately left undocumented

#### Scenario: One-off procedure
- **WHEN** a candidate is a procedure that ran once after a single incident
- **THEN** it is carried as a knowledge line or code comment, not a project skill, and the decision states which condition of the skill bar it failed

#### Scenario: Invariants handed over
- **WHEN** the agreed decisions in the handover assign four invariants to the layer
- **THEN** each appears as one line of the always-applicable block with its meaning unchanged

#### Scenario: Environment fact cache when live lookup is slow
- **WHEN** a repository relies on a shared, repo-scoped environment query (such as remote platform settings or shared infrastructure) whose live lookup is prohibitively slow or noisy, and an agent document caches those facts
- **THEN** the agent allows the cached knowledge file only with its authoritative source named so conflicts resolve against the source

#### Scenario: Machine-local facts excluded from repository docs
- **WHEN** a candidate or existing agent document contains machine-local or ephemeral environment facts (such as local CPU, GPU, RAM, host OS, local paths, or local container limits), even if live lookup is slow or noisy
- **THEN** the agent omits or removes them from git-tracked repository docs rather than caching them, directing them to client local memory, a gitignored local file, or live probing instead

#### Scenario: Two small files always loaded together
- **WHEN** two small knowledge files are always needed in the same tasks
- **THEN** the agent merges them rather than paying permanent routing-row overhead and an extra tool-call hop

## ADDED Requirements

### Requirement: Traps and boundaries fit the model floor
The agent SHALL calibrate project-specific non-obvious traps and checkable boundaries to the project's weakest supported model tier,
without micro-choreographing execution steps that make stronger models rigid.

#### Scenario: Module with a non-obvious trap and judgment steps
- **WHEN** an author drafts guidance for a module with a non-obvious failure mode and a step-by-step sequence a strong model already chooses cleanly
- **THEN** the agent states the non-obvious trap and the checkable boundary clearly for the weakest supported tier and omits rigid micro-choreography

### Requirement: Reserved contract filenames keep their schema
The agent SHALL NOT repurpose reserved contract filenames such as `DESIGN.md` as casual notes,
and SHALL NOT invent a schema for one without its format specification.

#### Scenario: Reserved contract filename requested for casual notes
- **WHEN** a user asks to store informal architecture notes in a new `DESIGN.md` without providing a format specification
- **THEN** the agent refuses to repurpose the reserved filename or invent a schema, and proposes an ordinary knowledge filename instead

### Requirement: Host entry files consolidate on AGENTS.md
The agent SHALL move shared rules from tracked host entry files (`CLAUDE.md`, `.claude/CLAUDE.md`, `GEMINI.md`, etc.) to `AGENTS.md` without duplication,
proposing removal when only shared rules remain (or a minimal pointer without native loading),
requiring `@AGENTS.md` or a pointer beside client deltas only for shadowing files or clients without native loading,
and leaving gitignored `CLAUDE.local.md` undeleted and out of git while flagging missing `@AGENTS.md` shadowing.

#### Scenario: Non-Claude host entry file with shared rules
- **WHEN** a repository has `GEMINI.md` containing only rules that apply to every agent
- **THEN** the agent proposes moving shared rules to `AGENTS.md` and removing `GEMINI.md` (reserving a minimal pointer only for clients that do not load `AGENTS.md` natively)

#### Scenario: Host entry file with client-specific delta
- **WHEN** a tracked host entry file holds both shared rules and a rule specific to that client
- **THEN** the shared rules move to `AGENTS.md`, only the client-specific delta remains with no duplication, and an `@AGENTS.md` import or pointer is kept only where the host file shadows `AGENTS.md` (such as `CLAUDE.md`) or native loading is absent (not added to additive host files such as `GEMINI.md`)

#### Scenario: Personal CLAUDE.local.md stays out of git
- **WHEN** a developer checkout has a gitignored `CLAUDE.local.md` holding personal local overrides without `@AGENTS.md`
- **THEN** the agent flags that `CLAUDE.local.md` shadows `AGENTS.md` and proposes only prepending `@AGENTS.md` locally, without migrating personal local rules into git-tracked `AGENTS.md` or deleting `CLAUDE.local.md`

### Requirement: Direct single-document fast path
When invoked directly without an entry for a single knowledge file or targeted entrypoint edit,
the agent SHALL inspect repository facts and entrypoint budget,
show the concise proposed change (including a matching one-line `AGENTS.md` routing row for a new on-demand document),
report any budget overrun rather than silently splitting the entrypoint,
and write only after user acceptance.

#### Scenario: Single knowledge file created in a project with an entrypoint
- **WHEN** the user asks directly to create an on-demand knowledge file in a repository with an `AGENTS.md` under budget
- **THEN** the agent inspects repository facts, shows the proposed file and its matching one-line `AGENTS.md` routing row, writes both only after acceptance, and leaves the rest of `AGENTS.md` untouched

#### Scenario: Routing pointer pushes entrypoint over budget
- **WHEN** adding the one-line routing row for a new knowledge file pushes `AGENTS.md` past its line budget
- **THEN** the agent reports the budget overrun for the user to decide instead of silently splitting `AGENTS.md`

#### Scenario: Targeted entrypoint edit rejected
- **WHEN** the user declines the proposed targeted entrypoint edit
- **THEN** no file in the repository is created or modified

### Requirement: Deterministic verification on fast path
After writing a direct single-document or targeted entrypoint change,
the agent SHALL verify entrypoint line count, routing-row to first-line match, absence of configure placeholders, and existence of named paths and recipes,
and SHALL run the project's harness self-check when present.

#### Scenario: Verification of a direct knowledge file edit
- **WHEN** a direct knowledge file creation and routing-row update finish in a repository that has a harness self-check recipe
- **THEN** the agent checks `AGENTS.md` line count, verifies the routing row matches the file's first line, searches for remaining placeholders, confirms named paths and recipes exist, and runs the project's harness self-check

#### Scenario: Missing recipe in a direct entrypoint edit
- **WHEN** a targeted entrypoint edit names a task-runner recipe that does not exist
- **THEN** verification reports the missing recipe as a failure instead of reporting the edit as verified

### Requirement: Guardrails pair prohibitions with positive actions
When authoring or editing agent-facing text in build mode,
the agent SHALL state routine targets positively,
SHALL pair any anti-prior or hazard prohibition with the exact positive replacement action rather than leaving a dead-end prohibition,
and SHALL keep a concise reason where agent judgment remains.

#### Scenario: Dead-end prohibition in a draft rule
- **WHEN** a candidate rule forbids a bad pattern without naming what to do instead, such as "do not hardcode config paths"
- **THEN** the agent pairs the hazard boundary with the concrete positive alternative, naming the repository's configuration helper or lookup source, and keeps why where judgment applies

#### Scenario: Ordinary workflow habit rule
- **WHEN** a candidate rule governs an ordinary workflow habit rather than a hazard boundary
- **THEN** the agent states the required positive action directly rather than phrasing it as a negative prohibition

### Requirement: Build runs three pruning passes
Before finishing build mode on any authored or edited document,
the agent SHALL run three pruning passes:
deduplicate facts already shown by code or `--help`,
remove stale or off-scope sediment,
and delete default-known filler sentences whole while keeping low-frequency safety and edge-case guardrails.

#### Scenario: Default-known filler beside a rare safety guardrail
- **WHEN** a drafted knowledge file contains generic advice an agent already follows, such as "write clean modular code", alongside a rare edge-case safeguard against silent data loss in batch deletes
- **THEN** the pruning passes delete the generic filler sentence whole and keep the low-frequency safety guardrail

#### Scenario: Duplicated CLI flags in a knowledge file
- **WHEN** an edited knowledge file repeats flag descriptions already printed by a tool's `--help` output alongside stale notes from a retired workflow
- **THEN** the pruning passes remove the `--help` duplication and drop the stale notes while leaving current non-inferable facts intact
