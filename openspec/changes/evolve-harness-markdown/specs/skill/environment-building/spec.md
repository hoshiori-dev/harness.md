# Spec Delta

## MODIFIED Requirements

### Requirement: Audit reports both directions
In audit mode the agent SHALL compare the project with its recorded premises and decisions when present, and otherwise with what the project's conditions call for; SHALL report exposures and tools present in the project that nothing accounts for; and SHALL give each finding a class, a severity, evidence, the source of truth, and a proposed disposition.

#### Scenario: Unlisted credential mount
- **WHEN** the container mounts `~/.aws` and no decision or document accounts for a cloud credential
- **THEN** the audit reports a high-severity finding with the configuration line as evidence and proposes cutting the mount or accepting it by an explicit decision

#### Scenario: No section to compare with
- **WHEN** the handover asks for an audit of a project with no recorded premises or decisions
- **THEN** the agent compares the project with what its conditions call for and marks each finding as having no recorded design to compare with

### Requirement: Describe states what exists
In describe mode the agent SHALL return clear causal prose for Harness Markdown describing the environment the project has today without requiring fixed English H2 headings, SHALL mark inferred intent as inferred, and SHALL NOT replace an observed practice with a recommendation or record an observed exposure as a decision.

#### Scenario: Mounted Docker socket
- **WHEN** the project's container mounts the host Docker socket and no document explains it
- **THEN** the description states the socket is mounted, that it gives host root, and that no decision about it is recorded

## ADDED Requirements

### Requirement: Build mode alone writes
The agent SHALL work in the mode the handover names (decide, describe, build, audit), or the mode it infers from a direct request, and SHALL create or change files in the target project only in build mode. In the other modes the project SHALL be unchanged when the agent hands back.

#### Scenario: Decide mode
- **WHEN** an entry hands over the Environment layer in decide mode
- **THEN** the agent returns a recommended thickness and the layer's decisions, and no file in the project has changed

#### Scenario: Audit mode
- **WHEN** an entry asks for an audit of the layer
- **THEN** the agent returns findings only and no file in the project has changed

#### Scenario: Direct request
- **WHEN** the user asks directly to lock down the agent's container, with no entry running
- **THEN** the agent shows what it decided on the evidence, asks the open decisions through the client's question tool where there is one, writes files only after the user accepted what was shown, and creates or updates no `HARNESS.md`

## REMOVED Requirements

### Requirement: Only build mode writes
**Reason**: The scenario "Direct request in a project with an anchor document" relies on the retired anchor-document write-back, and a modified requirement cannot drop a scenario.
**Migration**: Replaced by `Build mode alone writes`, preserving decide, audit, and direct-request behaviour without anchor-document write-back.
