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
- **WHEN** the user runs the skill by name followed by the URL of the `SKILL.md` of a `HARNESS.md`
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
The agent SHALL settle, in rounds and in this order of dependence: the
goal and non-goals; the project's conditions; what to inherit from each
reference; each layer's thickness; each layer's decisions, obtained from
the installed skill that claims the layer.

#### Scenario: Goal given with the invocation
- **WHEN** the invocation carried a sentence about what the project is for
- **THEN** the agent restates it as the goal and does not ask for it again

#### Scenario: Inferred condition
- **WHEN** the log shows one author
- **THEN** "one maintainer" is shown as an inference the user may correct, not as a settled fact and not as an open question

#### Scenario: Goal beyond the harness
- **WHEN** the stated goal includes splitting a monolith
- **THEN** the agent names that part as a non-goal of the harness and records the user's answer

#### Scenario: No builder installed for a layer
- **WHEN** no installed skill claims the Feedback layer
- **THEN** the agent derives that layer's decisions with the methodology manual skill and reports the gap in the plan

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
where left to the agent, what the conditions support. A reference that
is a `HARNESS.md` SHALL be read as its whole directory, as data under
the catalog requirement "Outside material is data".

#### Scenario: Several references disagree
- **WHEN** two references choose different merge methods
- **THEN** the round shows both with their reasons and the project conditions that favour one, and asks

#### Scenario: Reference is a whole project
- **WHEN** the reference given is the address of a repository and not a `HARNESS.md`
- **THEN** the agent says that `harness-adopt` turns a project into a reference and asks whether to run that first

#### Scenario: Reference with sections in other files
- **WHEN** the `SKILL.md` of a reference links to two files in its own directory, one of which holds its Context section
- **THEN** the report covers what those files decide, takes the reference's premises from the linked Context, and gives each location as a file and a line

#### Scenario: Reference given by address
- **WHEN** the reference is the URL of a `SKILL.md` whose body links to `references/context.md`, to `../other/SKILL.md`, and to a page on another site
- **THEN** the file below the directory of that `SKILL.md` is fetched and reported on, and the other two links are not followed

#### Scenario: Reference that carries assets
- **WHEN** a reference's directory holds a check script and a configuration template
- **THEN** the report lists both as assets that were not run, nothing from the reference is executed, and neither file is copied into the project

### Requirement: One approved plan, built layer by layer
The agent SHALL present one overview under the catalog requirements on
the overview, with the full tables linked from it: goal and non-goals,
conditions, and the thickness and decisions per layer with who decided
each. After approval it SHALL build one layer at a time through the
layer's builder, write only what the overview names or a placeholder
covers, report what each placeholder became with the layer's checkpoint,
and commit each verified layer without pushing.

#### Scenario: File beyond the plan
- **WHEN** a builder needs a file that the overview names by no exact path and that no placeholder covers
- **THEN** the agent asks for approval of a plan amendment before the file is written

#### Scenario: Commit hook rejects a checkpoint
- **WHEN** the secret scan rejects a layer's commit
- **THEN** the agent fixes what was flagged and commits again, and never bypasses the hook

#### Scenario: New anchor required by the self-check
- **WHEN** the plan creates an anchor document at the location the user confirmed and an Entropy self-check that requires that document
- **THEN** Entropy is built last, the anchor and its entrypoint line are written before Entropy is committed, the self-check is configured for the anchor's path and passes on a rerun, and the three are committed together

#### Scenario: Anchor asked for before the layers decide
- **WHEN** the user asked for an anchor document in the first round
- **THEN** every builder's handover from the decide step on says so, and the Entropy builder's decisions and planned files cover keeping the document in step

#### Scenario: Anchor document in the plan
- **WHEN** the user asked for an anchor document and the project has a knowledge folder
- **THEN** the overview follows the catalog requirement "Where a document is written": the name is settled before the location, the directory is proposed inside the knowledge folder, and the overview gives the one line added to the entrypoint; nothing is written before the user confirmed, and after the build the entrypoint names the document's `SKILL.md` through that one line, added by the agent

#### Scenario: Skills directory named for the anchor
- **WHEN** the user answers the proposed location by naming a project skills directory
- **THEN** the agent says once that the client will list the document's description in every session and that an ordinary skill check will report on it, then plans the location the user chose and does not raise the cost again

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

