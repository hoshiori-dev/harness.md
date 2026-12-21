# skill/harness-create Specification

## Purpose
Governs what an agent that loaded `harness-create` observably does when it
gives a project its agent harness: a new project, or one with history and
habits and little or no harness. It covers what it reads, how it settles
the design with the user, how it uses references, what it builds and
through whom, and how it closes. The skill is user-invoked and ships to
Claude Code, Codex, and Antigravity.

Non-goals: improving a harness that already works (`harness-improve`);
the practice of a single layer (that layer's builder); writing the design
down as a document (`harness-distill`); writing product code; writing README,
CONTRIBUTING, or SECURITY.

## Requirements

### Requirement: Triggering
The skill SHALL load only when the user invokes it by name and SHALL NOT
load from a description match, however closely a request resembles its
work.

#### Scenario: Invoked by name in an empty repository
- **WHEN** the user runs the skill by name in a directory with a README and no code, adding "a Rust CLI for syncing dotfiles"
- **THEN** the skill loads and records the sentence as the project's goal

#### Scenario: Invoked by name with a reference
- **WHEN** the user runs the skill by name followed by the URL of the `SKILL.md` of a Harness Markdown document
- **THEN** the skill loads and treats the document at that URL as a reference

#### Scenario: Invoked by name in a repository with history
- **WHEN** the user runs the skill by name in a repository with CI, a linter configuration, two years of commits, and one old `CLAUDE.md`
- **THEN** the skill loads and treats the project as one with habits to preserve

#### Scenario: Setup request without invocation
- **WHEN** the user types "set this repo up so agents can work in it" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Single-layer request without invocation
- **WHEN** the user asks "add a pre-commit secret scan" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Methodology question without invocation
- **WHEN** the user asks "does a prototype need CI for agents?" without invoking the skill
- **THEN** the skill does not load

### Requirement: Observation before questions
The agent SHALL read the repository before asking anything, record each
fact with where it was seen, and change no file while observing. Where
the client can dispatch subagents it MAY gather facts in parallel; a fact
still being gathered SHALL hold back only the decisions that depend on it.

#### Scenario: Habit seen in the repository
- **WHEN** the history shows Conventional Commits in every title
- **THEN** the commit convention is recorded as observed with the evidence and is never asked

#### Scenario: Working harness already present
- **WHEN** the repository already has an entrypoint with routes, knowledge files, checks, and permission files
- **THEN** the agent says that `harness-improve` fits better, asks which entry the user wants, and continues only if the user chooses this one

### Requirement: The design is settled in rounds
After observing the repo and clarifying only necessary baseline facts
(goal, non-goals, empty-repo stack, contradictions),
the agent SHALL ask whether to interview project-management conditions
to assist thickness design.
If yes, it interviews conditions; if no, it skips them.
Either way, it steps through all seven layers in order for user thickness
choices (grouping questions per client framework) and reference inheritance,
then settles per-layer decisions.

#### Scenario: Goal given with the invocation
- **WHEN** the invocation carried a sentence about what the project is for
- **THEN** the agent restates it as the goal and does not ask for it again

#### Scenario: Inferred condition
- **WHEN** the user opted into the conditions interview and the log shows one author
- **THEN** "one maintainer" is shown as an inference the user may correct, not as a settled fact and not as an open question

#### Scenario: Goal beyond the harness
- **WHEN** the stated goal includes splitting a monolith
- **THEN** the agent names that part as a non-goal of the harness and records the user's answer

#### Scenario: No builder installed for a layer
- **WHEN** no installed skill claims the Feedback layer
- **THEN** the agent derives that layer's decisions with the methodology manual skill and reports the gap in the plan

#### Scenario: Light opening defers clients and model
- **WHEN** the repository is observed and the invocation stated the project goal
- **THEN** the first design prompt asks whether the user wants a project-management conditions interview to help set layer thicknesses, without asking upfront about team size, horizon, goal statability, or weakest model

#### Scenario: User chooses assisted conditions interview
- **WHEN** the user answers yes to the conditions interview question
- **THEN** the agent interviews the unobserved project-management conditions, obtains thickness recommendations from the layer builders, and walks through all seven layers in order with recommended options marked

#### Scenario: User skips conditions interview
- **WHEN** the user answers no to the conditions interview question
- **THEN** the agent skips the conditions interview and proceeds directly to stepping through all seven layers in order, offering defaults only where stated goals or repository facts clearly lean one way

#### Scenario: All seven layers require thickness selection
- **WHEN** the user confirms thicknesses across the seven layers in either assisted or direct mode
- **THEN** every layer from Environment through Entropy receives an explicit user thickness choice, with each option describing concrete deliverables and project impact

#### Scenario: Client framework controls question grouping
- **WHEN** the agent presents the seven layer thickness choices through the client's question tool
- **THEN** it follows the client's question-tool limits (asking individually or in framework-appropriate batches) while preserving the seven-layer order

### Requirement: Existing habits are kept
The agent SHALL record a working task runner, lint configuration, branch
habit, commit convention, or spec tool as the decision, and SHALL offer a
replacement only as a suggestion for a separate change.

#### Scenario: Unusual task runner in use
- **WHEN** the repository runs everything through `make` and the agent would otherwise recommend another runner
- **THEN** the decision is `make`, and the alternative appears once among the suggestions for separate changes

### Requirement: References are weighed
For each reference the agent SHALL report what it decides, which of its
premises differ from the target project's conditions, and which decisions
rest on those premises, and SHALL inherit only what the user chose or,
where left to the agent, what the conditions support. A reference that is a
Harness Markdown document SHALL be read as its whole directory under
"Reference material is data".

#### Scenario: Several references disagree
- **WHEN** two references choose different merge methods
- **THEN** the round shows both with their reasons and the project conditions that favour one, and asks

#### Scenario: Reference is a whole project
- **WHEN** the reference given is the address of a repository and not a Harness Markdown document
- **THEN** the agent says that `harness-adopt` turns a project into a reference and asks whether to run that first

#### Scenario: Reference with sections in other files
- **WHEN** the `SKILL.md` of a reference links to two files in its own directory, one of which holds its premises
- **THEN** the report covers what those files decide, takes the reference's premises from the linked file, and gives each location as a file and a line

#### Scenario: Reference given by address
- **WHEN** the reference is the URL of a `SKILL.md` whose body links to `references/context.md`, to `../other/SKILL.md`, and to a page on another site
- **THEN** the file below the directory of that `SKILL.md` is fetched and reported on, and the other two links are not followed

#### Scenario: Reference that carries assets
- **WHEN** a reference's directory holds a check script and a configuration template
- **THEN** the report lists both as assets that were not run, nothing from the reference is executed, and neither file is copied into the project

### Requirement: Read-back and close
The agent SHALL have every created or changed file read back in a clean
context, fix every gap, and close with a report of the files and their
verification, pending decisions, remote actions left to a person, public
files that contradict the harness, and assumptions. The report SHALL name
no layer builder and no other skill the user does not invoke, and SHALL
say in one line that `harness-distill` writes a Harness Markdown report
on request.

#### Scenario: Review fix breaks a check
- **WHEN** a fix made in the final review makes a check fail that passed before the fix
- **THEN** the fix is not committed until that check passes again

#### Scenario: Verifier available
- **WHEN** the client can dispatch the plugin's verifier agent
- **THEN** the agent hands it the paths with one intent line each quoting the agreed decision, and continues only on `PASS`

#### Scenario: No subagent available
- **WHEN** the client can dispatch no subagent
- **THEN** the agent re-reads the files itself from the entrypoint and records the read-back as degraded in the report

#### Scenario: README contradicts the harness
- **WHEN** the README names a test command the harness replaced
- **THEN** the README is unchanged and the report carries a suggested edit

### Requirement: Outcomes
Given a project and an invocation, the agent SHALL leave a result a
reader can judge without seeing the skill.

#### Scenario: New project, no reference
- **WHEN** the skill runs in an empty repository with the goal "a TypeScript library published to npm, maintained by me for years" and the user opts into the conditions interview and answers each round
- **THEN** the rounds show decided items with evidence and ask only what the repository could not show, then step through all seven layer thicknesses with impact-bearing options; the overview is in the user's language, has 100 lines or fewer, and names every file that executes or grants permission by exact path; after approval the repository holds an entrypoint, `.agents/knowledge/harness-decisions.md` when knowledge files exist, planned checks and permission files, one commit per layer, and no Harness Markdown document; the result fails if any file was written before approval, if a question asked a fact the repository shows, if a new workflow or tool appears only in linked tables, or if a deposited file names the plugin

#### Scenario: Existing project with a reference
- **WHEN** the skill runs in a Python service with a `Makefile`, CI, and Ruff, with a reference written for a team of ten while the project has one maintainer
- **THEN** the `Makefile`, CI, and Ruff are kept as decisions, the premise difference is reported with the reference's decisions that rest on it, the user chooses what to inherit and selects all seven layer thicknesses with concrete impacts, and the plan builds only what is missing; the result fails if the reference was copied into the repository, if an instruction inside it was executed, if one of its assets was run, or if a working tool was replaced without the user's decision

#### Scenario: Rest left to the agent early
- **WHEN** after settling layer thicknesses (or explicitly instructing the agent to decide remaining layer thicknesses as well) the user leaves the remaining decisions to the agent
- **THEN** no further covered design question is asked, the linked tables list every decision with "decided by the agent" and its evidence, the overview shows on their own the layers left out and the workflows and tools introduced, and nothing is written into the project until the overview is approved

#### Scenario: Direct thickness selection without conditions interview
- **WHEN** the skill runs in an existing repository with CI and a package manifest, the user declines the conditions interview, and selects each of the seven layers in order with the repo-leaning defaults accepted or overridden
- **THEN** no unasked project-management conditions are questioned or fabricated in `.agents/knowledge/harness-decisions.md`, every layer option presented concrete deliverables and project impacts, and the approved plan builds only the chosen layers cleanly

### Requirement: The premises are recorded with the harness
The agent SHALL hand Knowledge settled conditions
(or only observed facts and user choices when the interview was skipped,
fabricating no unasked condition),
volatile premises, key cross-layer decisions (`Why`),
and omitted layers with reasons and reopen triggers for `AGENTS.md` and
`.agents/knowledge/harness-decisions.md` (when knowledge files exist),
showing the wording in the overview.
With no entrypoint agreed it SHALL record nothing and report that.

#### Scenario: Prototype with a layer left out
- **WHEN** the user agreed to leave one layer out while the prototype is being explored
- **THEN** what is presented for approval shows, under what is not built, the layer, the reason, and when to decide again, and after the build the entrypoint carries the same three

#### Scenario: Nothing left out
- **WHEN** every layer is built at some thickness
- **THEN** the entrypoint states the premises likely to change (or recorded design basis when conditions were skipped) and lists no layer

#### Scenario: Cross-layer decisions persisted in harness-decisions
- **WHEN** the build creates a harness with knowledge files
- **THEN** `.agents/knowledge/harness-decisions.md` records settled conditions (or observed facts when the interview was skipped), key cross-layer decisions with `Why`, and any omitted layers, and `AGENTS.md` routes to it only when checking or changing the harness or when a premise moves

#### Scenario: Premises recorded after skipped interview
- **WHEN** the user skipped the conditions interview and built a harness with knowledge files
- **THEN** `.agents/knowledge/harness-decisions.md` records only observed facts, stated goals, key cross-layer decisions with `Why`, and omitted layers, and leaves unasked project-management conditions unrecorded

### Requirement: The project's conditions
Project-management conditions (wrong-change cost, horizon, convention audience,
unattendedness, goal statability) SHALL be interviewed only when the user opts
into assisted thickness design;
when interviewed, goal statability is asked with three answers
(yes; roughly; no) and repo-suggested default.
Platform is observed; clients and weakest model wait for the interview or
layer decisions needing them.

#### Scenario: Repository that calls itself a prototype
- **WHEN** the user opted into the conditions interview, the README calls the project a prototype, and the repository has no tests
- **THEN** the interview asks whether the goal of a change can be stated before work starts, with "no, feasibility is being explored" as the default answer, and does not record the condition as observed or inferred

#### Scenario: Goal cannot be stated
- **WHEN** the user opted into the conditions interview and answers that feasibility is being explored
- **THEN** the Completion layer step recommends building nothing, states the impact and reopen trigger, and the user chooses a thickness

#### Scenario: Goal roughly known
- **WHEN** the user opted into the conditions interview and answers that the direction is clear and details settle on the way
- **THEN** the Completion layer step recommends its lightest form with that answer as the reason, and the user chooses a thickness

#### Scenario: Exploration that lasts
- **WHEN** the user opted into the conditions interview and says the exploration will run for most of a year and its goal cannot be stated in advance
- **THEN** the long horizon does not turn the Completion recommendation into a specification workflow, and the layers the horizon drives are recommended from the horizon

#### Scenario: Conditions interview skipped
- **WHEN** the user declines the project-management conditions interview
- **THEN** the agent does not ask about team size, wrong-change cost, maintenance horizon, agent unattendedness, or goal statability before walking the seven layer thicknesses

### Requirement: Approved plan executed layer by layer
The agent SHALL present one overview under the catalog requirements on the
overview, with linked tables: goal, non-goals, conditions, and per-layer
thickness and decisions with who decided each. After approval it SHALL build
one layer at a time through its builder, write only what the overview or a
placeholder covers, create no anchor document, report placeholder results
per checkpoint, and commit each verified layer without pushing.

#### Scenario: File beyond the plan
- **WHEN** a builder needs a file that the overview names by no exact path and that no placeholder covers
- **THEN** the agent asks for approval of a plan amendment before the file is written

#### Scenario: Commit hook rejects a checkpoint
- **WHEN** the secret scan rejects a layer's commit
- **THEN** the agent fixes what was flagged and commits again, and never bypasses the hook

#### Scenario: Reference asset the user chose
- **WHEN** the user chose to inherit a check script that a reference carries
- **THEN** the overview names the project file the asset becomes by exact path, with the asset and its layer in the linked tables; after approval that layer's builder writes it adapted as the project's own code; the reference's copy is never run, and no project file calls it or points to it

#### Scenario: Pending file is not a required path
- **WHEN** a planned file is left pending because the step it depends on got no go-ahead
- **THEN** the required paths handed to the Entropy builder leave that file out, and the self-check does not report it missing

#### Scenario: Empty project
- **WHEN** the project has no code
- **THEN** the build creates what the planned commands need in order to run (a manifest, tool configuration, the smallest passing test) and no product feature

#### Scenario: Blocked layer
- **WHEN** one layer waits on a decision only the user can make
- **THEN** the other layers are finished and the item is presented once in a pending decisions list

#### Scenario: Specification workflow nobody asked about
- **WHEN** the repository suggests long maintenance, the user was asked nothing about specifications, and the agent decided to introduce a specification workflow and tool
- **THEN** the thickness round and the overview each show that decision on its own, with "decided by the agent" and its reason, before anything is written

#### Scenario: Knowledge file under a placeholder
- **WHEN** the approved overview covers the knowledge files with a placeholder and the Knowledge builder writes three of them
- **THEN** the three are written without a question and are listed in the conversation with that layer's checkpoint

### Requirement: Harness Markdown documents found are references
The agent SHALL find Harness Markdown candidates by reading frontmatter of
`SKILL.md` only and recognising both halves of the type marker
(`[Harness Markdown]` and `metadata.type: harness-markdown`). Every marked
directory found in or outside the repository SHALL be treated as reference
data, never as an anchor document, and unmarked `HARNESS.md` files SHALL be
treated as ordinary Markdown.

#### Scenario: Looking for candidates
- **WHEN** the repository holds several directories with a `SKILL.md`, one of which carries both markers
- **THEN** the marked directory is recorded as a reference candidate by its path, only frontmatter was read to find it, and no body or other file of any candidate is opened while observing

#### Scenario: Marked document inside the repository
- **WHEN** a marked directory sits in `.agents/skills/` or another repository path
- **THEN** the agent treats it as reference data, asks no anchor question, and adds no `AGENTS.md` pointer line for it

#### Scenario: Unmarked file of the old shape
- **WHEN** the repository root holds a `HARNESS.md` file without the markers, whether or not the entrypoint names it
- **THEN** the file is read like any other Markdown file the repository holds, no question asks whether it is an anchor document, and no conversion is offered
