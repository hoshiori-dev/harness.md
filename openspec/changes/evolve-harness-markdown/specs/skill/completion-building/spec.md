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
- **WHEN** the user says "check whether how we approve specs still matches what our specification-workflow rules and premises say"
- **THEN** the skill loads

#### Scenario: Extraction of an existing setup
- **WHEN** a harness entry says "describe mode: describe how this repository aligns on a goal and decides a task is finished, as clear causal prose for Harness Markdown"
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

### Requirement: Outcomes
Given a project and a handover, the agent SHALL leave every decision traceable to an agreed decision, the project's conditions, or an observed fact, and SHALL leave the project able to answer from its own files how a goal is agreed and when work is done.

#### Scenario: Build on a team library hosted on GitHub
- **WHEN** build mode runs with agreed decisions naming OpenSpec, living specs, approval recorded by `spec:approved`, and `just test-file` and `just check` as the two checks
- **THEN** the project gains a specification-workflow knowledge file stating those facts, an entrypoint line pointing at it with a read condition, `.agents/handoff/` in `.gitignore`, and filled marker blocks where markers existed; no tool is installed; no file the plan does not list was written; and a clean-context reader given only the project files answers who approves, when tasks are written, who freezes the record, and whether a CI change needs a spec

#### Scenario: Design for a solo script collection
- **WHEN** decide mode runs for a single maintainer with a small repository and no spec tool
- **THEN** the hand back recommends a thickness with its reasons and returns per-change documents and plan mode, approval in the conversation, and the five headings every per-change document carries, each settled or recommended with the condition or fact behind it; the result fails if it asks the user anything the handover or the repository shows, leaves a decision of the layer neither settled nor open, or changes a file

#### Scenario: Audit of a drifted setup
- **WHEN** audit mode runs on a project whose recorded specification contract and premises say Spec-Kit with conversational approval while the repository holds specs contradicting the code and an issue template restating acceptance criteria
- **THEN** the findings list each contradiction with both sources and the restating template, each with a class, a severity, evidence, the source of truth, and a proposed disposition, and no file changed

### Requirement: Script: detect_spec_tooling.py
The bundled script SHALL be a read-only checkout inventory: `--root <dir>` (default `.`), `--max-candidates <n>` (default 40), `--full`, and `--help` with an example. Stdout SHALL be one JSON object listing spec tools, Harness Markdown directories, entrypoint lines pointing at spec artifacts, and requirement-restating docs outside tool and skill trees; stderr carries a summary; exit codes are 0, 1 (partial or failed), and 2 (bad args).

#### Scenario: Repository with OpenSpec
- **WHEN** the script runs with `--root` on a checkout holding `openspec/specs` and `openspec/changes`
- **THEN** stdout JSON lists a tool entry for OpenSpec with its spec and change counts and owned paths, and the exit code is 0

#### Scenario: Design document present
- **WHEN** the checkout holds a directory whose `SKILL.md` starts with `[Harness Markdown]` and carries `metadata.type: harness-markdown` and whose files contain requirement words
- **THEN** the JSON reports its directory as a Harness Markdown directory, recognised from the frontmatter of its `SKILL.md` alone, and lists no file of that directory among the requirement-restating candidates

#### Scenario: Several marked documents
- **WHEN** the checkout holds two Harness Markdown directories in different places
- **THEN** the JSON lists both directories and marks neither as an anchor document

#### Scenario: Unmarked file of the old shape
- **WHEN** the checkout holds a root file named `HARNESS.md` that carries no Harness Markdown marker and is full of requirement words
- **THEN** the JSON reports no Harness Markdown directory for it and treats the file as any other Markdown document when it lists requirement-restating candidates

#### Scenario: Bad root
- **WHEN** `--root` names a path that is not a directory
- **THEN** stderr says what is wrong and how to fix it, nothing is written to stdout, and the exit code is 2

#### Scenario: Unreadable subdirectory
- **WHEN** a directory under `--root` cannot be read
- **THEN** stderr names that path, any JSON on stdout is marked partial, and the exit code is 1

#### Scenario: Repeated run
- **WHEN** the script runs twice on an unchanged checkout
- **THEN** both outputs are identical and the checkout holds no new file

### Requirement: Behavior: An omitted layer is not built
When the layer's agreed thickness is omitted, or the project's recorded premises mark the layer left out on purpose, the agent in build or audit mode SHALL report the layer as omitted and SHALL write nothing. In audit mode it SHALL add one finding when the project nevertheless runs a specification tool, keeps a specification contract, or tells agents to review changes.

