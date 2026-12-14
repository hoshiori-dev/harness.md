# knowledge-building Specification

## Purpose

Governs what an agent that loaded `knowledge-building` observably does with the Knowledge layer of a target project's harness: the `AGENTS.md` entrypoint, the knowledge files agents read on demand, the folders that hold knowledge and project skills, and the routes between them. The skill works in four modes (design, extract, build, audit) around the Knowledge section of the project's `HARNESS.md`. It ships to Claude Code, Codex, and Antigravity. Non-goals: writing a project skill's own steps (handed to the skill that writes project skills), the entrypoint's sync rules (the Entropy layer), hooks, checks, and CI (the Gates layer), permission lists (the Authority layer), README, CONTRIBUTING, SECURITY, and other human documentation, and routing tasks to `HARNESS.md`.

## Requirements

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
and SHALL merge co-loaded files, splitting only what most tasks skip when justified against pointer load.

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

### Requirement: HARNESS.md is never task reading
The agent SHALL NOT route any task situation to a `HARNESS.md`. Where the project adopted one as its anchor document, the entrypoint SHALL hold one line naming its `SKILL.md` as the design to open when the harness is checked or changed; where it has not, the agent SHALL add no mention of a design document to the entrypoint.

#### Scenario: Project keeps its HARNESS.md
- **WHEN** build mode runs in a project that keeps a `HARNESS.md` as its anchor document
- **THEN** the entrypoint holds at most one line naming its `SKILL.md` and no routing row points to the document's directory or to a file inside it

#### Scenario: Project without an anchor document
- **WHEN** build mode runs in a project that has no anchor document
- **THEN** the entrypoint the agent writes names no type-marked design document and the project still has no anchor document

#### Scenario: Marked document the handover does not name
- **WHEN** build mode finds a type-marked directory that the handover does not name as the anchor document
- **THEN** the agent adds no line and no routing row for it, leaves it in place, and treats the question of what it is as the catalog requirement "The anchor document" says

### Requirement: Audit reports drift and bloat
In audit mode the agent SHALL compare every agent-facing file with the anchor document's text for the layer when the project adopted one, and otherwise with what the project's conditions call for; SHALL give each finding a class (stale, duplicated, contradictory, invisible, missing, excessive), a severity (high, medium, low), `path:line` evidence, the source of truth, and a proposed disposition; and SHALL change no file.

#### Scenario: Invisible knowledge file
- **WHEN** a file in the knowledge folder, outside any type-marked design document, is reached by no routing row
- **THEN** the audit reports it as invisible with the file path as evidence and proposes routing, merging, or removing it as a decision for the user

#### Scenario: CLAUDE.md hides the entrypoint
- **WHEN** a `CLAUDE.md` exists without importing `AGENTS.md`
- **THEN** the audit reports a high-severity finding that Claude Code sees none of the entrypoint's rules

#### Scenario: Command that no longer exists
- **WHEN** the entrypoint names a recipe the task runner does not list
- **THEN** the audit reports the row as stale with its line number, names the task runner as the source of truth, and proposes fixing the artifact

#### Scenario: Project without an adopted anchor document
- **WHEN** the handover asks for an audit of a project that has adopted no anchor document
- **THEN** the agent compares the agent-facing files with what the project's conditions call for and marks each finding as having no recorded design to compare with

### Requirement: Deposited files stand alone
Files the agent writes into the target project SHALL name only the project's own commands, paths, and skills, SHALL NOT name the plugin, its skills, or its agents, and the hand back SHALL describe other layers by role.

#### Scenario: Sync rules requested
- **WHEN** the agreed decisions for the layer include rules for keeping documents in step with code
- **THEN** the agent leaves the sync position for the Entropy layer and describes that layer without naming a skill

### Requirement: Outcomes
Given a target project and a handover, the agent SHALL leave a result a reader can judge without seeing the skill.

#### Scenario: Greenfield build for a two-client team
- **WHEN** build mode runs with agreed decisions for a 100-line `AGENTS.md`, three knowledge files with their situations, a shared skills folder, no `CLAUDE.md`, the invariants assigned to the layer, and an Entropy layer that is not omitted, for a project used with Claude Code and Codex
- **THEN** the project gains an `AGENTS.md` at or under 120 lines with the invariants in its always-applicable block, three routing rows each matching a knowledge file's first line, validation rows naming recipes that exist, a sync heading holding only its marker, `.agents/skills/` with `.claude/skills` linked to it, and no `CLAUDE.md`; the result fails if any fact the task runner or tree already states is copied into a document, a knowledge file is unrouted, a row points to a design document, or a file the plan does not list was written

