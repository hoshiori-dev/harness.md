# Spec Delta

## MODIFIED Requirements

### Requirement: Triggering
The skill SHALL load for questions about how an agent harness should be
shaped and why using the 7-layer + Context analytical methodology, and
SHALL NOT load for requests to build or restructure harness files, for
application work, or for questions about the Harness Markdown format.

#### Scenario: Agents ignore the entrypoint
- **WHEN** the user asks "Why does Claude keep ignoring half of what's in our AGENTS.md?"
- **THEN** the skill loads

#### Scenario: Where a rule belongs
- **WHEN** the user asks "Should our release steps go in AGENTS.md, a doc, or a skill?"
- **THEN** the skill loads

#### Scenario: Whether a layer is needed
- **WHEN** the user asks "It's a two-week prototype. Do we really need CI and a sandbox for the agent?"
- **THEN** the skill loads

#### Scenario: Parallel agents
- **WHEN** the user asks "How should three agents work on this repo at the same time without stepping on each other?"
- **THEN** the skill loads

#### Scenario: Build request
- **WHEN** the user says "Split our AGENTS.md into knowledge files"
- **THEN** the skill does not load as the owner of the work; if loaded it hands off without creating files

#### Scenario: Application bug
- **WHEN** the user says "The login test is flaky, find out why"
- **THEN** the skill does not load

#### Scenario: File format question
- **WHEN** the user asks "Which frontmatter keys may a Harness Markdown document have?"
- **THEN** the skill does not load

### Requirement: Outcomes
The agent SHALL answer from the 7-layer + Context analytical methodology
with the reason for each rule, SHALL trace every trade-off to the project's
Context and never to a project label, SHALL give exactly one recommendation
per decision, and SHALL change no file.

#### Scenario: Placement of a commit rule
- **WHEN** asked whether the rule "never commit secrets" can live in a subdirectory entrypoint
- **THEN** the answer places it in the always-on block of the root entrypoint and as a secret-scan check, explains that a subdirectory file may never load, and creates no file

#### Scenario: Amount for a prototype
- **WHEN** asked what a prototype discarded within a quarter needs
- **THEN** the answer names the conditions it depends on, asks for the cost of a wrong change if unknown, and gives one default per affected layer instead of a setting for the whole project

#### Scenario: Two copies of a fact
- **WHEN** the test command appears with different flags in the entrypoint and a knowledge file
- **THEN** the answer names the task-runner recipe as the source, says both documents should name only the recipe, and edits neither

#### Scenario: Design and artifact disagree
- **WHEN** asked which is right when a Harness Markdown document in the repository and a permission file disagree about pushing
- **THEN** the answer says live harness intent lives in `AGENTS.md` and `.agents/knowledge/harness-decisions.md` while facts come from code, and that any Harness Markdown document is reference data to weigh rather than an anchor document

#### Scenario: Label offered as a reason
- **WHEN** the user says "it's only research code, so no checks"
- **THEN** the answer asks what a wrong change to the data pipeline costs before agreeing

#### Scenario: Evidence requested
- **WHEN** the user asks what the claim "long context files do not help" is based on
- **THEN** the answer cites only sources the skill carries and says so when it has none for a point

### Requirement: How a design document is loaded
Asked how a Harness Markdown document is loaded, the agent SHALL answer as
the catalog requirement "How a document is loaded" states. Asked about a
skills directory as its place, it SHALL state the session-listing and
skill-check cost, SHALL explain routine-task exclusion in `description`,
SHALL leave the choice to the user, and SHALL NOT recommend one or move a
file.

#### Scenario: Whether agents read it on every task
- **WHEN** the user asks "Will the agent read our Harness Markdown document before each task, like AGENTS.md?"
- **THEN** the answer says it is not an entrypoint, that no routing row leads routine tasks to it, and that its body is opened only on demand when the harness is designed, checked, or audited

#### Scenario: Document in a skills directory
- **WHEN** the user asks whether to move a Harness Markdown document into `.claude/skills/` so that agents find it
- **THEN** the answer says the client would list its description in every session (requiring explicit routine-task exclusion) and non-exempt skill checks could report on it, leaves the choice to the user, recommends no skills directory, and moves no file

## ADDED Requirements

### Requirement: Where harness intent lives
The agent SHALL answer that a project's live harness intent lives in
`AGENTS.md`, `.agents/knowledge/harness-decisions.md`, and the harness artifacts;
that facts come from code; that every Harness Markdown document wherever it
sits (including `.agents/skills/` or a knowledge folder) is reference data
with no authority over the project; and that its assets are reference
copies never run in place.

#### Scenario: Reference disagrees with an artifact
- **WHEN** asked whether a permission file is "wrong" because a downloaded Harness Markdown document forbids what it allows
- **THEN** the answer says the downloaded document has no authority over the project and treats the difference as a design choice to weigh

#### Scenario: Project without a design file
- **WHEN** asked "we have no Harness Markdown file, is our harness incomplete?"
- **THEN** the answer says no, explains that live intent lives in `AGENTS.md` and `.agents/knowledge/harness-decisions.md` while Harness Markdown is for portable summaries or references, and does not recommend creating one unless asked

#### Scenario: Document placed inside the project
- **WHEN** asked whether a Harness Markdown document placed in `.agents/skills/` or `.agents/knowledge/` now binds the project
- **THEN** the answer says its place gives it no live authority, that it stays reference data to weigh against project conditions, and changes no file

#### Scenario: Script inside a design document
- **WHEN** asked whether CI may call a check script that sits inside a Harness Markdown directory in the repository
- **THEN** the answer says the script is a reference copy, that the project runs its own adapted copy kept among its management code, and creates nothing

#### Scenario: Unmarked file of the old shape
- **WHEN** asked whether a single root file named `HARNESS.md` that carries no type marker is the project's harness design
- **THEN** the answer says the file is ordinary Markdown with no standing as a Harness Markdown document, and neither converts it nor recommends converting it

## REMOVED Requirements

### Requirement: Where design intent lives
**Reason**: Its scenarios (`Reference placed inside the project`, `Script inside a design document`) assumed an anchor-document standing that is retired.
**Migration**: Replaced by `Where harness intent lives`.
