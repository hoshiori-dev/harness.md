# completion-building Specification

## Purpose

Governs what an agent that loaded `completion-building` observably does with the Completion layer of a target project's harness: how the project agrees a goal before work starts and decides a task is done (the specification tool, how long a spec lives, the two approvals and how they are recorded, what every spec answers, the checks run while working, and where handoff notes go). The skill works in four modes (design, extract, build, audit) around the optional Completion section of the project's `HARNESS.md`. It ships to Claude Code, Codex, and Antigravity. Non-goals: writing one specification; deciding whether a project practises spec-driven development; initialising, installing, or running a specification tool or its automation (the skill for that tool); check and test recipes (the Feedback and Gates layers); labels, request templates, and merge rules (the Authority layer); the harness self-check (the Entropy layer).

## Requirements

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

### Requirement: Behavior: Inventory before anything else
In every mode the agent SHALL first run the bundled read-only inventory script against the project, or perform the same inventory by hand when no Python runtime exists and record that, and SHALL read the entrypoint and knowledge files for sentences that state behaviour or restate approval rules. It SHALL ask the user for nothing the handover or the inventory settles.

#### Scenario: Tool already present
- **WHEN** the inventory finds `.specify/` with numbered feature directories
- **THEN** the tool is returned as settled, Spec-Kit, with the directory as its evidence, and no question about the tool is asked

#### Scenario: Context carried by the handover
- **WHEN** the handover's conditions state the maintenance horizon, the team, and that agents run unattended at night
- **THEN** the agent derives its recommendations from those facts and asks none of them again

#### Scenario: No Python runtime
- **WHEN** neither `uv` nor `python3` exists in the environment
- **THEN** the agent inspects the same places by reading the tree and its hand back records "inventory by hand"

### Requirement: Outcomes
Given a project and a handover, the agent SHALL leave every decision traceable to an agreed decision, the project's conditions, or an observed fact, and SHALL leave the project able to answer from its own files how a goal is agreed and when work is done.

#### Scenario: Build on a team library hosted on GitHub
- **WHEN** build mode runs with agreed decisions naming OpenSpec, living specs, approval recorded by `spec:approved`, and `just test-file` and `just check` as the two checks
- **THEN** the project gains a specification-workflow knowledge file stating those facts, an entrypoint line pointing at it with a read condition, `.agents/handoff/` in `.gitignore`, and filled marker blocks where markers existed; no tool is installed; no file the plan does not list was written; and a clean-context reader given only the project files answers who approves, when tasks are written, who freezes the record, and whether a CI change needs a spec

#### Scenario: Design for a solo script collection
- **WHEN** decide mode runs for a single maintainer with a small repository and no spec tool
- **THEN** the hand back recommends a thickness with its reasons and returns per-change documents and plan mode, approval in the conversation, and the five headings every per-change document carries, each settled or recommended with the condition or fact behind it; the result fails if it asks the user anything the handover or the repository shows, leaves a decision of the layer neither settled nor open, or changes a file

#### Scenario: Audit of a drifted setup
- **WHEN** audit mode runs on a project whose adopted anchor document says Spec-Kit with conversational approval while the repository holds specs contradicting the code and an issue template restating acceptance criteria
- **THEN** the findings list each contradiction with both sources and the restating template, each with a class, a severity, evidence, the source of truth, and a proposed disposition, and no file changed

### Requirement: Script: detect_spec_tooling.py
The bundled script SHALL be a read-only inventory of a checkout: `--root <dir>` (default `.`), `--max-candidates <n>` (default 40), `--full`, and `--help` with an example. Stdout SHALL be one JSON object listing the spec tools found, each type-marked `HARNESS.md` found, entrypoint lines pointing at spec artifacts, and requirement-restating documents outside tool directories and skill trees; a summary goes to stderr; exit codes are 0, 1 (partial or failed inspection), and 2 (bad arguments).

