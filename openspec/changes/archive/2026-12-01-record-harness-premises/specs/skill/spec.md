# Spec Delta

## ADDED Requirements

### Requirement: A harness records its premises
An entry that builds or changes a harness in a project with an entrypoint
SHALL have the entrypoint state, in plain words, the premises of the
design that are likely to change, and each layer left out on purpose with
its reason and when to decide again. The full conditions SHALL live in a
knowledge file the entrypoint routes to, where the project has knowledge
files. Layers built thin SHALL NOT be listed, and a project with no
entrypoint records nothing.

#### Scenario: Layer left out on purpose
- **WHEN** the user agreed to build nothing for one layer because the project is still exploring feasibility
- **THEN** the entrypoint names what is not there, the reason, and the event that reopens the decision, and uses none of the plugin's thickness words

#### Scenario: Layer built thin
- **WHEN** a layer was built as one entrypoint sentence
- **THEN** the record does not list that layer

#### Scenario: Premise unlikely to change
- **WHEN** the conditions include the hosting platform and the clients in use
- **THEN** the entrypoint's premises do not repeat them, and the knowledge file holds them

#### Scenario: Single-file harness
- **WHEN** the project's harness is one entrypoint with no knowledge files
- **THEN** the entrypoint carries the premises likely to change and the layers left out, and no file is created only to hold the remaining conditions

#### Scenario: No entrypoint
- **WHEN** the user agreed to build no entrypoint
- **THEN** nothing is recorded and the closing report says so

### Requirement: The record tells an agent what to do when a premise moves
The deposited record SHALL tell an agent that sees a recorded premise no
longer holds to say so once, before or with its task result, and to
propose deciding again, without changing the harness itself; and, once
the user answered, to bring the record up to date with the user's
agreement: either the harness is redesigned, or the record states the new
fact, that the design was kept, and the date.

#### Scenario: Premise moves during an ordinary task
- **WHEN** an agent working from the deposited entrypoint is told in passing that a second person now commits to the repository, and the record says one maintainer
- **THEN** the agent points out that the harness assumed one maintainer and proposes deciding again, and changes no harness file for it

#### Scenario: User keeps the design
- **WHEN** the user answers the reminder with "keep it as it is"
- **THEN** the agent proposes the edit that states the new fact and the date, makes it after the user agrees, and a later session that reads the record raises nothing

#### Scenario: User wants the harness redesigned
- **WHEN** the user answers that the harness should follow the new situation
- **THEN** the agent names the user-invoked workflow that improves a harness in words the project's files allow, and does not redesign within the task
