# skill/harness-improve Specification

## Purpose
Governs what an agent that loaded `harness-improve` observably does when
it analyses a project's existing agent harness and improves it: what it
inventories, how it reports and classifies what it finds, how it settles
the work with the user, how it uses references and an anchor
document, and how it executes and closes. The skill is user-invoked and
ships to Claude Code, Codex, and Antigravity.

Non-goals: a repository with no harness yet (`harness-create`); a single
layer built on its own; application test or CI fixes; writing README,
CONTRIBUTING, or SECURITY.

## Requirements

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

### Requirement: Nothing to improve
When the project holds no harness artifact the agent SHALL say so, name
`harness-create` as the entry that builds one, and stop. When it holds
only generic CI or a stray entrypoint with a few rules it SHALL say that
`harness-create` fits better and ask which entry to run.

#### Scenario: No harness
- **WHEN** the repository has no entrypoint, knowledge files, project skills, client settings, hooks, or agent-facing checks
- **THEN** the agent reports that there is nothing to analyse, names `harness-create`, and writes nothing

### Requirement: Inventory and analysis change nothing
The agent SHALL inventory every harness artifact with how an agent finds
it, when it loads, what it must agree with, and what keeps it current;
SHALL run the project's own harness self-check when one exists; SHALL
follow the entrypoint's pointers as a new agent would; and SHALL obtain
each layer's findings from the installed skill that claims the layer.
No file SHALL change during this.

#### Scenario: Complaint is a lead
- **WHEN** the user complained about one stale command
- **THEN** the complaint is checked first, every other copy of the stale fact is searched for, and the whole harness is still analysed

#### Scenario: File nothing links to
- **WHEN** a client settings file is linked from nowhere
- **THEN** the agent checks how it loads before calling it unreachable

### Requirement: Findings are classified and reported first
The agent SHALL report every finding with a class (stale, duplicated,
contradictory, invisible, missing, excessive), a severity, its evidence
as files and lines or command output, the source of truth, and one
proposed disposition, grouped by layer, before any decision about the
work. It SHALL then offer to stop with the report.

#### Scenario: Report only
- **WHEN** the user asked for a review only, or chooses to stop after the report
- **THEN** the work ends with the report and no file has changed

#### Scenario: Two rules contradict
- **WHEN** the entrypoint and a knowledge file state different merge rules and both read as intent
- **THEN** the finding asks which is the source of truth, with the evidence and a recommendation, and the agent does not pick

#### Scenario: Constraint proposed for thinning
- **WHEN** a check has not failed in the available history
- **THEN** it is reported as excessive only with that evidence, and "nobody remembers why it exists" is not offered as evidence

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

### Requirement: One approved plan, executed layer by layer
The agent SHALL present one overview under the catalog's overview
requirements; its linked tables list each change with the finding it
resolves, drift items first, and steps needing their own decision.
Once approved it SHALL execute through the layers' builders, commit each
verified layer without pushing, have changed files read back in a
clean context, and close with each change and its finding, the thickness
before and after, verification commands and results, and one pending
decisions list.

#### Scenario: A check already failed before the work
- **WHEN** the project's lint fails before the first change, the plan repairs it in the Gates layer, and the Knowledge layer comes first
- **THEN** the Knowledge layer is committed with no new failing check, the commit names the known lint failure and the plan item that repairs it, and no check is weakened to make it pass

#### Scenario: New failure behind a known one
- **WHEN** the aggregate check already failed on lint before the first change, and after a layer a test that passed before fails while the aggregate's exit status is unchanged
- **THEN** the layer is not committed until that test passes, and the unchanged exit status is not taken as no new failure

#### Scenario: Review fix breaks a check
- **WHEN** a fix made in the final review makes a check fail that passed before the work
- **THEN** the fix is not committed until that check passes again

#### Scenario: Pending file is not a required path
- **WHEN** a planned file is left pending because the step it depends on got no go-ahead
- **THEN** the required paths handed to the Entropy builder leave that file out, and the self-check does not report it missing

#### Scenario: Deletion in the plan
- **WHEN** the approved overview names an old client-specific entrypoint as deleted
- **THEN** the deletion still asks for its own go-ahead when reached, or is queued as a pending decision while the rest proceeds

#### Scenario: Reference asset the user chose
- **WHEN** the user chose to inherit a check script that a reference carries
- **THEN** the overview names the project file the asset becomes by exact path, with the asset and its layer in the linked tables; after approval that layer's builder writes it adapted as the project's own code; the reference's copy is never run, and no project file calls it or points to it

#### Scenario: Reference decision without a planned asset
- **WHEN** the user inherits a reference's decision and the approved overview names none of the reference's assets
- **THEN** the builder realises the decision with the project's own tools and names, and no file, file name, or passage of the reference appears in the project

#### Scenario: Nothing pending
- **WHEN** every item is done
- **THEN** the report says explicitly that nothing is pending and still lists the verification commands

#### Scenario: Overview of an improvement
- **WHEN** the work removes a stale rule, adds a commit hook the project does not have, and thins one layer to nothing
- **THEN** the overview shows the new hook and the layer left out each on its own with who decided it, names the hook's configuration file by exact path, and links the tables that trace every change to its finding

#### Scenario: Changed file under a placeholder
- **WHEN** the approved overview covers the knowledge files to be reworded with a placeholder
- **THEN** each existing file the work changes is still named by exact path, and only files to be created are left to the placeholder

### Requirement: Outcomes
Given a project and an invocation, the agent SHALL leave a result a
reader can judge without seeing the skill.

#### Scenario: Stale harness repaired
- **WHEN** the skill runs in a repository whose entrypoint names a removed test command in three places, routes to a deleted knowledge file, and has 190 lines
- **THEN** the report lists the stale command with all three locations, the dangling route, and the length, each classified with evidence; after the rounds and an approved plan the entrypoint names the task-runner recipe, the route is fixed or removed, and each change traces to a finding; the result fails if a file changed before approval, if a finding lacks evidence, or if a README was edited

#### Scenario: Review only
- **WHEN** the skill runs with "change nothing" on a harness with a permission file that allows force pushes
- **THEN** the result is a report with that finding at high severity and its evidence line, and `git status` shows no change

#### Scenario: Prototype becomes a product
- **WHEN** the skill runs with "this is going to production next month" on a thin harness and the user confirms a higher cost of error
- **THEN** the rounds propose a higher thickness for the layers that cost drives, each confirmed by the user, existing conventions are kept, and the plan adds only what the new thicknesses require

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

### Requirement: Review that does not converge is a symptom
When the user reports that agent review rounds do not end, that reviewers keep reporting problems nobody could reach, or that review fixes keep making code or text longer, the agent SHALL examine the Completion layer first, for a review basis and a rule that ends a review, before any other layer, and SHALL NOT propose a stricter reviewer or more rounds as the repair.

#### Scenario: Review rounds never end
- **WHEN** the user says "every time the agents review a pull request they find five more things, and after the fixes they find five more"
- **THEN** the findings report whether the project states what a review is judged on and when it ends, with evidence, and the proposed repair is for the layer that owns Completion

#### Scenario: Basis present and ignored
- **WHEN** the project has a review basis and the brief given to reviewers does not carry it
- **THEN** the finding names the brief, not the basis, as what is wrong

#### Scenario: No agent review in the project
- **WHEN** the symptom is reported in a project where the long reviews are a person's
- **THEN** the agent says that the plugin's review basis guides agent reviewers and proposes none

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