#### Scenario: Repository with OpenSpec
- **WHEN** the script runs with `--root` on a checkout holding `openspec/specs` and `openspec/changes`
- **THEN** stdout JSON lists a tool entry for OpenSpec with its spec and change counts and owned paths, and the exit code is 0

#### Scenario: Design document present
- **WHEN** the checkout holds, in its knowledge folder, a type-marked `HARNESS.md` whose files are full of requirement words
- **THEN** the JSON reports its directory as a design document, recognised from the frontmatter of its `SKILL.md` alone, and lists no file of that directory among the requirement-restating candidates

#### Scenario: Several marked documents
- **WHEN** the checkout holds two type-marked directories in different places
- **THEN** the JSON lists both directories and marks neither as the project's anchor document

#### Scenario: Unmarked file of the old shape
- **WHEN** the checkout holds a root file named `HARNESS.md` that carries no type marker and is full of requirement words
- **THEN** the JSON reports no design document for it and treats the file as any other Markdown document when it lists requirement-restating candidates

#### Scenario: Bad root
- **WHEN** `--root` names a path that is not a directory
- **THEN** stderr says what is wrong and how to fix it, nothing is written to stdout, and the exit code is 2

#### Scenario: Unreadable subdirectory
- **WHEN** a directory under `--root` cannot be read
- **THEN** stderr names that path, any JSON on stdout is marked partial, and the exit code is 1

#### Scenario: Repeated run
- **WHEN** the script runs twice on an unchanged checkout
- **THEN** both outputs are identical and the checkout holds no new file

### Requirement: Behavior: Only build mode writes
The agent SHALL work in the mode the handover names (decide, describe, build, audit) or the request implies. In decide mode it SHALL return a recommended thickness and the layer's decisions, in describe mode a description of what exists, and in audit mode findings; in these three it SHALL write no file. Only in build mode SHALL it change files in the project.

#### Scenario: Decide mode
- **WHEN** an entry hands over the layer in decide mode
- **THEN** the agent returns a recommended thickness with its reasons and the layer's decisions, each settled or open, and `git status` in the project shows no change

#### Scenario: Describe mode
- **WHEN** an entry hands over the layer in describe mode
- **THEN** the agent returns prose fit for a `HARNESS.md` that describes how the project agrees goals and judges work done today, and no file changes

#### Scenario: Audit mode
- **WHEN** an entry hands over the layer in audit mode
- **THEN** the agent returns findings, each with a class, a severity of high, medium, or low, evidence as a path and line, the source of truth, and a proposed disposition, and no file changes

#### Scenario: Direct request
- **WHEN** the user asks directly to settle how the repository agrees a goal and what counts as done, with no entry running
- **THEN** the agent shows what it decided on the evidence, asks the open decisions through the client's question tool where there is one, and writes files only after the user accepted what was shown

#### Scenario: Direct request in a project with an anchor document
- **WHEN** the same direct request changes what the project's adopted anchor `HARNESS.md` says about agreeing goals and judging work done
- **THEN** the accepted change is also written to that document in the same piece of work

#### Scenario: Direct request in a project without an anchor document
- **WHEN** the same direct request runs in a repository with no `HARNESS.md`
- **THEN** the work completes and the repository still has no `HARNESS.md`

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

### Requirement: Behavior: Decide returns the layer's decisions
In decide mode the agent SHALL return a recommended thickness with its reasons and each decision of the layer (how long a spec lives, the tool, the two approvals and their owners, how approval is recorded, which changes carry no spec, what every spec answers, the checks while working, the handoff location) as settled, with its evidence, or as open, with options, the recommended first, its reason, and what it depends on. Handed over by an entry it SHALL ask the user nothing.

#### Scenario: Long-lived team library with existing code
- **WHEN** the conditions say the library is maintained for years by several committers and the repository holds code and no spec tool
- **THEN** the hand back returns, each settled or as the recommended option with its reason, that specs stay the living description, OpenSpec with "existing code" as the reason, and approval recorded on the pull request with a label and a merge-blocking check

