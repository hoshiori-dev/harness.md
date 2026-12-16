# Spec Delta

## MODIFIED Requirements

### Requirement: Audit reports disagreements with evidence
In audit mode the agent SHALL compare the project with its recorded premises and decisions when present, and otherwise with what the project's conditions call for, and SHALL give each finding a class, a severity of `high`, `medium`, or `low`, evidence as a path and line or a command and its output, the source of truth, and a proposed disposition.

#### Scenario: No section to compare with
- **WHEN** audit mode runs on a repository with a test suite and no recorded premises or decisions
- **THEN** the project is compared with what its conditions call for and every finding is marked as having no recorded design to compare with

#### Scenario: Documented command is gone
- **WHEN** the knowledge file tells agents to run `just test-fast` and no such recipe exists
- **THEN** a finding of class stale cites the knowledge file line and the recipe list, names the recipe list as the source of truth, and proposes fixing the knowledge file

#### Scenario: Design thinner than its Context
- **WHEN** the project's recorded premises say agents run unattended on a web application and its verification setup gives no way to look at a page
- **THEN** a finding of class missing states that the agent cannot tell a working page from a broken one and proposes updating the verification setup and premises record

#### Scenario: Reviewer that can write
- **WHEN** the project's reviewer subagent is configured with tools that edit files
- **THEN** the audit of this layer reports no finding about the reviewer and names it in the hand back for the layer that owns Completion

### Requirement: Outcomes
Given a repository and a handover, the agent SHALL leave results an independent reader can judge against the handover without opening the skill.

#### Scenario: Build for a Python API
- **WHEN** build mode receives agreed decisions naming `just check-fast` at 10 seconds, `just check`, a scoped pytest command, a start recipe on port 8000 with a health probe, a smoke request, and evidence in the pull request text, with a plan listing the task-runner file, a verification knowledge file, and the agent entrypoint
- **THEN** the repository gains those recipes, each non-interactive and quiet on success; a knowledge file stating the commands, their durations, how to start, inspect, and stop the service, and what a human verifies; the three commands and one route in the agent entrypoint's routing table; and a hand back recording the measured duration of the fast check, the output of a deliberately failing test, and a clean stop; no hook or CI file is added, no file outside the plan's list is written, and no delivered file names the plugin

#### Scenario: Design for a mobile application
- **WHEN** decide mode receives from an entry a mobile application whose environment has no simulator, with conditions of moderate cost and attended agents
- **THEN** the hand back recommends a thickness with its reasons, returns the fast, full, and scoped commands as decisions with the evidence for each, states that the running application cannot be driven by the agent here, lists what a human verifies with the manual steps, and reports the missing simulator as a question for the Environment layer; the result fails if it asks the user anything itself, leaves a decision of the layer neither settled nor open, or changes a file

#### Scenario: Audit of flaky tests
- **WHEN** audit mode finds tests that call an external API and fail on a second run
- **THEN** the findings name the tests, show both runs, give a class and a severity, name as the source of truth the recorded verification rules or premises when present and otherwise the deterministic tests its conditions call for, and propose fixing the tests; no file is changed

### Requirement: Describe states what exists
In describe mode the agent SHALL return clear causal prose for Harness Markdown describing the verification the project has today without requiring fixed English H2 headings, SHALL mark inferred intent as inferred, and SHALL NOT replace an observed practice with a recommendation.

#### Scenario: Intent not recorded
- **WHEN** describe mode finds a self-check step before every pull request and no document says why the project has one
- **THEN** the description states that the step exists and marks its purpose as inferred

## ADDED Requirements

### Requirement: Build mode alone writes
The agent SHALL work in the mode the handover names (decide, describe, build, audit), or the mode it infers from a direct request, and SHALL write no file in decide, describe, and audit modes. In build mode it SHALL write only the files the plan lists for the layer, as the agreed decisions require. Run with no entry, it SHALL show what it decided on the evidence, ask the open decisions, and write only after the user accepted what was shown.

#### Scenario: Describe leaves the tree untouched
- **WHEN** the skill is asked to describe the existing verification setup of a repository
- **THEN** the agent returns the description and `git status` shows no change

#### Scenario: Audit leaves the tree untouched
- **WHEN** an entry asks for an audit of the layer
- **THEN** the agent returns findings only and `git status` shows no change

#### Scenario: Direct request
- **WHEN** the user asks directly for fast and full check commands in a repository, with no entry running
- **THEN** the agent shows each decision it settled with its evidence, asks the open decisions through the client's question tool where there is one, writes nothing before the user accepted what was shown, and creates or updates no `HARNESS.md`

#### Scenario: Plan only
- **WHEN** a build handover asks for the plan only
- **THEN** the agent returns the files it would create, change, or delete, each by path with one line on its shape, and writes nothing

## REMOVED Requirements

### Requirement: Only build mode writes
**Reason**: Retiring anchor-document write-back removes the anchor direct-request scenario, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Build mode alone writes`.
