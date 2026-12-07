# Spec Delta

## MODIFIED Requirements

### Requirement: Triggering
The skill SHALL load only when the user invokes it by name and SHALL NOT
load from a description match, however closely a request resembles its
work.

#### Scenario: Invoked by name with no argument
- **WHEN** the user runs the skill by name in a repository with an `AGENTS.md`, hooks, and CI
- **THEN** the skill loads and asks in its first round what extraction scope the user needs, offering whole-harness extraction first alongside composable topic options

#### Scenario: Invoked by name for one aspect
- **WHEN** the user runs the skill by name adding "only how we gate changes and what agents may do alone"
- **THEN** the skill loads and proposes covering only those two aspects, recommending one atomic document per topic unless the user asks to combine them into one document

#### Scenario: Invoked by name asking for a shareable design
- **WHEN** the user runs the skill by name adding "something another team could start from"
- **THEN** the skill loads and plans a portable design

#### Scenario: Documentation request without invocation
- **WHEN** the user types "document how our agent setup works" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Format question without invocation
- **WHEN** the user asks "which sections does a HARNESS.md usually have?" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Review request without invocation
- **WHEN** the user asks "what is wrong with our AGENTS.md?" without invoking the skill
- **THEN** the skill does not load

### Requirement: Scope is settled before reading
The agent SHALL settle extraction scope from the user's need in rounds: whole harness, named composable topic(s), or surveying the project first to select composable topic(s). It SHALL settle document count (one atomic document per topic recommended for composable components), coverage, names, kind (portable recommended for composable components), anchor status, assets, and locations, taking stated choices as decided.

#### Scenario: Scope stated in the invocation
- **WHEN** the invocation asks for the Gates and Authority aspects as one portable document
- **THEN** the round shows those three points as decided and asks only what remains open

#### Scenario: Several files
- **WHEN** the user asks for one document per aspect of three aspects
- **THEN** three directories are written, each named after its document, and each one's description and introduction say what it covers and what it leaves out

#### Scenario: No scope stated
- **WHEN** the user runs the skill by name with no argument
- **THEN** the first round asks what the user needs across whole-harness extraction, named composable topics, or surveying the project first to pick topics, rather than committing to whole-harness extraction unasked

#### Scenario: User wants to pick topics from the project
- **WHEN** the user asks to see what topics the project's harness has before deciding what to extract
- **THEN** the agent surveys the repository read-only, lists candidate topics with the layers they span, and settles which composable topic(s) to extract as separate atomic portable documents

#### Scenario: Multiple composable topics named
- **WHEN** the user asks to extract reusable parts for commit gating and review rules
- **THEN** the agent recommends one atomic portable document per topic rather than bundling both into one file

### Requirement: Outcomes
Given a project and an invocation, the agent SHALL leave a result a reader can judge without seeing the skill.

#### Scenario: Whole harness, as it is
- **WHEN** the skill runs with no argument in a repository with an entrypoint, three knowledge files, a pre-commit configuration, CI, and a client permission file, and the user accepts the shown defaults
- **THEN** one directory named after the document exists in a temporary location with `SKILL.md` as its only file, passes validation, covers context and each layer with something found or an explicit "nothing found", marks every inference, lists the contradictions it met, and `git status` in the repository shows no change; the result fails if a document's directory appears inside the project, if a defect was silently corrected, or if the path is not reported in full

#### Scenario: One aspect, portable
- **WHEN** the skill runs with "only our permission and push rules, as something others can reuse"
- **THEN** one document covers that aspect alone, its description and introduction say so, every decision has a reason and a premise, no repository, person, or host name appears, and the closing message lists the project specifics that were generalised

#### Scenario: Kept as the project's design
- **WHEN** the skill runs with "and keep it as our design document" in a repository whose `AGENTS.md` routes to a knowledge folder, and the user approves the plan as proposed
- **THEN** a directory named after the document exists inside the knowledge folder and passes validation, `AGENTS.md` names its `SKILL.md` in one added line, and `git status` shows that directory and that line and nothing else; the result fails if anything was written before the approval, if a skills directory was proposed, or if any other file of the project changed

#### Scenario: Composable topic component, atomic
- **WHEN** the skill runs asking for a composable component covering only the project's secret-scanning pre-commit gate in a repository that runs pre-commit hooks and also has CI workflows, code style rules, and an agent review basis
- **THEN** one validated directory exists in a temporary location whose `description` and introduction state the single-topic scope and that other harness topics are left out, whose `Context` includes only premises the secret-scanning gate depends on, whose reliance on a pre-commit hook runner is stated neutrally, and which contains no CI workflow rules, code style rules, or general harness best practices

## ADDED Requirements

### Requirement: Composable components are atomic
When creating a composable component, the agent SHALL include only decisions serving the chosen topic and SHALL omit general harness best practices, unrelated settings, adjacent rules from the same layer, and unrequested global sections. It SHALL limit Context to premises the topic depends on, state dependencies on other harness parts as neutral assumptions, and state the scope boundary in both description and introduction.

#### Scenario: Adjacent rule in the same layer
- **WHEN** the user asks for a composable component on commit message conventions, and the repository's Authority files also define branch protection and release permissions
- **THEN** the resulting document covers only commit message conventions and omits branch protection and release permissions

#### Scenario: General best practices excluded
- **WHEN** the user extracts a composable component for unit-test feedback commands
- **THEN** the resulting document states only the feedback decisions derived from the project for that topic and adds no general harness advice on entrypoints, gates, or permissions

#### Scenario: Dependency on another layer
- **WHEN** a composable secret-scan gate component relies on a pre-commit runner configured in Environment
- **THEN** the component states that reliance as an assumption in plain words rather than defining Environment setup or naming a concrete hook manager as mandatory

#### Scenario: Minimal topic-scoped context
- **WHEN** a repository specifies clients, hosting platform, maintenance horizon, and release cadence, and only the risk of leaking credentials drives the extracted topic
- **THEN** the component's Context states only the premises relevant to credential-leak risk and omits unrelated project conditions