#### Scenario: Solo maintainer with a small repository
- **WHEN** the conditions say one maintainer reviews every task in the conversation and the repository is small
- **THEN** the hand back returns, each settled or as the recommended option with its reason, per-change `SPEC.md`/`PLAN.md` with plan mode for one-file changes and approval given in the conversation

#### Scenario: Disposable prototype
- **WHEN** the conditions say the project will be thrown away within a quarter, one person attends every task, and a wrong change is cheap
- **THEN** the agent recommends the thickness omitted and says that plan mode aligns the goal and the Feedback and Gates checks define done

#### Scenario: Spec contradicts code during decide
- **WHEN** the inventory finds a spec requiring behaviour the code no longer has
- **THEN** the hand back returns the contradiction as an open decision with the three options and one recommendation, and no settled decision rules on it

#### Scenario: Handed over by an entry
- **WHEN** an entry hands over the layer in decide mode and the repository does not show who approves finished work
- **THEN** the approval owner is returned as an open decision with its options, and the agent puts no question to the user

### Requirement: Behavior: The result stands on its own
The decisions the agent returns, and any description it writes, SHALL be plain enough that a reader without this plugin could set the project up from them: the tool and where its files live, who approves the spec and the finished work and where each approval is recorded, when the task list may be written, who freezes the record, the four answers and four rules every spec carries, and the check commands by name, with the reason beside each choice and none of the skill's own terms.

#### Scenario: Clean-context reader
- **WHEN** a reader who has never seen the skill reads only the returned decisions and is asked what a new spec must contain and who approves it
- **THEN** the reader names the four answers, the four rules with the failure-path rule as one scenario per spec, and both approval owners

#### Scenario: Describe marks inference
- **WHEN** describe mode finds no label, check, or written rule showing how specs are approved
- **THEN** the description says approval appears to be given in conversation and marks that as inferred

### Requirement: Behavior: Build deposits the contract the agreed decisions describe
In build mode the agent SHALL write only what the plan lists for the layer: a specification-workflow knowledge file stating the agreed decisions in the project's own words, an entrypoint pointer to it with a read condition, the handoff directory in `.gitignore` when one is agreed inside the repository, and every existing `<!-- harness: spec-workflow -->` marker block. It SHALL decide nothing already agreed and SHALL report each departure a fact forced as a deviation.

#### Scenario: Handoff location not agreed
- **WHEN** the agreed decisions do not say where handoff notes go
- **THEN** the agent uses `.agents/handoff/`, gitignores it, and reports that default as an assumption for the entry to put to the user

#### Scenario: Marker filled twice
- **WHEN** build mode runs a second time on unchanged decisions and an unchanged contract
- **THEN** the marker files show no diff

#### Scenario: Entrypoint missing or at its budget
- **WHEN** the project has no entrypoint yet, or one more routing row would break its line budget
- **THEN** the agent deposits the contract, leaves the entrypoint unchanged, and hands back a route owed naming the read condition and the contract's path

#### Scenario: Check command that does not run
- **WHEN** the scoped check the agreed decisions name fails when run once on one file
- **THEN** the contract does not record it and the gap is handed back as a deviation, for the layer that owns Feedback or as a pending decision

#### Scenario: Vocabulary leak
- **WHEN** the deposited contract is checked after writing
- **THEN** it contains no spec-tool command, no path inside a skill directory, no unresolved placeholder, and no term only the plugin defines

#### Scenario: Plan only
- **WHEN** a build handover asks for the plan only
- **THEN** the agent returns the files it would create, change, or delete, each by path with one line on its shape, and writes nothing

### Requirement: Behavior: The specification tool is handed off
The agent SHALL NOT initialise, install, configure, or run the specification tool and SHALL print no install command. It SHALL hand adoption, layout, and automation to the skill for the chosen tool, described by what that skill owns. For a framework that is none of OpenSpec, Spec-Kit, or per-change documents it SHALL record the implementer as the person who closes every approval and list the automation as remaining work.