#### Scenario: Design for a bloated brownfield entrypoint
- **WHEN** decide mode runs for a repository with a 380-line `CLAUDE.md`, no `AGENTS.md`, a directory listing and full command list inside it, two rules about secrets and commit format, and a release procedure with ordered steps
- **THEN** the hand back recommends a thickness with its reasons and returns, each settled with its evidence or open with its options: the two rules moved into the always-applicable block of a new `AGENTS.md`, the directory listing and command list dropped as stated by the code, the release procedure as a project skill candidate with the conditions it passed, and the removal or reduction of `CLAUDE.md` with its reason, listing each move; the result fails if it asks the user anything itself, keeps both files as rule-bearing copies, leaves a decision neither settled nor open, or writes any file

### Requirement: Only build mode writes
The agent SHALL work in the mode the handover names (decide, describe, build, audit), or the mode it infers from a direct request, and SHALL create, change, move, or remove files in the target project only in build mode and only as the agreed decisions and the plan's files for the layer say. Removing an existing agent-facing file SHALL additionally wait for the user's explicit go-ahead when the build reaches that step.

#### Scenario: Decide mode
- **WHEN** an entry hands over the Knowledge layer in decide mode
- **THEN** the agent returns a recommended thickness and the layer's decisions, and no file in the project has changed

#### Scenario: Direct request
- **WHEN** the user asks directly to split the entrypoint, with no entry running
- **THEN** the agent shows what it decided on the evidence, naming each move, asks the open decisions through the client's question tool where there is one, and writes files only after the user accepted what was shown

#### Scenario: Direct request in a project with an anchor document
- **WHEN** the same direct request changes what the project's adopted anchor `HARNESS.md` says about the entrypoint and its knowledge files
- **THEN** the accepted change is also written to that document in the same piece of work

#### Scenario: Direct request in a project without an anchor document
- **WHEN** the same direct request runs in a project that has no `HARNESS.md`
- **THEN** the accepted change is realised in the project's files only and no `HARNESS.md` is created

#### Scenario: Deletion nobody agreed
- **WHEN** build mode finds an unrouted agent doc that neither the agreed decisions nor the plan mention
- **THEN** the agent leaves the file in place and reports it as a deviation

#### Scenario: Agreed removal
- **WHEN** the agreed decisions name the removal of an old `CLAUDE.md` and the build reaches that step
- **THEN** the agent moves its rules first, asks for the go-ahead for the removal, and leaves the file in place with the removal on the pending decisions list when no go-ahead is given

### Requirement: Decide returns the layer's decisions
In decide mode the agent SHALL return a recommended thickness with its reasons and each Knowledge decision (the entrypoint file, the `CLAUDE.md` decision, the harness shape and budget, the folders, and a carrier for every candidate piece of content) either as settled, with the evidence that settles it, or as open, with its options, the recommended one first, its reason, and the decisions it depends on. Handed over by an entry it SHALL ask the user nothing itself.

#### Scenario: Project without a CLAUDE.md
- **WHEN** the project's clients include Claude Code and no `CLAUDE.md` exists
- **THEN** the hand back settles that no `CLAUDE.md` is created, with the evidence that Claude Code reads `AGENTS.md` by itself when none exists

#### Scenario: Existing CLAUDE.md with shared rules
- **WHEN** an existing `CLAUDE.md` holds rules that apply to every agent and nothing specific to Claude Code
- **THEN** the hand back recommends moving each rule into `AGENTS.md` and names the removal of `CLAUDE.md`

#### Scenario: Short-lived single-maintainer project
- **WHEN** the conditions describe a prototype one person maintains for a few weeks
- **THEN** the hand back recommends a single-file harness with no knowledge folder, states the budget of about 200 lines, and gives the project's short life among the reasons for the thickness it recommends

#### Scenario: Fact the repository cannot show
- **WHEN** nothing in the repository or the handover shows which clients the contributors run
- **THEN** the folders decision that depends on it is returned as open with its options, the recommended one first, and the agent does not ask the user itself

### Requirement: Describe states what exists
In describe mode the agent SHALL describe the entrypoint, knowledge files, skills, and routes the project has today as prose fit for a `HARNESS.md`, classifying each artifact (current, invisible, duplicated, contradicting the code, stale, restating the code) with evidence, SHALL mark inferred intent as inferred, and SHALL NOT present a recommendation as the project's practice.

#### Scenario: CLAUDE.md with its own rules
- **WHEN** the project has an `AGENTS.md` and a `CLAUDE.md` that states different commit rules
- **THEN** the description reports both files, the contradiction, and that Claude Code sees only the `CLAUDE.md` rules

