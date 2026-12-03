# Spec Delta

## MODIFIED Requirements

### Requirement: Triggering
The skill SHALL load, from a description match, when a harness entry hands over the Completion layer or when a project's way of agreeing goals, judging work done, or reviewing a finished change is being decided, described, built, or audited, and SHALL NOT load for writing one spec, for the question whether to adopt spec-driven development, for a spec tool's own commands, for product checks, or for reviewing one change.

#### Scenario: Workflow hands over the layer for design
- **WHEN** a harness entry says "Completion layer, decide mode: the project is a library maintained for years by three committers on GitHub; return the thickness you recommend and the layer's decisions"
- **THEN** the skill loads

#### Scenario: Definition of done requested
- **WHEN** the user says "agents keep stopping at 'tests pass' or never stop; settle how this repo agrees a goal before work and what counts as done, and put it where agents will read it"
- **THEN** the skill loads

#### Scenario: Audit against the design
- **WHEN** the user says "check whether how we approve specs still matches what the Completion section of our HARNESS.md says"
- **THEN** the skill loads

#### Scenario: Extraction of an existing setup
- **WHEN** a harness entry says "describe mode: describe how this repository aligns on a goal and decides a task is finished, as prose fit for a HARNESS.md"
- **THEN** the skill loads

#### Scenario: Review rules requested
- **WHEN** the user says "our agents review each other's pull requests and every round comes back with more findings nobody could ever hit; settle what a review here is judged on and when it is over"
- **THEN** the skill loads

#### Scenario: Writing one specification
- **WHEN** the user says "write the spec for the export endpoint before we implement it"
- **THEN** the skill does not load

#### Scenario: Adoption question
- **WHEN** the user says "is spec-driven development worth it for a two-week prototype?"
- **THEN** the skill does not load

#### Scenario: Tool command request
- **WHEN** the user says "archive the finished OpenSpec change and add the spec status labels to the repository"
- **THEN** the skill does not load

#### Scenario: Product check request
- **WHEN** the user says "add a type check to CI so broken TypeScript stops landing"
- **THEN** the skill does not load

#### Scenario: Review of one change
- **WHEN** the user says "review my pull request and tell me what is wrong with it"
- **THEN** the skill does not load

### Requirement: Behavior: An omitted layer is not built
When the layer's agreed thickness is omitted, or the project's adopted anchor document covers the subject nowhere, the agent in build or audit mode SHALL report the layer as omitted and SHALL write nothing. In audit mode it SHALL add one finding when the project nevertheless runs a specification tool, keeps a specification contract, or tells agents to review changes.

#### Scenario: Build with the layer omitted
- **WHEN** build mode runs with a handover that gives the layer's thickness as omitted
- **THEN** the agent reports the layer as omitted by agreement, creates no contract, adds no entrypoint line, and hands back

#### Scenario: Audit with the layer omitted but a tool in use
- **WHEN** audit mode runs on a project whose adopted anchor document says nothing about agreeing goals or judging work done, and the repository holds `openspec/` with active changes
- **THEN** the agent reports the layer as omitted and one finding that the document does not describe the tool in use, with amending the document as the proposed disposition

#### Scenario: Audit with the layer omitted but agents reviewing
- **WHEN** audit mode runs with a handover that gives the layer's thickness as omitted, and the project's entrypoint tells agents to have every change reviewed by another agent
- **THEN** the agent reports the layer as omitted and one finding of class contradictory that the project does what the agreement leaves out, with settling the thickness again as the proposed disposition

## ADDED Requirements

### Requirement: Behavior: Review follows how unattended agents are
In decide mode the agent SHALL return the review decision with the layer's other decisions, in one of four forms selected by the project's conditions: none, a review basis, a basis with one clean-context reviewer for one round, or a basis with the full procedure. It SHALL give the reason for the form, and SHALL return the decision open, with the four forms as options, when no condition selects one.

#### Scenario: No agent review
- **WHEN** the conditions say every change is reviewed by a person and no agent is asked to review code
- **THEN** the hand back returns no review basis and no reviewer, and says that a basis guides an agent reviewer and the project has none

#### Scenario: Review started by a person
- **WHEN** the conditions say a person attends every task and sometimes asks an agent to review a change
- **THEN** the hand back returns a review basis alone, with no reviewer and no rounds

#### Scenario: Agent takes its task to review
- **WHEN** the conditions say an agent works a task through alone and a person reviews the result before it is merged
- **THEN** the hand back returns the basis and one read-only reviewer in a clean context for one round before the result is handed to the person

#### Scenario: Unattended agents
- **WHEN** the conditions say agents open and finish pull requests with no person watching each one
- **THEN** the hand back returns the basis and the full procedure: review after green checks, separate implementation and security reviewers, rounds, a limit on rounds, and a record kept with the change

#### Scenario: Conditions select no form
- **WHEN** an entry hands over decide mode and the conditions do not say whether any agent reviews code
- **THEN** the review decision is returned open with the four forms as options, the recommended one first with its reason, and the agent asks the user nothing

