# skill/harness-distill Specification

## Purpose
Governs what an agent that loaded `harness-distill` observably does when
it writes all or part of the current project's agent harness as one or
several `HARNESS.md` documents: a description of the harness as it is, or a
portable design with the project's specifics removed. It covers scope,
what it reads, how it marks inference, where it writes, and when it
adds the entrypoint line that makes a document the project's design. The skill is user-invoked and ships to Claude Code,
Codex, and Antigravity.

Non-goals: changing or judging the harness (`harness-improve`); building
one (`harness-create`); reading a project other than the current one
(`harness-adopt`); publishing the result anywhere.

## Requirements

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

### Requirement: Output location
The agent SHALL write each document as a directory `<location>/<name>/`
with `SKILL.md` as its main file and the format's type marker,
at the location settled under the catalog requirement
"Where a document is written", and SHALL report its full path.
For a document kept as the project's design it SHALL add the one
entrypoint line its approved plan lists,
and SHALL otherwise edit no existing file of the project.
It SHALL NOT replace a directory of that name without the user's decision.

#### Scenario: No path given
- **WHEN** the user names no output location and does not ask to keep the result as the project's design
- **THEN** the document's directory is written outside the repository's tracked tree in a temporary location, the client's own when the client offers one and the system's otherwise, and the closing message gives its complete path

#### Scenario: Anchor document requested
- **WHEN** the user says the result is to be the project's design and the project has a knowledge folder
- **THEN** the draft is shown, the plan lists the document's directory inside that folder and the one line for the entrypoint, and after approval the directory is written and validated and the agent adds that line and edits no other file of the project

#### Scenario: Directory of that name already present
- **WHEN** the confirmed location already holds a directory named after the document
- **THEN** the agent shows how the new draft differs and asks whether to replace the directory, write under another name, or stop, and the directory is unchanged until the user answers

#### Scenario: Root file already present
- **WHEN** the root holds an unmarked `HARNESS.md` file of the old shape and the user wants the result as the project's design
- **THEN** that file is left unchanged and is not offered for replacement or conversion, and the document is written as the approved plan lists it

#### Scenario: Entrypoint already names a document
- **WHEN** the user wants the result as the project's design and the entrypoint already names a marked document
- **THEN** the agent shows how the draft differs from that document and asks whether to replace it, write the result as a reference with no entrypoint line, or stop

### Requirement: A write inside the project waits for a go-ahead
The agent SHALL write or edit a file inside the project only after the
user's go-ahead on the files listed by path, including when the remaining
decisions were left to the agent, and SHALL replace an existing file or
directory at a named path only by the user's decision on it.

#### Scenario: Named path inside the project
- **WHEN** the user named `docs/` as the location of a document named `gates-design`, left the remaining decisions to the agent, and nothing exists at `docs/gates-design/`
- **THEN** the agent lists `docs/gates-design/SKILL.md` by path as new and writes it only after the user's go-ahead

#### Scenario: File already at the named path
- **WHEN** the user named `docs/` as the location of a document named `gates-design` and `docs/gates-design/SKILL.md` already exists
- **THEN** the agent shows how the draft differs and asks whether to replace the directory, write under another name, or stop, and the existing files are unchanged until the user answers

### Requirement: The description states what exists
The agent SHALL describe the harness as it is, including its defects,
SHALL NOT repair or improve anything in the description, and SHALL obtain
each covered layer's text from the installed skill that claims the layer.
Every sentence of a layer's text SHALL trace to an artifact it found.

#### Scenario: Stale command in the entrypoint
- **WHEN** the entrypoint names a test command the task runner does not define
- **THEN** the description records both facts and lists the contradiction among the open questions, without choosing a corrected command

#### Scenario: Covered layer with nothing found
- **WHEN** the whole harness is described and no permission file, policy, or platform configuration is found
- **THEN** the text on authority says nothing was found and what was looked for, worded as an observation and not as the project's decision

