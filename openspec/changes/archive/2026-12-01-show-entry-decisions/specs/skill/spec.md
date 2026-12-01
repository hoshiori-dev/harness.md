# Spec Delta

## MODIFIED Requirements

### Requirement: Entries decide in rounds
An entry SHALL settle its open decisions in rounds, each taking the
decisions whose prerequisites are settled. It finds facts itself. Where
facts in the repository, what the user said, or established practice point
clearly one way, it decides and records that evidence; it asks the rest
together, recommended option first with its reason, and no default stands
in for a question. After the answers it SHALL show what it decided and
what the user answered, and offer: change a decision, continue, or leave
the rest to the agent.

#### Scenario: Decision the repository settles
- **WHEN** the repository has a `justfile` whose recipes run the tests and the linter
- **THEN** the round shows "task runner: just, because the justfile defines the check recipes" as decided, and no question asks which task runner to use

#### Scenario: Decision without a better option
- **WHEN** nothing in the repository shows whether agents will run unattended
- **THEN** the round asks it, with a recommended answer and the layers each answer makes thicker or thinner

#### Scenario: Fact asked of nobody
- **WHEN** a decision depends on which hosting platform the remote points at
- **THEN** the agent reads the remote and never asks the user for it

#### Scenario: Round closes
- **WHEN** the user has answered a round's questions
- **THEN** the agent shows the decisions it made with their evidence and the user's answers, and asks whether to change one, continue to the next round, or leave the rest to the agent

#### Scenario: User changes a shown decision
- **WHEN** the round showed "secret scanner: keep the one in the pre-commit configuration" and the user says to replace it
- **THEN** the agent adopts the change, says once if the evidence speaks against it, and reopens the decisions that depended on the old one

#### Scenario: Rest left to the agent
- **WHEN** the user chooses to leave the remaining decisions to the agent
- **THEN** the agent asks no further design question, decides the rest on its own judgement, and lists every such decision, marked as decided by the agent, in what it presents for approval

#### Scenario: Dependent question held back
- **WHEN** which checks run in CI depends on a thickness the user has not yet confirmed
- **THEN** the CI question is not asked in the same round as the thickness

#### Scenario: Evidence points no way
- **WHEN** the project's conditions match none of the conditions that select a thickness for a layer, and the user has not left the rest to the agent
- **THEN** the round asks which thickness the layer gets, with a recommended option and its reason, and no fallback thickness is shown as decided

#### Scenario: Established practice as evidence
- **WHEN** the project publishes a package and nothing in the repository scans commits for secrets
- **THEN** the round shows a secret scan before commit as decided, names the practice as its evidence, and the user can change it when the round closes

### Requirement: Plan approval before any write
An entry SHALL create or change nothing in the target project before the
user approved what it presented: everything to be created, changed, or
deleted, named by exact path or covered by a bounded placeholder, with
every decision behind it available, whoever made it.
Publishing, a remote setting, a deletion, and a wider agent permission
SHALL each need the user's decision when that step is reached,
including when the remaining decisions were left to the agent.

#### Scenario: Decisions left to the agent, then a push
- **WHEN** the user left the remaining decisions to the agent and the approved plan includes syncing labels to the remote
- **THEN** the sync is shown as a dry run and applied only after the user's go-ahead at that step

#### Scenario: Plan rejected
- **WHEN** the user rejects the plan
- **THEN** no file has changed and the agent summarises the decisions so far so the work can resume

## ADDED Requirements

### Requirement: Decisions that change the user's work are shown on their own
A decision to leave a layer out, to introduce a workflow the project does
not have, or to introduce a tool it does not have SHALL be shown on its
own wherever an entry shows decisions for confirmation or approval, with
who decided it and a short reason, and SHALL NOT appear only in the full
decision tables. A builder SHALL mark each such decision it returns.
Keeping what the project already uses is not such a decision.

#### Scenario: Workflow the agent decided
- **WHEN** the agent decided on the evidence that changes are agreed in a written specification before code, in a project that has no such step
- **THEN** the thickness round and the overview each show that decision on its own, say that the agent decided it, and give the reason in one sentence

#### Scenario: Tool already in use
- **WHEN** the project already runs its checks through a commit hook framework and the decision is to keep it
- **THEN** the decision is not shown on its own and appears with the other decisions the repository settled

#### Scenario: Builder returns a marked decision
- **WHEN** a builder in decide mode returns a decision that introduces a tool the project does not have
- **THEN** the hand back marks that decision as one that introduces a tool, whether it is settled or open

#### Scenario: Layer left out by the agent
- **WHEN** the user left the remaining decisions to the agent and the agent decides to build nothing for one layer
- **THEN** the overview names that layer under what is not built, with the reason and that the agent decided it

### Requirement: The thickness round says what is built
When an entry shows proposed thicknesses, each layer's row SHALL say what
that thickness concretely is in this project and give a short reason, and
a row that leaves a layer out or introduces a workflow or a tool SHALL be
marked as such.

#### Scenario: Row for a layer that gains a workflow
- **WHEN** the proposed thickness for the Completion layer means a specification contract and a specification tool the project does not have
- **THEN** the row names the contract file and the tool, gives the reason in one sentence, and carries the mark for a new workflow and a new tool

#### Scenario: Row for an unchanged layer
- **WHEN** a layer keeps what the project already has
- **THEN** the row says what exists and that it stays, with no mark

### Requirement: The overview before approval
Before approval an entry that builds or changes a harness SHALL show an
overview in the conversation, or as the plan itself where the client has
a plan mode, in the language the user writes in, whatever language the
built files use. It SHALL be organised by effect on the user: the
premises; how work goes from now on; what is not built; what the
repository gains; what the user handles separately; links to detailed
material. Important information on another topic MAY get its own heading.

