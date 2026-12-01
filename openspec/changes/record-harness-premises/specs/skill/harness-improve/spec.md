# Spec Delta

## ADDED Requirements

### Requirement: Recorded premises are compared with today
Where the project records its harness's premises, the agent SHALL compare
each with the conditions as the repository shows them today and report
one that no longer holds as a finding, with the layers whose decisions
rested on it. When the work changes a premise or a layer left out, the
plan SHALL bring the record up to date; when the project has an
entrypoint and no record, the plan SHALL propose adding one.

#### Scenario: Prototype that was kept
- **WHEN** the record says the project is exploring feasibility and one layer was left out for that reason, and the user invokes the skill saying the prototype is now the product
- **THEN** the report names the premise as no longer holding, the rounds decide that layer again, and the approved plan rewrites the record

#### Scenario: Record agrees with the repository
- **WHEN** every recorded premise still holds
- **THEN** the report says so in one line and no finding is raised on the record

#### Scenario: Harness without a record
- **WHEN** the entrypoint states no premises
- **THEN** the conditions are settled as before, and the plan proposes the record among its changes
