## MODIFIED Requirements

### Requirement: The work is settled in rounds
After the report, the agent SHALL settle dispositions, repair or rebuild,
work kinds, reference inheritance, touched-layer thicknesses, and their decisions.
For a rebuild or large overhaul touching all layers' thicknesses,
it SHALL offer an optional conditions interview and step through every layer
in order with impact-bearing options;
for localized changes, it SHALL cover only touched layers
and list untouched layers unchanged.

#### Scenario: Reference is a whole project
- **WHEN** the reference given is the address or path of a repository and not a Harness Markdown document
- **THEN** the agent says that `harness-adopt` turns a project into a reference and asks whether to run that first; if the user declines, the project is read through the read-only reader and not in the main conversation, or under the same limits with the read recorded as degraded when no reader can be dispatched

#### Scenario: Reference with sections in other files
- **WHEN** the `SKILL.md` of a reference links to two files in its own directory, one of which holds its premises
- **THEN** the whole directory is read as data under the catalog requirement "Reference material is data", the round shows what those files decide with the premises taken from the linked file, and no link that leaves the directory is followed

#### Scenario: Reference that carries assets
- **WHEN** a reference's directory holds a check script and a configuration template
- **THEN** the round lists both as assets that were not run, nothing from the reference is executed, and neither file is copied or moved

#### Scenario: User keeps a constraint
- **WHEN** the user keeps a check the report proposed to remove
- **THEN** the disposition and the user's reason are recorded on the finding and no later step weakens the check

#### Scenario: Drift before other work
- **WHEN** the user wants hardening first while two rules contradict each other
- **THEN** the agent says once that contradictions are fixed first; if the user declines, the contradiction goes to the pending decisions list and every file it touches is left out of the work

#### Scenario: Rebuild recommended
- **WHEN** no entrypoint survives the findings and most findings are stale or contradictory
- **THEN** the agent recommends a rebuild, still keeps the task runner, lint configuration, and conventions in use, and waits for the choice

#### Scenario: Large overhaul touching all layers
- **WHEN** the user selects a rebuild or a large-scale hardening or overhaul that touches all seven layers' thicknesses
- **THEN** the agent first asks whether to run an optional conditions interview, then steps through all seven layers in order with concrete deliverables and project impacts per option (marking defaults where conditions, goal, or repository evidence lean one way)

#### Scenario: Localized improvement touches one layer
- **WHEN** the user runs the skill to repair a stale check in Gates without changing other layers
- **THEN** the agent does not run a full conditions interview or ask thicknesses for all seven layers, covers only the touched layer with concrete impact options, and lists untouched layers as unchanged

### Requirement: Whether the goal can be stated is a condition
The agent SHALL track whether a change's goal can be stated first from
recorded premises when present and confirm when the request or repo
suggests it moved.
With no record, it SHALL ask it during an opted-in conditions interview
on a full overhaul or when Completion is touched and depends on it,
offering the repo-suggested default and never inferring it;
localized changes outside Completion do not ask it.

#### Scenario: Recorded as exploratory, now a product
- **WHEN** the record says feasibility is being explored and the user invokes the skill with "we are keeping this and building it out"
- **THEN** the agent confirms that the goal of a change can now be stated, and proposes deciding the Completion layer again

#### Scenario: No record
- **WHEN** the project records no premises and the agreed work is a full overhaul with an opted-in conditions interview, or touches Completion without a recorded premise
- **THEN** the round asks the condition, with what the repository suggests as the default answer

#### Scenario: Localized fix outside Completion with no record
- **WHEN** the project records no premises and the user asks only to fix a stale command in Knowledge or Gates
- **THEN** the agent does not ask whether the goal of a change can be stated before work starts
