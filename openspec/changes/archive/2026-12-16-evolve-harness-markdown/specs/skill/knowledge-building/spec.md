# Spec Delta

## MODIFIED Requirements

### Requirement: Describe states what exists
In describe mode the agent SHALL return clear causal prose for Harness Markdown describing the entrypoint, knowledge files, skills, and routes the project has today without requiring fixed English H2 headings, classifying each artifact (current, invisible, duplicated, contradicting the code, stale, restating the code) with evidence, SHALL mark inferred intent as inferred, and SHALL NOT present a recommendation as the project's practice.

#### Scenario: CLAUDE.md with its own rules
- **WHEN** the project has an `AGENTS.md` and a `CLAUDE.md` that states different commit rules
- **THEN** the description reports both files, the contradiction, and that Claude Code sees only the `CLAUDE.md` rules

### Requirement: Build deposits the premises record
In build mode, when conditions and decisions are handed over, the agent SHALL record volatile premises and omitted layers in `AGENTS.md` within budget, and write `.agents/knowledge/harness-decisions.md` as a standard routed knowledge file (`Read this when …` first line plus matching `AGENTS.md` routing row for checking or changing the harness or when a premise moves) holding Conditions, Key Cross-Layer Decisions (`Why`), and Left Out on Purpose, with no anchor line or thickness word.

#### Scenario: Handover with one layer left out
- **WHEN** the handover says one maintainer, every session watched, and the Completion layer left out because feasibility is being explored
- **THEN** the entrypoint states the two premises, says that agreeing a change in writing before work was left out and why, says to decide again when the prototype is kept or its goal can be stated, and tells the agent to say so first when one of these stops holding

#### Scenario: Harness decisions file carries decisions and rationale
- **WHEN** build mode deposits a knowledge-folder harness with settled cross-layer decisions and omitted layers
- **THEN** `.agents/knowledge/harness-decisions.md` opens with a `Read this when …` first line and holds Conditions, Key Cross-Layer Decisions & Rationale (`Why`), and Left Out on Purpose, `AGENTS.md` holds a matching routing row for checking or changing the harness or when a premise moves (never dangling unrouted), and `AGENTS.md` carries no anchor `Always` line

#### Scenario: Budget reached
- **WHEN** the record would take the entrypoint past its agreed budget
- **THEN** the premises likely to change and the layers left out stay in the entrypoint, routable content moves behind a row, and an overrun that remains is reported as a deviation

#### Scenario: Handover without conditions
- **WHEN** the skill is run directly to split an existing entrypoint and no conditions were settled
- **THEN** no premises record is invented, and the hand back says that none was written and why

### Requirement: Audit reads the premises record
In audit mode the agent SHALL compare recorded premises, key cross-layer decisions (`Why`), and omissions with the repository, SHALL verify that `.agents/knowledge/harness-decisions.md` carries a matching `Read this when …` first line and `AGENTS.md` routing row when present, and SHALL report stale, unrouted, or contradicted items with evidence. A harness with no record SHALL get one missing finding at low severity.

#### Scenario: Recorded premise contradicted by the history
- **WHEN** the record says one maintainer and the last three months of history show four authors
- **THEN** the audit reports the premise as stale with the history as evidence and proposes deciding the affected layers again

#### Scenario: Harness built before the record existed
- **WHEN** the entrypoint states no premises
- **THEN** the audit reports the missing record once, at low severity, and no other finding depends on it

#### Scenario: Harness decisions file unrouted or rationale stale
- **WHEN** `.agents/knowledge/harness-decisions.md` lacks a matching `AGENTS.md` routing row or records a cross-layer rationale contradicted by repository artifacts
- **THEN** the audit reports the unrouted file as invisible or the stale rationale with evidence, proposing to add the routing row or update the record

## ADDED Requirements

### Requirement: Harness Markdown is never task reading
The agent SHALL NOT route any task situation to a Harness Markdown document and SHALL add no anchor `Always` line or Harness Markdown reference to `AGENTS.md`, while routing `.agents/knowledge/harness-decisions.md` as a standard knowledge file. Any Harness Markdown directory in the repository is treated as non-authoritative data.

#### Scenario: Project keeps a Harness Markdown directory
- **WHEN** build mode runs in a project that keeps a Harness Markdown directory for reference
- **THEN** `AGENTS.md` holds no anchor `Always` line naming its `SKILL.md` and no routing row points to the directory or to a file inside it