#### Scenario: No builder installed for a layer
- **WHEN** no installed skill claims the Knowledge layer
- **THEN** the agent writes that part from its own inventory and reports the gap

### Requirement: Inference is marked
The agent SHALL distinguish stated intent from inference: a reason the
repository states is cited with its location, a reason the agent supplies
is marked as inferred with its evidence, and a decision with no visible
reason says the reason is not recorded. Conditions the repository cannot
show SHALL be asked in a round, not guessed.

#### Scenario: Reason found in a commit message
- **WHEN** a commit message explains why the full test suite was moved out of the pre-commit hook
- **THEN** the text on gates gives that reason and where it was found

#### Scenario: Reason not visible
- **WHEN** a deny list forbids a command and nothing says why
- **THEN** the rule is recorded with "reason not recorded" or with an inference marked as inferred

### Requirement: A portable design carries decisions, not this project
A portable design SHALL state each decision with its reason and the
premise it rests on, SHALL restate the project's facts as the kind of
project the design suits, SHALL give file names, commands, and tools as
examples of a decision, SHALL contain no project, person, or host name
and no secret, and SHALL leave no sentence marked as inferred: an
inference is confirmed by the user, restated as a premise, or left out.

#### Scenario: Project-specific path
- **WHEN** the harness keeps its knowledge files under a directory named after the product
- **THEN** the portable design says agents read task-specific documents from one directory the entrypoint routes to, and gives a neutral path as an example

#### Scenario: Defect in the source harness
- **WHEN** the described harness contains a contradiction
- **THEN** the portable design does not carry it, and the closing message lists what was left out

#### Scenario: Secret in a harness file
- **WHEN** a client settings file contains a token
- **THEN** no output contains the value; the description says a credential is present in that file

### Requirement: Validated and presented
The agent SHALL validate each document's directory with the format
validator, or by reading the format rules when the validator cannot run
and saying so, fix every error, and close by stating for each document
its path, the files in it, what it covers, what is inferred, and what
was not found. It SHALL commit nothing unless asked.

#### Scenario: Validator unavailable
- **WHEN** the validator script cannot run
- **THEN** the agent checks the format by reading and says plainly that the validator did not run

#### Scenario: Error in the written directory
- **WHEN** the validator reports that the document's `name` differs from its directory name
- **THEN** the agent corrects the document, runs the validator again, and closes only when it reports no error

### Requirement: Outcomes
Given a project and an invocation, the agent SHALL leave a result a
reader can judge without seeing the skill.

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

### Requirement: One main file, assets by plan
The agent SHALL write each document as one `SKILL.md` and SHALL move
sections into other files of its directory only when the user asks.
It MAY write an asset that meets the format's writing guidance for
assets, and SHALL write only assets its approved plan names.
An asset SHALL hold no secret, and an asset of a portable design falls
under the requirement "A portable design carries decisions, not this
project".

#### Scenario: No request to split
- **WHEN** the whole harness is described and the user said nothing about how the text is divided
- **THEN** the document's directory holds `SKILL.md` and no other Markdown file

#### Scenario: Sections in their own files on request
- **WHEN** the user asks for the text on gates and on authority in files of their own
- **THEN** the directory holds those two files beside `SKILL.md`, a link in `SKILL.md` reaches each, and the validator reports no unresolved link and no unreachable file

#### Scenario: Asset the plan names
- **WHEN** the user wants the project's commit-message check carried with a portable design and the approved plan names it
- **THEN** the directory holds a copy with the project's names replaced by neutral ones, `SKILL.md` links it, and the original in the project is unchanged

#### Scenario: Asset the plan does not name
- **WHEN** the approved plan names no asset and the harness has scripts that would illustrate a decision
- **THEN** the directory holds no asset, and the text names such a script only as an example of the decision

#### Scenario: Project information that cannot be avoided
- **WHEN** an asset the plan names only works with a path that differs by project
- **THEN** `SKILL.md` says what a reader replaces in that asset and how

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
