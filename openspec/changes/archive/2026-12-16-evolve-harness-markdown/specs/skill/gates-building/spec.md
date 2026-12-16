# Spec Delta

## MODIFIED Requirements

### Requirement: Outcomes
Given a repository and a handover, the agent SHALL leave results an independent reader can judge without opening the skill.

#### Scenario: Build on a Python GitHub repository
- **WHEN** build mode receives agreed decisions naming ruff, pyright, pytest, betterleaks, `just`, a 10-second hook budget, and one CI job per check with no summary gate, with the files the plan lists for the layer
- **THEN** the repository gains a hook configuration running the formatter, the secret scan, lint, and typecheck; recipes for each check added to the fast and full aggregates; a checks workflow with one job per check and a secret-scan job, actions pinned by commit SHA; a knowledge file stating where each check runs and that checks are never weakened; one route in the agent entrypoint's routing table; and a hand back listing each file with its verification result and the platform settings left for a human; no delivered file names the plugin or a path inside it, and no file the plan does not list was written

#### Scenario: Design for a TypeScript monorepo with many contributors
- **WHEN** decide mode receives conditions of several contributors, a long maintenance horizon, and GitLab hosting, and an invariant forbidding imports from `app/` into `infra/`
- **THEN** the hand back recommends a thickness with its reasons and returns, each as settled with its evidence or as open with the recommended option first and its reason: the formatter, linter, type checker, test command, secret scanner, a structure check for the import rule with its alternative, a GitLab pipeline with a summary gate, the hook budget, and the project setting "pipelines must succeed" as a human action; the result fails if it asks the user anything or changes a file

#### Scenario: Audit of a hook that grew slow
- **WHEN** audit mode finds a commit hook that runs the full test suite for several minutes in a project whose recorded check rules state a 10-second budget
- **THEN** the findings include the measured or reported time, the recorded rule as the source of truth, a class and a severity, and the proposed disposition of moving the tests to CI and a scoped recipe, and no file is changed

### Requirement: Describe states what exists
In describe mode the agent SHALL return clear causal prose for Harness Markdown describing the gates the project has today without requiring fixed English H2 headings, SHALL mark inferred intent as inferred, and SHALL NOT replace an observed practice with a recommendation or describe a check that cannot fail as blocking.

#### Scenario: Unexplained practice
- **WHEN** describe mode finds a hook without tests and no document says why
- **THEN** the description states the fact and marks any stated reason as inferred

#### Scenario: Check that never blocks
- **WHEN** describe mode finds a CI lint job carrying `continue-on-error: true`
- **THEN** the description describes that job as not blocking

## ADDED Requirements

### Requirement: Audit reports gate disagreements with evidence
In audit mode the agent SHALL compare the project with its recorded premises and decisions when present, and otherwise with what the project's conditions call for; SHALL report each disagreement and each check that cannot fail; and SHALL give each finding a class, a severity of `high`, `medium`, or `low`, evidence as a path and line or a command and its output, the source of truth, and a proposed disposition.

#### Scenario: No section to compare with
- **WHEN** audit mode runs on a repository with a CI workflow and no recorded premises or decisions
- **THEN** the project is compared with what its conditions call for and every finding is marked as having no recorded design to compare with

#### Scenario: Advisory job outside the gate
- **WHEN** a GitLab job outside the gate's job list is allowed to fail and recorded premises or agreed decisions name it as the advisory harness self-check
- **THEN** no finding reports it as a check that cannot fail

#### Scenario: Advisory comment the recorded decisions overrule
- **WHEN** a GitLab job is allowed to fail under a comment naming it advisory and recorded check decisions require that check in the gate
- **THEN** a finding reports the job as a check that cannot fail, with the recorded decision as the source of truth

#### Scenario: Check outside recorded decisions
- **WHEN** CI runs a typecheck job that the project's recorded check decisions do not account for
- **THEN** a finding names the job, cites the workflow line, and proposes recording the decision or adjusting CI as its disposition

#### Scenario: Design thinner than its Context
- **WHEN** the project's conditions say agents run unattended and CI has no summary gate
- **THEN** a finding states the gap and proposes adding a summary gate or recording why it is omitted

#### Scenario: Missing secret scan
- **WHEN** the commit hook has no secret scan although the recorded premises and decisions, or without them the project's conditions, call for one
- **THEN** the finding's class is missing and its severity is `high`

#### Scenario: Finding fields
- **WHEN** audit mode returns any finding
- **THEN** it carries one class out of stale, duplicated, contradictory, invisible, missing, and excessive, one severity, its evidence, what was taken as the source of truth, and a proposed disposition

### Requirement: Build mode alone writes
The agent SHALL write no file in decide, describe, and audit modes, and in build mode SHALL write only the files the plan lists for the layer, from the agreed decisions, reporting each departure a fact forced as a deviation for the entry to put to the user. Run directly by a user, it SHALL show what it decided on the evidence, ask the open decisions, and write only after the user accepted what it showed.

#### Scenario: Audit leaves the tree untouched
- **WHEN** an entry hands over the Gates layer in audit mode
- **THEN** the agent returns findings and `git status` shows no change

#### Scenario: Decide leaves the tree untouched
- **WHEN** an entry hands over the Gates layer in decide mode
- **THEN** the agent returns a recommended thickness and the layer's decisions, and `git status` shows no change

#### Scenario: Direct request creates no HARNESS.md
- **WHEN** the user asks for a commit hook and CI checks in a repository, with no entry running
- **THEN** the agent shows what it decided on the evidence, with each recommendation and its reason, asks the open decisions through the client's question tool where there is one, writes nothing before the user accepted what was shown, and creates or updates no `HARNESS.md`

#### Scenario: Detail the agreed decisions leave open
- **WHEN** the agreed decisions name a commit hook but no time budget
- **THEN** the agent builds with a 10-second budget and reports that number as an assumption in the hand back

#### Scenario: Plan only
- **WHEN** a build handover asks for the plan only
- **THEN** the agent returns the files it would create, change, or delete, each by path with one line on its shape, and writes nothing

## REMOVED Requirements

### Requirement: Audit reports disagreements with evidence
**Reason**: Retiring anchor-document comparison changes the anchor scenario names, and a modified requirement cannot drop or rename scenarios.
**Migration**: Replaced by `Audit reports gate disagreements with evidence`.

### Requirement: Only build mode writes
**Reason**: Retiring anchor-document write-back removes the anchor direct-request scenario, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Build mode alone writes`.