#### Scenario: Layer otherwise omitted
- **WHEN** the conditions select omitted for the layer, the goal of a change cannot be stated before work starts and no specification tool is in use, and they also say agents review each other's changes unattended
- **THEN** the hand back does not recommend the layer omitted: it returns the review decision with its form and states that nothing else of the layer is built

### Requirement: Behavior: A review basis is taken from the project
A review basis the agent returns or builds SHALL have one row per component the project has, each stating the typical use, who can supply input, the question a security review asks, the question an implementation review asks, and what is outside the model, all from observed facts and the conditions. It SHALL NOT assume the project is public, and SHALL return as open any row the evidence does not settle.

#### Scenario: Rows from the project
- **WHEN** the project is a web service with an API, a database migration directory, and CI workflows, hosted publicly and taking pull requests from forks
- **THEN** the basis has a row for each of the three, and the CI row names a fork's pull request as a channel an outside actor controls

#### Scenario: Private project
- **WHEN** the conditions say the repository is private and only three employees can push or open a pull request
- **THEN** no row names an outside actor as a supplier of input, and neither rule about public comments is returned

#### Scenario: Who supplies input is unknown
- **WHEN** nothing in the repository or the conditions shows who can send input to a component
- **THEN** that row's supplier is returned as an open decision and no supplier is filled in

#### Scenario: Finding without a path
- **WHEN** the basis is built and a reviewer later reports a problem that names no one who could cause it and no passage that would be mishandled
- **THEN** the deposited rules class the finding as outside the model, to be listed in one line and not fixed

### Requirement: Behavior: Build deposits the review the decisions describe
In build mode the agent SHALL deposit, for the agreed form, a review knowledge file holding the basis, what a finding must state, and the rule that a fix costing more than the harm is not made; for the two larger forms a reviewer's brief and the procedure. A reviewer SHALL be read-only, and nothing deposited SHALL block a commit or a merge. The procedure SHALL take its checks from the agreed decisions and name none of its own.

#### Scenario: Basis alone
- **WHEN** build mode runs with the form "a review basis"
- **THEN** the project gains the review knowledge file and a route to it, and no reviewer, no brief, and no procedure

#### Scenario: Full procedure
- **WHEN** build mode runs with the full procedure agreed for a project whose full check is `just check` and which has CI
- **THEN** the knowledge file states that review starts when `just check` and the CI checks are green, names the implementation, security, and pipeline reviewers and when the third is added, says when another round is needed and when the review ends, and gives the limit on rounds as five

#### Scenario: Limit on rounds agreed otherwise
- **WHEN** the agreed decisions give the limit on rounds as three
- **THEN** the deposited procedure says three

#### Scenario: Client without subagents
- **WHEN** the full procedure is agreed and the client cannot start a subagent
- **THEN** the procedure tells the agent to run each reviewer in a fresh session, and where that is not possible either to leave the change as it is and ask a person whether its own review may stand in

#### Scenario: Reviewer tools
- **WHEN** the client can restrict the tools of a subagent
- **THEN** the reviewer is defined with tools that read and search only

#### Scenario: Public project with a private reporting channel
- **WHEN** the project is public and its security policy asks for private reports
- **THEN** the knowledge file says that an unfixed security finding is counted in a public comment and never described, and that a flaw the main branch already carries is not fixed on the branch under review unless the change makes it worse

#### Scenario: No check agreed
- **WHEN** the full procedure is agreed and neither the agreed decisions nor the repository name a check that runs
- **THEN** the agent invents no command, builds the basis, and hands back the missing check for the layers that own Feedback and Gates

#### Scenario: After a person's review
- **WHEN** the full procedure is built
- **THEN** it says that once a person has reviewed the change, another independent review runs only when that person asks for it

### Requirement: Behavior: Audit reports review that cannot converge
In audit mode the agent SHALL report, each as a finding with class, severity, evidence, source of truth, and disposition: agents reviewing code with no stated basis; a review loop with no rule that ends it; a rule that a review passes only with no findings; a review that may start before the project's checks are green; and a reviewer that can change files.

#### Scenario: Automated review with no basis
- **WHEN** the project's entrypoint tells agents to have every pull request reviewed by another agent and no file says what a review is judged on
- **THEN** a finding of class missing with severity `high` cites the entrypoint line and proposes a review basis

#### Scenario: Loop with no end
- **WHEN** a knowledge file says "repeat the review until the reviewer reports nothing"
- **THEN** a finding of class contradictory cites the line, states that a reviewer asked for problems always reports some, and proposes a rule that ends the review by what the last round's fixes changed

#### Scenario: Review before the checks
- **WHEN** the project's finishing procedure starts the review before the full check is run
- **THEN** a finding cites the two steps and proposes that the review start on green checks

#### Scenario: Reviewer that can write
- **WHEN** the project's reviewer subagent is configured with tools that edit files
- **THEN** the finding's severity is `high`

#### Scenario: Reviewer left by an earlier build
- **WHEN** the project holds a read-only reviewer and its instructions, deposited with the checks, and no review basis
- **THEN** one finding reports the missing basis and names the reviewer as kept, and no finding proposes deleting the reviewer

#### Scenario: No agent review
- **WHEN** the conditions say no agent reviews code and the project has no review basis
- **THEN** no finding about review is reported