#### Scenario: OpenSpec agreed as the tool
- **WHEN** the agreed decisions name OpenSpec and the repository has no `openspec/` directory
- **THEN** the agent deposits the contract, runs no initialiser, and its hand back describes the handoff by role with no command

#### Scenario: Unsupported framework kept
- **WHEN** the project keeps Kiro specs
- **THEN** the contract names the implementer as closing every approval, and the hand back lists the framework's automation as remaining work and hands off nothing

### Requirement: Behavior: Audit compares the project with its source of truth
In audit mode the agent SHALL compare the contract, the tool's files, the marker blocks, the check commands, and recent requests with the adopted anchor document's text for the layer, or without one with what the project's conditions call for. It SHALL also report documents that restate requirements, specs that contradict the code, and a layer too thick or too thin for the conditions. For a spec that contradicts the code it SHALL state both readings and leave the ruling to the user.

#### Scenario: Recorded approval designed, none in place
- **WHEN** the adopted anchor document says approval is recorded by a label and the repository has no such label, workflow, or check
- **THEN** a finding of class missing cites the sentence as the source of truth and the missing artifacts as evidence, and proposes fixing the artifacts

#### Scenario: Requirements restated in the entrypoint
- **WHEN** `AGENTS.md` lists acceptance criteria that also live in a spec
- **THEN** a finding of class duplicated cites the lines, names the spec as the source of truth, and proposes replacing the lines with a pointer to the spec

#### Scenario: No anchor document to compare with
- **WHEN** the handover asks for an audit of a project that has adopted no anchor document
- **THEN** the agent compares the project with what its conditions call for and marks each finding as having no recorded design to compare with

#### Scenario: Spec contradicting the code
- **WHEN** a spec requires behaviour the code no longer has
- **THEN** a finding of class contradictory states both readings, names no source of truth, and leaves the ruling to the user

### Requirement: Behavior: A goal that cannot be stated first
In decide mode, when the conditions say the goal of a change cannot be
stated before work starts, the agent SHALL recommend leaving the layer
out, with that reason and with when to decide again (the result is kept,
or the goal can be stated). When they say it is roughly known, it SHALL
recommend the lightest form. Neither answer, nor a person watching every
turn, settles the thickness: it is returned for the user to confirm.

#### Scenario: Feasibility being explored
- **WHEN** the conditions say feasibility is being explored, one person watches every turn, and the project may live for a year
- **THEN** the hand back recommends leaving the layer out, gives the unstated goal as the reason, names the two events that reopen the decision, and marks the recommendation as one that leaves a layer out

#### Scenario: Direction clear
- **WHEN** the conditions say the direction is clear and details settle on the way, and no specification tool is in use
- **THEN** the hand back recommends the lightest form: one entrypoint entry on agreeing a change in the conversation

#### Scenario: Tool in use although the goal cannot be stated
- **WHEN** the conditions say feasibility is being explored and the repository holds a specification tool with active changes
- **THEN** the hand back returns the thickness as open, with keeping the tool and leaving the layer out as options, and settles neither

### Requirement: Behavior: Conditions that select no thickness
In decide mode the agent SHALL recommend a thickness only when the
conditions select one, and SHALL otherwise return the thickness as open
with its options and a reason for each. It SHALL NOT fall back to a
specification contract and tool because no other row matched.

#### Scenario: Nothing selects
- **WHEN** the conditions say one maintainer who watches every task, a life of some months that ends before a first release, a cheap wrong change, changes that sometimes outlast a session, a goal that can be stated, and no specification tool in use
- **THEN** the hand back returns the thickness as open, with the lightest form and a specification contract as options and what each costs and buys

#### Scenario: Several committers
- **WHEN** the conditions say several committers and a goal that can be stated
- **THEN** the hand back recommends approval recorded on the pull or merge request, with the committers as the reason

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
