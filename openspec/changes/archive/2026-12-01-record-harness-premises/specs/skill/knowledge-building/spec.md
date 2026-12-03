# Spec Delta

## ADDED Requirements

### Requirement: Build deposits the premises record
In build mode, when the handover carries the project's conditions and the
layers left out, the agent SHALL write the premises record under the
catalog requirement "A harness records its premises": the premises likely
to change and the layers left out in the entrypoint, within its budget,
and the full conditions in a knowledge file behind a routing row where
the agreed shape has knowledge files. It SHALL name no thickness word
and nothing of the plugin.

#### Scenario: Handover with one layer left out
- **WHEN** the handover says one maintainer, every session watched, and the Completion layer left out because feasibility is being explored
- **THEN** the entrypoint states the two premises, says that agreeing a change in writing before work was left out and why, says to decide again when the prototype is kept or its goal can be stated, and tells the agent to say so first when one of these stops holding

#### Scenario: Budget reached
- **WHEN** the record would take the entrypoint past its agreed budget
- **THEN** the premises likely to change and the layers left out stay in the entrypoint, routable content moves behind a row, and an overrun that remains is reported as a deviation

#### Scenario: Handover without conditions
- **WHEN** the skill is run directly to split an existing entrypoint and no conditions were settled
- **THEN** no premises record is invented, and the hand back says that none was written and why

### Requirement: Audit reads the premises record
In audit mode the agent SHALL compare each recorded premise and each
recorded omission with what the repository shows, and SHALL report one
that no longer holds as a finding with its evidence, proposing that the
design be decided again. A harness with no record SHALL get one finding
of class missing, at low severity.

#### Scenario: Recorded premise contradicted by the history
- **WHEN** the record says one maintainer and the last three months of history show four authors
- **THEN** the audit reports the premise as stale with the history as evidence and proposes deciding the affected layers again

#### Scenario: Harness built before the record existed
- **WHEN** the entrypoint states no premises
- **THEN** the audit reports the missing record once, at low severity, and no other finding depends on it
