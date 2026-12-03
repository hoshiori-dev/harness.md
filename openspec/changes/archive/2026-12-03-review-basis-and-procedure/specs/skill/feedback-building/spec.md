# Spec Delta

## MODIFIED Requirements

### Requirement: Nothing built here blocks
The agent SHALL NOT add a hook, a CI job, or any mechanism that stops a commit or a merge; a check that must block SHALL be described in the hand back for the layer that owns Gates. It SHALL NOT build a reviewer or a review procedure; a review among the decisions handed to it SHALL be described in the hand back for the layer that owns Completion.

#### Scenario: Style sentence a tool could enforce
- **WHEN** the agreed decisions handed over for the layer include the style rule "coverage never drops below 80%"
- **THEN** the sentence is returned in the hand back for the layer that owns Gates and no coverage gate is built

#### Scenario: Review handed over
- **WHEN** the agreed decisions handed over for the layer include "a second agent reviews every change before the pull request"
- **THEN** the agent builds no reviewer and no reviewer instructions, and returns the sentence in the hand back for the layer that owns Completion

#### Scenario: Client without subagents
- **WHEN** the agreed decisions include a self-check step and a review pass, and the client cannot dispatch subagents
- **THEN** the agent delivers the self-check step, builds nothing for the review, and returns the review in the hand back for the layer that owns Completion

#### Scenario: Missing observation tool
- **WHEN** the agreed decisions rely on a browser-driving tool that is not registered with the client
- **THEN** the agent does not install it and lists it in the hand back for the layer that owns Environment

### Requirement: Audit reports disagreements with evidence
In audit mode the agent SHALL compare the project with the anchor document's text for the layer when the project adopted one, and otherwise with what the project's conditions call for, and SHALL give each finding a class, a severity of `high`, `medium`, or `low`, evidence as a path and line or a command and its output, the source of truth, and a proposed disposition.

#### Scenario: No section to compare with
- **WHEN** audit mode runs on a repository with a test suite that has adopted no anchor document
- **THEN** the project is compared with what its conditions call for and every finding is marked as having no recorded design to compare with

#### Scenario: Documented command is gone
- **WHEN** the knowledge file tells agents to run `just test-fast` and no such recipe exists
- **THEN** a finding of class stale cites the knowledge file line and the recipe list, names the recipe list as the source of truth, and proposes fixing the knowledge file

#### Scenario: Design thinner than its Context
- **WHEN** the project's adopted anchor `HARNESS.md` says in its Context that agents run unattended on a web application and its text for the layer gives no way to look at a page
- **THEN** a finding of class missing states that the agent cannot tell a working page from a broken one and proposes amending the document's design

#### Scenario: Reviewer that can write
- **WHEN** the project's reviewer subagent is configured with tools that edit files
- **THEN** the audit of this layer reports no finding about the reviewer and names it in the hand back for the layer that owns Completion

### Requirement: Decide returns the layer's decisions
In decide mode the agent SHALL return a recommended thickness with its reasons and each Feedback decision either as settled, with the observed fact or other evidence that settles it, or as open, with its options, the recommended one first, its reason, and the decisions it depends on. The recommendation SHALL follow the project's conditions and the kind of system. Handed over by an entry the agent SHALL ask the user nothing itself.

#### Scenario: Decisions covered
- **WHEN** decide mode hands back for a project where the layer is not recommended as omitted
- **THEN** the command surface, a scoped test command, time budgets, output shape, how the system is run, how it is driven and observed, test practice, evidence, self-check steps, a session-start check, and human verification each appear as settled or as open, and no decision about a reviewer appears

#### Scenario: Library
- **WHEN** the project is a library with a test suite
- **THEN** the hand back settles that there is nothing to start because the tests are the system, and names the fast, full, and scoped commands with their durations

#### Scenario: Web interface with costly mistakes
- **WHEN** the project is a web application and the conditions say a wrong change costs real work to undo
- **THEN** the hand back recommends a start command with a readiness check and a stop command, a browser-driving tool with screenshots, and what the browser tooling cannot see listed for a human

#### Scenario: Throwaway project
- **WHEN** the conditions say the project is discarded within weeks
- **THEN** the hand back recommends no self-check step and says so with the reason

#### Scenario: Slow suite
- **WHEN** the full check is reported to take forty minutes
- **THEN** the hand back recommends a middle tier that runs the tests of changed files or a fixed sample, and states each tier's duration

#### Scenario: Decision the evidence does not settle
- **WHEN** an entry hands over decide mode and nothing in the repository or the conditions makes one option for a decision clearly better
- **THEN** the decision is returned as open with its options, the recommended one first with its reason, and the agent asks the user nothing

### Requirement: Returned decisions and descriptions stand alone
What the agent returns in decide or describe mode SHALL name the fast, full, and scoped commands as typed with their durations, what each prints on success and failure, how the system is started, checked, and stopped, each observation tool and its use, where fixtures and seed data live, how golden files are updated, what evidence a finished task carries, any self-check step, and what is left to a human, in prose that uses no term defined only by the plugin.

#### Scenario: Reader without the plugin
- **WHEN** a reader who has never seen the plugin reads a returned description, or the settled decisions of a hand back
- **THEN** they can run the fast check, start and stop the system, and say what they must verify by hand, without consulting any other document

#### Scenario: Nothing to run
- **WHEN** the project is a documentation repository with no checks
- **THEN** the hand back still covers the layer, says that nothing can be run to verify a change, and gives the reason

#### Scenario: Command not run
- **WHEN** describe mode finds a `test-e2e` recipe that needs a service unavailable in the session
- **THEN** the description lists the recipe and marks it as not run in this session with the reason

### Requirement: Describe states what exists
In describe mode the agent SHALL describe the verification the project has today as prose fit for a `HARNESS.md`, SHALL mark inferred intent as inferred, and SHALL NOT replace an observed practice with a recommendation.

#### Scenario: Intent not recorded
- **WHEN** describe mode finds a self-check step before every pull request and no document says why the project has one
- **THEN** the description states that the step exists and marks its purpose as inferred
