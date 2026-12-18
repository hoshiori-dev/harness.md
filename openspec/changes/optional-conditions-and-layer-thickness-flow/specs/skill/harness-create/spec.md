## MODIFIED Requirements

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