#### Scenario: Build with the layer omitted
- **WHEN** build mode runs with a handover that gives the layer's thickness as omitted
- **THEN** the agent reports the layer as omitted by agreement, creates no contract, adds no entrypoint line, and hands back

#### Scenario: Audit with the layer omitted but a tool in use
- **WHEN** audit mode runs on a project whose recorded premises mark the layer left out on purpose, and the repository holds `openspec/` with active changes
- **THEN** the agent reports the layer as omitted and one finding that the recorded premises do not match the tool in use, with updating the recorded premises or configuring the layer as the proposed disposition

#### Scenario: Audit with the layer omitted but agents reviewing
- **WHEN** audit mode runs with a handover that gives the layer's thickness as omitted, and the project's entrypoint tells agents to have every change reviewed by another agent
- **THEN** the agent reports the layer as omitted and one finding of class contradictory that the project does what the agreement leaves out, with settling the thickness again as the proposed disposition

## ADDED Requirements

### Requirement: Behavior: Build mode alone writes
The agent SHALL work in the mode the handover names (decide, describe, build, audit) or the request implies. In decide mode it SHALL return a recommended thickness and the layer's decisions, in describe mode a description of what exists, and in audit mode findings; in these three it SHALL write no file. Only in build mode SHALL it change files in the project.

#### Scenario: Decide mode
- **WHEN** an entry hands over the layer in decide mode
- **THEN** the agent returns a recommended thickness with its reasons and the layer's decisions, each settled or open, and `git status` in the project shows no change

#### Scenario: Describe mode
- **WHEN** an entry hands over the layer in describe mode
- **THEN** the agent returns clear causal prose for Harness Markdown without requiring fixed English H2 headings that describes how the project agrees goals and judges work done today, and no file changes

#### Scenario: Audit mode
- **WHEN** an entry hands over the layer in audit mode
- **THEN** the agent returns findings, each with a class, a severity of high, medium, or low, evidence as a path and line, the source of truth, and a proposed disposition, and no file changes

#### Scenario: Direct request
- **WHEN** the user asks directly to settle how the repository agrees a goal and what counts as done, with no entry running
- **THEN** the agent shows what it decided on the evidence, asks the open decisions through the client's question tool where there is one, writes files only after the user accepted what was shown, and creates or updates no `HARNESS.md`

#### Scenario: Plan only
- **WHEN** a build handover asks for the plan only
- **THEN** the agent returns the files it would create, change, or delete, each by path with one line on its shape, and writes nothing

### Requirement: Behavior: Audit compares with recorded premises and contract
In audit mode the agent SHALL compare the contract, tool files, marker blocks, check commands, and recent requests with recorded premises and decisions when present, or otherwise with what the conditions call for. It SHALL also report requirement-restating docs, specs contradicting the code, and a layer too thick or too thin for the conditions. For a spec contradicting the code it SHALL state both readings and leave the ruling to the user.

#### Scenario: Recorded approval designed, none in place
- **WHEN** the recorded specification contract and premises say approval is recorded by a label and the repository has no such label, workflow, or check
- **THEN** a finding of class missing cites the sentence as the source of truth and the missing artifacts as evidence, and proposes fixing the artifacts

#### Scenario: Requirements restated in the entrypoint
- **WHEN** `AGENTS.md` lists acceptance criteria that also live in a spec
- **THEN** a finding of class duplicated cites the lines, names the spec as the source of truth, and proposes replacing the lines with a pointer to the spec

#### Scenario: No recorded premises to compare with
- **WHEN** the handover asks for an audit of a project with no recorded contract or premises
- **THEN** the agent compares the project with what its conditions call for and marks each finding as having no recorded design to compare with

#### Scenario: Spec contradicting the code
- **WHEN** a spec requires behaviour the code no longer has
- **THEN** a finding of class contradictory states both readings, names no source of truth, and leaves the ruling to the user

## REMOVED Requirements

### Requirement: Behavior: Only build mode writes
**Reason**: Retiring anchor-document write-back removes the anchor direct-request scenarios, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Behavior: Build mode alone writes`.

### Requirement: Behavior: Audit compares the project with its source of truth
**Reason**: Retiring anchor-document comparison changes the scenario away from anchor documents, and a modified requirement cannot drop or rename scenarios.
**Migration**: Replaced by `Behavior: Audit compares with recorded premises and contract`.