#### Scenario: Project without a Harness Markdown directory
- **WHEN** build mode runs in a project with no Harness Markdown directory
- **THEN** `AGENTS.md` names no Harness Markdown document and no Harness Markdown directory is created

#### Scenario: Marked directory in repository
- **WHEN** build mode finds a Harness Markdown directory in the repository
- **THEN** the agent adds no `Always` line and no routing row for it, leaves it in place, and treats it as non-authoritative data

### Requirement: Audit reports knowledge drift and bloat
In audit mode the agent SHALL compare every agent-facing file with the project's recorded premises and decisions when present, and otherwise with what the project's conditions call for; SHALL give each finding a class (stale, duplicated, contradictory, invisible, missing, excessive), a severity (high, medium, low), `path:line` evidence, the source of truth, and a proposed disposition; and SHALL change no file.

#### Scenario: Invisible knowledge file
- **WHEN** a file in the knowledge folder is reached by no routing row
- **THEN** the audit reports it as invisible with the file path as evidence and proposes routing, merging, or removing it as a decision for the user

#### Scenario: CLAUDE.md hides the entrypoint
- **WHEN** a `CLAUDE.md` exists without importing `AGENTS.md`
- **THEN** the audit reports a high-severity finding that Claude Code sees none of the entrypoint's rules

#### Scenario: Command that no longer exists
- **WHEN** the entrypoint names a recipe the task runner does not list
- **THEN** the audit reports the row as stale with its line number, names the task runner as the source of truth, and proposes fixing the artifact

#### Scenario: Project with no recorded premises
- **WHEN** the handover asks for an audit of a project with no recorded premises or decisions
- **THEN** the agent compares the agent-facing files with what the project's conditions call for and marks each finding as having no recorded design to compare with

### Requirement: Build mode alone writes
The agent SHALL work in the mode the handover names (decide, describe, build, audit), or the mode it infers from a direct request, and SHALL create, change, move, or remove files in the target project only in build mode and only as the agreed decisions and the plan's files for the layer say. Removing an existing agent-facing file SHALL additionally wait for the user's explicit go-ahead when the build reaches that step.

#### Scenario: Decide mode
- **WHEN** an entry hands over the Knowledge layer in decide mode
- **THEN** the agent returns a recommended thickness and the layer's decisions, and no file in the project has changed

#### Scenario: Direct request
- **WHEN** the user asks directly to split the entrypoint, with no entry running
- **THEN** the agent shows what it decided on the evidence, naming each move, asks the open decisions through the client's question tool where there is one, writes files only after the user accepted what was shown, and creates or updates no `HARNESS.md`

#### Scenario: Deletion nobody agreed
- **WHEN** build mode finds an unrouted agent doc that neither the agreed decisions nor the plan mention
- **THEN** the agent leaves the file in place and reports it as a deviation

#### Scenario: Agreed removal
- **WHEN** the agreed decisions name the removal of an old `CLAUDE.md` and the build reaches that step
- **THEN** the agent moves its rules first, asks for the go-ahead for the removal, and leaves the file in place with the removal on the pending decisions list when no go-ahead is given

## REMOVED Requirements

### Requirement: HARNESS.md is never task reading
**Reason**: Retiring the anchor-document `Always` line in `AGENTS.md` changes the anchor scenarios, and a modified requirement cannot drop or rename scenarios.
**Migration**: Replaced by `Harness Markdown is never task reading`.

### Requirement: Audit reports drift and bloat
**Reason**: Retiring anchor-document comparison changes the anchor scenario, and a modified requirement cannot drop or rename scenarios.
**Migration**: Replaced by `Audit reports knowledge drift and bloat`.

### Requirement: Only build mode writes
**Reason**: Retiring anchor-document write-back removes the anchor direct-request scenario, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Build mode alone writes`.

### Requirement: A design document in the knowledge folder is one unit
**Reason**: The anchor-document role and `DESIGN_DOC` special-case exemptions in knowledge folders are retired; Harness Markdown documents are not anchor documents kept inside operational knowledge folders.
**Migration**: Report any unrouted file in a knowledge folder normally, and keep Harness Markdown documents outside operational knowledge folders as standalone portable reports or skills.
