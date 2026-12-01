# Spec Delta

## ADDED Requirements

### Requirement: Whether the goal can be stated is a condition
Among the project's conditions the agent SHALL hold whether the goal of
a change can be stated before work starts. It SHALL take the value from
the project's recorded premises where there is one and confirm it when
the invocation or the repository suggests it moved; otherwise it SHALL
ask it in the first decision round and SHALL NOT infer it.

#### Scenario: Recorded as exploratory, now a product
- **WHEN** the record says feasibility is being explored and the user invokes the skill with "we are keeping this and building it out"
- **THEN** the agent confirms that the goal of a change can now be stated, and proposes deciding the Completion layer again

#### Scenario: No record
- **WHEN** the project records no premises
- **THEN** the first round asks the condition, with what the repository suggests as the default answer
