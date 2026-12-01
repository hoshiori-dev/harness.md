# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
