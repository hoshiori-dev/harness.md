## MODIFIED Requirements

### Requirement: Entries decide in rounds
An entry SHALL settle open decisions in rounds over settled parents,
finding facts itself, deciding clear evidence with reasons,
and asking the rest together with a recommended option first.
After answers it SHALL show decisions and answers,
and offer to change a decision, continue,
or delegate remaining non-thickness decisions;
layer thicknesses are delegated only on explicit user instruction.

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
- **THEN** the agent shows the decisions it made with their evidence and the user's answers, and asks whether to change one, continue to the next round, or leave remaining non-thickness decisions to the agent

#### Scenario: User changes a shown decision
- **WHEN** the round showed "secret scanner: keep the one in the pre-commit configuration" and the user says to replace it
- **THEN** the agent adopts the change, says once if the evidence speaks against it, and reopens the decisions that depended on the old one

#### Scenario: Rest left to the agent
- **WHEN** the user chooses to leave remaining non-thickness decisions to the agent after layer thicknesses are settled, or explicitly instructs the agent to decide remaining thicknesses too
- **THEN** the agent asks no further covered design question, decides the delegated scope on its own judgement, and lists every such decision, marked as decided by the agent, in what it presents for approval

#### Scenario: Dependent question held back
- **WHEN** which checks run in CI depends on a thickness the user has not yet confirmed
- **THEN** the CI question is not asked in the same round as the thickness

#### Scenario: Evidence points no way
- **WHEN** the project's conditions match none of the conditions that select a thickness for a layer, and the user has not delegated layer thicknesses
- **THEN** the round asks which thickness the layer gets, with concrete project impacts for each option and a recommended option when goals or repository evidence lean one way, and no fallback thickness is shown as decided

#### Scenario: Established practice as evidence
- **WHEN** the project publishes a package and nothing in the repository scans commits for secrets
- **THEN** the round shows a secret scan before commit as decided, names the practice as its evidence, and the user can change it when the round closes

### Requirement: Thickness per layer
An entry designing or changing a harness SHALL obtain an explicit user
thickness choice (omitted, light, medium, or thick) for each touched layer
in order before that layer's other decisions, never skipped or delegated
without explicit user instruction.
It SHALL define the four words where shown,
state each option's concrete project impact,
and NOT write them into target files or Harness Markdown without definitions.

#### Scenario: Thickness prunes decisions
- **WHEN** the user confirms the Entropy layer as omitted
- **THEN** no later round holds a decision of that layer

#### Scenario: Project label offered as a thickness
- **WHEN** the user says "it's a research repo, keep everything light"
- **THEN** the agent treats the label as evidence, steps through the affected layers with concrete project impacts, and asks what a wrong change to the data costs before accepting light for the layers that guard it

#### Scenario: Thickness options state concrete project impact
- **WHEN** an entry presents thickness options for a layer
- **THEN** each option names the concrete deliverables and states what choosing it changes for the project (protection gained, workflow or maintenance cost added, or risk left open) rather than giving a bare level label

#### Scenario: Thickness not delegated without explicit instruction
- **WHEN** the user accepted "leave the rest to the agent" during an earlier non-thickness round or only asked to continue
- **THEN** the entry still obtains explicit user thickness choices for every touched layer in order unless the user explicitly instructed it to choose layer thicknesses

### Requirement: The thickness round says what is built
When presenting thickness choices for a touched layer,
the entry SHALL state what exists now,
describe each option's concrete files, tools, and project impact
(protection, workflow or maintenance overhead, or remaining risk),
mark options omitting a layer or adding a workflow or tool,
and mark a recommended option when conditions, stated goals,
or repository evidence clearly lean one way.

#### Scenario: Row for a layer that gains a workflow
- **WHEN** a thickness option for the Completion layer means a specification contract and a specification tool the project does not have
- **THEN** the option names the contract file and the tool, states the workflow impact in one concise sentence, and carries the mark for a new workflow and a new tool

#### Scenario: Row for an unchanged layer
- **WHEN** a layer option keeps what the project already has
- **THEN** the option says what exists and that it stays, states that no new overhead is added, and carries no mark

#### Scenario: Default offered from repo and goal without interview
- **WHEN** the user skipped the project-management conditions interview, and repository evidence (such as a publish script or existing CI) or the stated goal clearly leans toward a thickness for a layer
- **THEN** that layer's thickness options still mark a recommended default with its reason alongside the concrete impacts of all options
