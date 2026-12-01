# Spec Delta

## ADDED Requirements

### Requirement: Behavior: The premises record is kept with the harness
Where the project records its harness's premises and the agreed decisions
include a periodic routine, the routine the agent deposits SHALL ask
whether each recorded premise and each recorded omission still holds, and
a self-check it deposits SHALL fail when the entrypoint routes to a
conditions file that is missing. With no routine agreed the agent SHALL
add nothing for the record.

#### Scenario: Routine with a record
- **WHEN** build mode deposits a dated reclamation routine in a project whose entrypoint records two premises and one layer left out
- **THEN** the routine lists the three as questions to answer on each run

#### Scenario: Conditions file removed
- **WHEN** the entrypoint routes to the conditions file and the file was deleted
- **THEN** the deposited self-check fails naming the route and the missing file

#### Scenario: No routine agreed
- **WHEN** the agreed thickness leaves no routine and no self-check
- **THEN** build mode writes nothing about the record
