# Spec Delta

## MODIFIED Requirements

### Requirement: Outcomes
A decide handover SHALL end in a recommended thickness and Authority
decisions an entry can settle with the user without the skill,
and a build handover SHALL end in files and remote state that match the
agreed decisions, with every outward step taken only on the user's go-ahead
for that step.

#### Scenario: Design for a hosted solo project
- **WHEN** the skill is handed a decide task for a GitHub repository with a `justfile`, Conventional Commits in history, one maintainer who reviews between tasks, and Claude Code and Codex as clients
- **THEN** it returns, without writing a file and without asking the user anything, a recommended thickness with its reasons and decisions that cover the two action classes with the project's own commands as examples, the standing pre-authorisations, the refusal rule, the allow entries derived from the observed recipes one per recipe, the fixed deny list entry by entry, no ask entries, the checkpoint recipes by name, the commit convention, no AI attribution, GitHub Flow, squash-only merging, that the agent stops at a draft pull request and a human marks ready and merges, what protects the default branch, tag-triggered releases, the platform entities kept and those deliberately absent, and who owns remote settings, each with its reason and each either settled with the evidence that settles it or open with its options, the recommended one first

#### Scenario: Build from an approved section
- **WHEN** the skill is handed a build task with the agreed Authority decisions and the plan's files for that project
- **THEN** the project holds a policy file, a strict-JSON `.claude/settings.json` and Codex files with exactly the agreed entries, the four checkpoint recipes in the task runner, the entrypoint core with a route to the policy, the platform files, and a settings register; the recipes were exercised only in a temporary clone that no longer exists; no delivered file contains an unresolved placeholder or names the plugin; no file outside the plan's list was written; and each remote change was shown as a delta and applied only after the user approved that delta, or is listed as declined or pending with its exact command

#### Scenario: First grant in a project that left the rest to the agent
- **WHEN** a build task carries agreed allow entries for a project that has no permission file, and the user left the remaining decisions to the agent
- **THEN** the agent lists every command that would stop being asked about and writes the entries only after the user's go-ahead on that list

#### Scenario: Audit of a drifted project
- **WHEN** the skill is handed an audit task and the project's `.claude/settings.json` holds `Bash(just *)` in its allow list and an `ask` array while the project's recorded policy and premises state one entry per recipe and no ask entries
- **THEN** it changes nothing and reports each disagreement as a finding with a class (stale, duplicated, contradictory, invisible, missing, or excessive), a severity of high, medium, or low, the file and line as evidence, the recorded policy as the source of truth, and a proposed disposition: fix the artifact or update the recorded policy

### Requirement: Describe states what exists
In describe mode the agent SHALL return clear causal prose for Harness Markdown describing what the project does today for the Authority layer without requiring fixed English H2 headings, SHALL mark inferred intent as inferred, and SHALL NOT replace an observed practice with a recommendation.

#### Scenario: Practices that contradict the recommendations
- **WHEN** the skill is handed a describe task for a project whose permission file allows `git push` and whose history shows merge commits
- **THEN** the returned prose describes the allowed push and the merge commits as the project's practice, marks any intent it inferred as inferred, lists both as practices that contradict what the skill would recommend, and no file in the project has changed

## ADDED Requirements

### Requirement: Build mode alone writes
The agent SHALL work in the mode the handover names (decide, describe,
build, audit), or the mode it infers from a direct request, and SHALL
create or change files in the target project only in build mode.
In the other modes the project SHALL be unchanged when the agent hands back.

#### Scenario: Decide mode
- **WHEN** an entry hands over the Authority layer in decide mode
- **THEN** the agent returns a recommended thickness and the layer's decisions, and no file in the project has changed

#### Scenario: Audit mode
- **WHEN** an entry asks for an audit of the layer
- **THEN** the agent returns findings only and no file in the project has changed

#### Scenario: Direct request
- **WHEN** a user asks the agent directly, with no entry running, to write allow and deny lists for the repository
- **THEN** the agent shows what it decided on the evidence, asks the open decisions through the client's question tool where there is one, writes the permission files only after the user accepted what was shown, and creates or updates no `HARNESS.md`

### Requirement: Audit compares with recorded premises or the conditions
In audit mode the agent SHALL compare the project and its remote with its recorded policy and premises when present, and otherwise with what the project's conditions call for; SHALL give each finding a class, a severity, evidence, the source of truth, and a proposed disposition; and SHALL change nothing.

#### Scenario: No recorded premises
- **WHEN** the skill is handed an audit task for a project with no recorded policy or premises
- **THEN** it compares the project with what its conditions call for, marks each finding as having no recorded design to compare with, grades each as high, medium, or low, and changes nothing

## REMOVED Requirements

### Requirement: Only build mode writes
**Reason**: Retiring anchor-document write-back removes the anchor direct-request scenario, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Build mode alone writes`.

### Requirement: Audit compares with the anchor document or the conditions
**Reason**: Retiring anchor-document comparison changes the requirement and scenario away from anchor documents, and a modified requirement cannot drop or rename scenarios.
**Migration**: Replaced by `Audit compares with recorded premises or the conditions`.