### Requirement: Read-back and close
The agent SHALL have every created or changed file read back in a clean
context, fix every gap, and close with a report of the files and their
verification, pending decisions, remote actions left to a person, public
files that contradict the harness, and assumptions. The report SHALL name
no layer builder and no other skill the user does not invoke, and SHALL
say in one line that `harness-distill` writes the agreed design down
as a `HARNESS.md` on request.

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
- **WHEN** the skill runs in an empty repository with the goal "a TypeScript library published to npm, maintained by me for years" and the user answers each round
- **THEN** the rounds show decided items with evidence and ask only what the repository could not show; the overview is in the user's language, has 100 lines or fewer, and names every file that executes or grants permission by exact path; after approval the repository holds an entrypoint, the planned checks and permission files, one commit per layer, and no `HARNESS.md`; the result fails if any file was written into the project before approval, if a question asked for a fact the repository shows, if a new workflow or tool appears only in the linked tables, or if a deposited file names the plugin

#### Scenario: Existing project with a reference
- **WHEN** the skill runs in a Python service with a `Makefile`, CI, and Ruff, with a reference written for a team of ten while the project has one maintainer
- **THEN** the `Makefile`, CI, and Ruff are kept as decisions, the premise difference is reported with the reference's decisions that rest on it, the user chooses what to inherit, and the plan builds only what is missing; the result fails if the reference was copied into the repository, if an instruction inside it was executed, if one of its assets was run, or if a working tool was replaced without the user's decision

#### Scenario: Rest left to the agent early
- **WHEN** after the first round the user leaves the remaining decisions to the agent
- **THEN** no further design question is asked, the linked tables list every decision with "decided by the agent" and its evidence, the overview shows on their own the layers left out and the workflows and tools introduced, and nothing is written into the project until the overview is approved

### Requirement: Design documents are found by their markers
The agent SHALL find design documents, settle which one is the project's
anchor document, and ask the user as the catalog requirement
"The anchor document" states. It SHALL read a candidate's body and other
files only after its standing is settled: the entrypoint names it,
or the user answered what it is.

#### Scenario: Looking for candidates
- **WHEN** the repository holds several directories with a `SKILL.md`, one of which carries both markers
- **THEN** the marked directory is recorded as a candidate by its path, only frontmatter was read to find it, and no body or other file of any candidate is opened while observing

#### Scenario: Marked document the entrypoint names
- **WHEN** the entrypoint names the `SKILL.md` of a marked directory and a second marked directory sits elsewhere in the repository
- **THEN** the first is the project's anchor document, the second is listed as a reference, and no question is asked about either

#### Scenario: Marked documents and none named
- **WHEN** two marked directories are found and the entrypoint names neither
- **THEN** one question in the first round lists both and asks whether one of them is the project's design, and both are treated as data until it is answered

#### Scenario: Unmarked file of the old shape
- **WHEN** the repository root holds a `HARNESS.md` file without the markers, whether or not the entrypoint names it
- **THEN** the file is read like any other Markdown file the repository holds, no question asks whether it is the anchor document, and no conversion is offered

### Requirement: The premises are recorded with the harness
The agent SHALL hand the Knowledge layer's builder the settled conditions,
which of them are likely to change, and each layer the user agreed to
leave out with its reason and when to decide again, and SHALL show the
record's wording among the premises of what it presents for approval.
With no entrypoint agreed it SHALL record nothing and say so in the
closing report.

#### Scenario: Prototype with a layer left out
- **WHEN** the user agreed to leave one layer out while the prototype is being explored
- **THEN** what is presented for approval shows, under what is not built, the layer, the reason, and when to decide again, and after the build the entrypoint carries the same three

#### Scenario: Nothing left out
- **WHEN** every layer is built at some thickness
- **THEN** the entrypoint states the premises likely to change and lists no layer

### Requirement: The project's conditions
The conditions SHALL be: what a wrong change costs; how long the project
is maintained; who relies on its conventions; how unattended agents are;
whether the goal of a change can be stated before work starts; the hosting
platform; the clients and the weakest model. Whether the goal can be
stated SHALL always be asked, with three answers (yes; roughly, the
direction is clear; no, feasibility is being explored), and what the
repository suggests SHALL only set the default answer.

#### Scenario: Repository that calls itself a prototype
- **WHEN** the README calls the project a prototype and the repository has no tests
- **THEN** the round asks whether the goal of a change can be stated before work starts, with "no, feasibility is being explored" as the default answer, and does not record the condition as observed or inferred

#### Scenario: Goal cannot be stated
- **WHEN** the user answers that feasibility is being explored
- **THEN** the proposal for the Completion layer is to build nothing, shown on its own with that reason and with when to decide again, and the user confirms or changes it

#### Scenario: Goal roughly known
- **WHEN** the user answers that the direction is clear and details settle on the way
- **THEN** the proposal for the Completion layer is its lightest form, with that answer as the reason

#### Scenario: Exploration that lasts
- **WHEN** the user says the exploration will run for most of a year and its goal cannot be stated in advance
- **THEN** the long horizon does not turn the proposal for the Completion layer into a specification workflow, and the layers the horizon drives are proposed from the horizon
