# Spec Delta

## MODIFIED Requirements

### Requirement: Triggering
The skill SHALL load only when the user invokes it by name and SHALL NOT
load from a description match, however closely a request resembles its
work.

#### Scenario: Invoked by name with a complaint
- **WHEN** the user runs the skill by name adding "agents keep running the old test command"
- **THEN** the skill loads and records the sentence as a lead

#### Scenario: Invoked by name for a review only
- **WHEN** the user runs the skill by name adding "just tell me what is wrong, change nothing"
- **THEN** the skill loads and plans to stop at the report

#### Scenario: Invoked by name with a reference
- **WHEN** the user runs the skill by name followed by the path of the directory of a Harness Markdown document from another team
- **THEN** the skill loads and treats that document as a reference

#### Scenario: Review request without invocation
- **WHEN** the user asks "what is wrong with our AGENTS.md?" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Failing check without invocation
- **WHEN** the user says "CI is red on the lint job, fix it" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Trim request without invocation
- **WHEN** the user says "our AGENTS.md is too long, trim it" without invoking the skill
- **THEN** the skill does not load

### Requirement: The work is settled in rounds
After the report the agent SHALL settle in rounds: each finding's
disposition; repair or rebuild; the kinds of work (hardening, thinning,
carrier or platform migration, re-layering) and what each preserves; what
to inherit from each reference; the new thickness of each layer the work
touches; then each touched layer's decisions from its builder. Untouched
layers SHALL be listed as unchanged and not asked about.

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

### Requirement: Recorded premises are compared with today
Where the project records premises and key cross-layer decisions (in
`AGENTS.md` and `.agents/knowledge/harness-decisions.md`), the agent SHALL audit
conditions, key cross-layer decision rationales (`Why`), and omitted layers
against the repository today and report stale items with affected layers.
When work changes conditions or key cross-layer decisions, the plan SHALL
update the record or propose creating it when missing.

#### Scenario: Prototype that was kept
- **WHEN** the record says the project is exploring feasibility and one layer was left out for that reason, and the user invokes the skill saying the prototype is now the product
- **THEN** the report names the premise as no longer holding, the rounds decide that layer again, and the approved plan rewrites the record

#### Scenario: Record agrees with the repository
- **WHEN** every recorded premise still holds
- **THEN** the report says so in one line and no finding is raised on the record

#### Scenario: Harness without a record
- **WHEN** the entrypoint states no premises
- **THEN** the conditions are settled as before, and the plan proposes the record among its changes

#### Scenario: Cross-layer decision rationale audited
- **WHEN** `.agents/knowledge/harness-decisions.md` records a key cross-layer decision whose underlying condition changed or whose rationale conflicts with current artifacts
- **THEN** the report flags the stale rationale with affected layers and the approved plan updates `.agents/knowledge/harness-decisions.md`

## ADDED Requirements

### Requirement: Analysis uses harness artifacts and premises
The agent SHALL analyse the harness against `AGENTS.md`,
`.agents/knowledge/harness-decisions.md` (when present), its own consistency, the
code, and the project's conditions. It SHALL NOT require, treat as live
authority, create, or write back to a Harness Markdown anchor document.

#### Scenario: No Harness Markdown document
- **WHEN** the project has a harness and no Harness Markdown document
- **THEN** the analysis completes and no finding reports a missing document

#### Scenario: Harness Markdown directory in repository
- **WHEN** a Harness Markdown directory sits in `.agents/skills/` or another repository path
- **THEN** the agent treats it as non-authoritative reference data, reports no drift against it, and plans no write-back to it

### Requirement: Harness Markdown documents in the repository are reference data
The agent SHALL find Harness Markdown directories by reading frontmatter of
`SKILL.md` only and checking both halves of the type marker
(`[Harness Markdown]` and `metadata.type: harness-markdown`). Any marked
directory in the repository SHALL be inventoried as reference data (not an
anchor document), and unmarked `HARNESS.md` files as ordinary Markdown.

#### Scenario: Looking for candidates
- **WHEN** the repository holds several directories with a `SKILL.md`, one of which carries both markers
- **THEN** the marked directory is inventoried as a Harness Markdown reference and not as an anchor document, only frontmatter was read to find it, and no body is opened during inventory

#### Scenario: Marked directory in repository
- **WHEN** a marked directory sits inside the knowledge folder or skills directory
- **THEN** it is treated as reference data with no anchor status or knowledge-folder unit exemption, and no question asks whether it is the project's design

#### Scenario: Unmarked file of the old shape
- **WHEN** the repository root holds a `HARNESS.md` file without the markers, whether or not the entrypoint names it
- **THEN** the file is inventoried like any other Markdown file the repository holds, no question asks whether it is an anchor document, and no conversion is offered

## REMOVED Requirements

### Requirement: An anchor document is the intent
**Reason**: The anchor-document role, anchor validation/drift comparison, and write-back are retired; live intent lives in `AGENTS.md` and `.agents/knowledge/harness-decisions.md`.
**Migration**: Replaced by `Analysis uses harness artifacts and premises`.

### Requirement: Design documents are found by their markers
**Reason**: Its anchor scenarios (`Marked document the entrypoint names`, `Marked documents and none named`, `Marked directory inside the knowledge folder`) depended on the retired anchor-document role.
**Migration**: Replaced by `Harness Markdown documents in the repository are reference data`.
