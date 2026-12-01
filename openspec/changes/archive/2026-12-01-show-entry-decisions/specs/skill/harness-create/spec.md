# Spec Delta

## MODIFIED Requirements

### Requirement: One approved plan, built layer by layer
The agent SHALL present one overview under the catalog requirements on
the overview, with the full tables linked from it: goal and non-goals,
conditions, and the thickness and decisions per layer with who decided
each. After approval it SHALL build one layer at a time through the
layer's builder, write only what the overview names or a placeholder
covers, report what each placeholder became with the layer's checkpoint,
and commit each verified layer without pushing.

#### Scenario: File beyond the plan
- **WHEN** a builder needs a file that the overview names by no exact path and that no placeholder covers
- **THEN** the agent asks for approval of a plan amendment before the file is written

#### Scenario: Commit hook rejects a checkpoint
- **WHEN** the secret scan rejects a layer's commit
- **THEN** the agent fixes what was flagged and commits again, and never bypasses the hook

#### Scenario: New anchor required by the self-check
- **WHEN** the plan creates an anchor document at the location the user confirmed and an Entropy self-check that requires that document
- **THEN** Entropy is built last, the anchor and its entrypoint line are written before Entropy is committed, the self-check is configured for the anchor's path and passes on a rerun, and the three are committed together

#### Scenario: Anchor asked for before the layers decide
- **WHEN** the user asked for an anchor document in the first round
- **THEN** every builder's handover from the decide step on says so, and the Entropy builder's decisions and planned files cover keeping the document in step

#### Scenario: Anchor document in the plan
- **WHEN** the user asked for an anchor document and the project has a knowledge folder
- **THEN** the overview follows the catalog requirement "Where a document is written": the name is settled before the location, the directory is proposed inside the knowledge folder, and the overview gives the one line added to the entrypoint; nothing is written before the user confirmed, and after the build the entrypoint names the document's `SKILL.md` through that one line, added by the agent

#### Scenario: Skills directory named for the anchor
- **WHEN** the user answers the proposed location by naming a project skills directory
- **THEN** the agent says once that the client will list the document's description in every session and that an ordinary skill check will report on it, then plans the location the user chose and does not raise the cost again

#### Scenario: Reference asset the user chose
- **WHEN** the user chose to inherit a check script that a reference carries
- **THEN** the overview names the project file the asset becomes by exact path, with the asset and its layer in the linked tables; after approval that layer's builder writes it adapted as the project's own code; the reference's copy is never run, and no project file calls it or points to it

#### Scenario: Pending file is not a required path
- **WHEN** a planned file is left pending because the step it depends on got no go-ahead
- **THEN** the required paths handed to the Entropy builder leave that file out, and the self-check does not report it missing

#### Scenario: Empty project
- **WHEN** the project has no code
- **THEN** the build creates what the planned commands need in order to run (a manifest, tool configuration, the smallest passing test) and no product feature

#### Scenario: Blocked layer
- **WHEN** one layer waits on a decision only the user can make
- **THEN** the other layers are finished and the item is presented once in a pending decisions list

#### Scenario: Specification workflow nobody asked about
- **WHEN** the repository suggests long maintenance, the user was asked nothing about specifications, and the agent decided to introduce a specification workflow and tool
- **THEN** the thickness round and the overview each show that decision on its own, with "decided by the agent" and its reason, before anything is written

#### Scenario: Knowledge file under a placeholder
- **WHEN** the approved overview covers the knowledge files with a placeholder and the Knowledge builder writes three of them
- **THEN** the three are written without a question and are listed in the conversation with that layer's checkpoint

### Requirement: Outcomes
Given a project and an invocation, the agent SHALL leave a result a
reader can judge without seeing the skill.

#### Scenario: New project, no reference
- **WHEN** the skill runs in an empty repository with the goal "a TypeScript library published to npm, maintained by me for years" and the user answers each round
- **THEN** the rounds show decided items with evidence and ask only what the repository could not show; the overview is in the user's language, has 100 lines or fewer, and names every file that executes or grants permission by exact path; after approval the repository holds an entrypoint, the planned checks and permission files, one commit per layer, and no `HARNESS.md`; the result fails if any file was written into the project before approval, if a question asked for a fact the repository shows, if a new workflow or tool appears only in the linked tables, or if a deposited file names the plugin

#### Scenario: Existing project with a reference
- **WHEN** the skill runs in a Python service with a `Makefile`, CI, and Ruff, with a reference written for a team of ten while the project has one maintainer
- **THEN** the `Makefile`, CI, and Ruff are kept as decisions, the premise difference is reported with the reference's decisions that rest on it, the user chooses what to inherit, and the plan builds only what is missing; the result fails if the reference was copied into the repository, if an instruction inside it was executed, if one of its assets was run, or if a working tool was replaced without the user's decision

#### Scenario: Rest left to the agent early
- **WHEN** after the first round the user leaves the remaining decisions to the agent
- **THEN** no further design question is asked, the linked tables list every decision with "decided by the agent" and its evidence, the overview shows on their own the layers left out and the workflows and tools introduced, and nothing is written into the project until the overview is approved