### Requirement: Build realises the agreed decisions and verifies them
In build mode the agent SHALL write the entrypoint within its agreed budget without dropping an always-applicable rule, SHALL give every knowledge file a first line naming the same situation as its routing row, SHALL add a routing row for every route other layers are owed, SHALL hand each project skill to the skill that writes project skills by role without writing its body, SHALL record each verification result, and SHALL report each forced departure as a deviation for the user to decide.

#### Scenario: Budget exceeded by routable content
- **WHEN** the written entrypoint reaches 135 lines and twenty of them describe a one-situation procedure the agreed decisions allow behind a row
- **THEN** the procedure moves behind its routing row and the entrypoint lands at or under 120 lines

#### Scenario: Budget exceeded by always rules
- **WHEN** the always-applicable rules alone exceed the budget
- **THEN** every rule is kept and the overrun is reported as a deviation

#### Scenario: Route owed by another layer
- **WHEN** the handover lists an environment knowledge file whose route is owed
- **THEN** the entrypoint gains a row with the situation worded as that layer gave it

#### Scenario: Entropy omitted
- **WHEN** the handover says the Entropy layer's thickness is omitted
- **THEN** the entrypoint has no sync section and no sync marker

#### Scenario: Read-back
- **WHEN** the skill was invoked directly and finishes a build
- **THEN** the hand back states that the files still await a read-back in a clean context and lists them, and the agent does not re-read them as a substitute

#### Scenario: Plan only
- **WHEN** a build handover asks for the plan only
- **THEN** the agent returns the files it would create, change, move, or delete, each by path with one line on its shape, and writes nothing

### Requirement: A design document in the knowledge folder is one unit
In every mode the agent SHALL treat a type-marked `HARNESS.md` inside the knowledge folder as one unit that the entrypoint's line naming its `SKILL.md` reaches. It SHALL NOT hold a file inside it to a rule for knowledge files (a routing row, a first line naming a situation, no frontmatter, a load condition), SHALL NOT report such a file as invisible, and SHALL leave what is inside to the format's validator.

#### Scenario: Audit of a folder holding the anchor document
- **WHEN** audit mode runs and the knowledge folder holds the anchor document's directory with its `SKILL.md`, a second Markdown file, and a script, while the entrypoint names only the `SKILL.md`
- **THEN** no finding reports a file of that directory as invisible, unrouted, or carrying frontmatter

#### Scenario: Build beside the anchor document
- **WHEN** build mode writes routing rows for a knowledge folder that holds the anchor document's directory
- **THEN** no row points to the directory or to a file inside it, and no file inside it gains a first line or loses its frontmatter

#### Scenario: Second marked document in the folder
- **WHEN** audit mode finds a second type-marked directory in the knowledge folder while the entrypoint names another as the anchor document
- **THEN** the audit lists the second directory as a reference, reports the directory once, as one unit, as invisible because the entrypoint does not name its `SKILL.md`, reports no file inside it separately, and does not ask whether it is the project's design

### Requirement: Build deposits the premises record
In build mode, when the handover carries the project's conditions and the
layers left out, the agent SHALL write the premises record under the
catalog requirement "A harness records its premises": the premises likely
to change and the layers left out in the entrypoint, within its budget,
and the full conditions in a knowledge file behind a routing row where
the agreed shape has knowledge files. It SHALL name no thickness word
and nothing of the plugin.

#### Scenario: Handover with one layer left out
- **WHEN** the handover says one maintainer, every session watched, and the Completion layer left out because feasibility is being explored
- **THEN** the entrypoint states the two premises, says that agreeing a change in writing before work was left out and why, says to decide again when the prototype is kept or its goal can be stated, and tells the agent to say so first when one of these stops holding

#### Scenario: Budget reached
- **WHEN** the record would take the entrypoint past its agreed budget
- **THEN** the premises likely to change and the layers left out stay in the entrypoint, routable content moves behind a row, and an overrun that remains is reported as a deviation

#### Scenario: Handover without conditions
- **WHEN** the skill is run directly to split an existing entrypoint and no conditions were settled
- **THEN** no premises record is invented, and the hand back says that none was written and why

### Requirement: Audit reads the premises record
In audit mode the agent SHALL compare each recorded premise and each
recorded omission with what the repository shows, and SHALL report one
that no longer holds as a finding with its evidence, proposing that the
design be decided again. A harness with no record SHALL get one finding
of class missing, at low severity.

#### Scenario: Recorded premise contradicted by the history
- **WHEN** the record says one maintainer and the last three months of history show four authors
- **THEN** the audit reports the premise as stale with the history as evidence and proposes deciding the affected layers again

#### Scenario: Harness built before the record existed
- **WHEN** the entrypoint states no premises
- **THEN** the audit reports the missing record once, at low severity, and no other finding depends on it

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