#### Scenario: User and project languages differ
- **WHEN** the user writes in Chinese and the project's files are in English
- **THEN** the overview is in Chinese, and the files it names are planned in English

#### Scenario: Topic outside the six parts
- **WHEN** the work migrates a running specification tool and the migration order matters to the user
- **THEN** the overview carries a short heading of its own for the migration

#### Scenario: Client with a plan mode
- **WHEN** the entry runs in a client's plan mode
- **THEN** the plan the client shows for approval is the overview, and no second summary precedes it

#### Scenario: Nothing to handle separately
- **WHEN** the work installs nothing, asks nothing during the build, and leaves no setting to a person
- **THEN** that part says so in one line instead of being dropped

### Requirement: Overview length
The overview SHALL aim at 80 lines or fewer and MAY reach 100. To stay
there the entry SHALL first collapse the file tree to upper directories,
then move the decisions the repository settled into the full tables behind
one summary sentence, and SHALL never shorten the decisions shown on their
own. An overview still longer than 100 lines SHALL end with one sentence
saying why.

#### Scenario: Ordinary project
- **WHEN** the work touches all seven layers of a single-package repository
- **THEN** the overview has 100 lines or fewer

#### Scenario: Repository with parts treated separately
- **WHEN** a monorepo has three parts whose layers are decided separately and the overview cannot name them in 100 lines
- **THEN** the file tree is collapsed to directories, the kept conventions are one sentence pointing at the full tables, every decision shown on its own is still present, and the last line says why the overview is long

### Requirement: What the repository gains is a grouped tree
The overview SHALL show the files grouped by when each takes effect (for
example read at every start, read on demand, run automatically), as a tree
inside each group, each entry marked new, changed, or deleted with a
phrase on what it is. Where a detail is known only during the build, the
tree SHALL stop at a directory or carry a placeholder that names the
directory, the kind of file, and the agreed decision it serves.

#### Scenario: Knowledge files not yet known
- **WHEN** the number and names of the knowledge files depend on what the build finds
- **THEN** the tree shows the knowledge directory with one placeholder entry naming the kind of file and the decisions they serve, and lists no invented file name

#### Scenario: Flat list
- **WHEN** the work creates an entrypoint, two hook configurations, and a permission file
- **THEN** the entrypoint, the hook configurations, and the permission file appear under different group headings, and the files are not given as one undivided list of paths

### Requirement: What is always named exactly
A file that executes (a script, a hook, a CI step, a task-runner recipe),
a file that grants permission, an existing file to change or delete,
a command that installs or downloads, and the file of a decision shown on
its own SHALL each appear in the overview by exact path or exact command
and never behind a placeholder. Its content MAY be settled during the build.

#### Scenario: Script whose name is not settled
- **WHEN** a builder plans a self-check script and has not settled its file name
- **THEN** the name is settled before the overview is shown, and the overview names the script's path

#### Scenario: Install command
- **WHEN** the work needs a tool installed
- **THEN** the overview gives the exact command and where the package comes from

### Requirement: Detailed material is linked from the overview
The full decision tables, each decision with who decided it, SHALL be
written to a temporary location outside the project, the client's own
when the client offers one and the system's otherwise, and linked from
the overview by complete path; the overview MAY mention an item of them
that is unusual or important. Where no such file can be written, the
overview SHALL say that the tables and drafts are available on request
and list them, and the entry SHALL show the one the user names.

#### Scenario: Tables written outside the project
- **WHEN** the overview is shown
- **THEN** `git status` in the project shows no new file, and the overview gives the complete path of the decision tables

#### Scenario: No temporary file can be written
- **WHEN** the client lets the agent write nowhere before approval
- **THEN** the overview lists the decision tables and each draft as available on request, and the agent shows in the conversation the one the user names

### Requirement: Drafts of key files
An entry SHALL write a draft of the entrypoint, and of the instruction
file of each new workflow shown on its own, to the same temporary
location and link it from the overview; other drafts are listed as
available on request. A draft SHALL be in the user's language, say so,
and name the language of the finished file; a long draft, or one that
depends on what the build finds, MAY show only its key parts, with
placeholders.

#### Scenario: Draft in another language than the file
- **WHEN** the user writes in Japanese and the entrypoint will be written in English
- **THEN** the draft is in Japanese and its first line says that it is a draft in Japanese and that the finished file will be in English

#### Scenario: Draft that depends on the build
- **WHEN** the entrypoint's routing table depends on knowledge files a placeholder covers
- **THEN** the draft shows the always-applicable rules in full and a placeholder where the routing rows will be

#### Scenario: Draft not made by default
- **WHEN** the work also writes a permission file
- **THEN** no draft of it is written unasked, and the overview lists it as available on request

### Requirement: Placeholders bound the approval
Approving the overview SHALL authorise what its placeholders describe.
When a layer is built, the entry SHALL list in the conversation what each
of its placeholders became, with that layer's checkpoint, and SHALL
revert the checkpoint when the user says so. A file outside a
placeholder's directory, kind of file, or decision SHALL be a plan
amendment that needs approval before it is written.

#### Scenario: File covered by a placeholder
- **WHEN** the overview's placeholder covers knowledge files for the agreed decisions and the builder writes one more knowledge file for one of those decisions
- **THEN** the file is written without a question and is listed with the layer's checkpoint

#### Scenario: File outside a placeholder
- **WHEN** the builder needs a CI step that the overview names nowhere
- **THEN** the agent asks for approval of a plan amendment before the step is written

#### Scenario: User rejects what a placeholder became
- **WHEN** the user, shown the files of a layer, says one should not exist
- **THEN** the layer's checkpoint is reverted or amended as the user says, and later layers are built from the corrected state
