# Spec Delta

## MODIFIED Requirements

### Requirement: Behavior: Adoption and level are recommended, never decided
Asked whether or at which level a project adopts spec-driven development, the agent SHALL recommend one answer with the fact that selects it and the alternative in one sentence, SHALL wait for the user's choice, and SHALL route recording the choice to the skill that owns the Completion layer by role. Where the goal of the work can be stated before it starts, it SHALL recommend spec-anchored when the project is maintained past one release and spec-first otherwise, and SHALL NOT answer that specs are not worth it.

#### Scenario: Short-lived prototype
- **WHEN** the user asks whether writing specs first is worth it for a prototype to be thrown away in two weeks
- **THEN** the agent recommends spec-first at the lightest carrier, names the two-week horizon as the selecting fact, names spec-anchored as the alternative, and asks before treating either as decided

#### Scenario: Long-lived library
- **WHEN** the user says the library will be maintained for years and asks how strictly to adopt the discipline
- **THEN** the agent recommends spec-anchored with the horizon as its reason, and when the user agrees describes the layer builder that records the rule rather than editing the project's knowledge files itself

#### Scenario: User declines the recorded rule
- **WHEN** the user chooses a level but declines to have it recorded in the project
- **THEN** the agent runs the current change at the chosen level and lists the unrecorded rule in the pending decisions list

#### Scenario: Small change with a statable goal
- **WHEN** the user says a specification is not worth it for a small change whose result they can describe
- **THEN** the agent does not agree that it is not worth it, and offers the lightest carrier: a few lines approved in the conversation

## ADDED Requirements

### Requirement: Behavior: Work whose goal cannot be stated first
Where the user says, or the project's recorded premises say, that the goal of the work cannot be stated before it starts, the agent SHALL recommend not adopting specifications now, give that reason, and name when to reconsider: the result is kept, or the goal can be stated. It SHALL NOT insist on a specification before code there, and SHALL NOT treat code written this way as unapproved work to be redone.

#### Scenario: Asked in an exploratory project
- **WHEN** the user asks whether to write specs first for a prototype whose purpose is to find out what is feasible
- **THEN** the agent recommends not adopting specifications now, says that a specification of an unknown goal would be a guess, names keeping the prototype or being able to state the goal as the points to reconsider, and waits for the user's choice

#### Scenario: Code requested in an exploratory project
- **WHEN** the project's entrypoint records that feasibility is being explored and the user says "just start coding, we'll see what works"
- **THEN** the agent starts, and does not say that the specification comes first

#### Scenario: Prototype is kept
- **WHEN** the user says the prototype worked and will now be built out and maintained
- **THEN** the agent says the premise has changed, recommends a level for the work from here on, and brings the existing code in without backfilling specifications for it
