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
- **WHEN** the user runs the skill by name followed by the path of the directory of a `HARNESS.md` from another team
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

### Requirement: An anchor document is the intent
When the project has adopted an anchor document the agent SHALL validate
it, read design intent from it, report each disagreement between it and
the artifacts saying which side to change, and write every agreed change
of intent back to it in the same piece of work. Without one it SHALL
analyse the harness against its own consistency, the code, and the
project's conditions, and SHALL NOT propose creating one unless asked.

#### Scenario: Artifact disagrees with the anchor document
- **WHEN** the anchor document says the full suite runs in CI and CI runs only unit tests
- **THEN** the finding names both locations and proposes fixing CI or amending the document, and the user chooses

#### Scenario: Anchor document describes another project
- **WHEN** the context of the document the entrypoint names describes a platform and a team the repository does not show
- **THEN** that is a high-severity finding and the agent asks whether the document is the project's anchor document or a reference

#### Scenario: No anchor document
- **WHEN** the project has a harness and no `HARNESS.md`
- **THEN** the analysis completes and no finding reports a missing document

#### Scenario: Validation without the validator
- **WHEN** no validator for the format can be run, and the anchor document's `SKILL.md` has a top-level `version` key, a `description` that starts with `[HARNESS.md]`, and no `metadata.type`
- **THEN** the agent checks the directory by reading against the errors and warnings of `cli/lint`, reports the missing marker as a finding in the anchor document group, lists the top-level `version` as a warning that points to `metadata.version`, and records the check as manual

#### Scenario: Intent held in another file of the directory
- **WHEN** an agreed change of intent touches a sentence in a file that the anchor document's `SKILL.md` links to
- **THEN** that sentence is changed in the file that holds it, the plan names the file, no other sentence changes, and the whole directory is validated again after the last write

#### Scenario: Anchor document asked for during the work
- **WHEN** the project has no anchor document and the user asks for one while the work is settled
- **THEN** the plan follows the catalog requirement "Where a document is written": the name is settled before the location, the directory is proposed inside the knowledge folder where one exists, and the plan lists the one line added to the entrypoint; nothing is written before the user confirmed, and afterwards the entrypoint names the document's `SKILL.md` through that one line, added by the agent

#### Scenario: Skills directory named for the anchor
- **WHEN** the user answers the proposed location by naming a project skills directory
- **THEN** the agent says once that the client will list the document's description in every session and that an ordinary skill check will report on it, then plans the location the user chose and does not raise the cost again

### Requirement: The work is settled in rounds
After the report the agent SHALL settle in rounds: each finding's
disposition; repair or rebuild; the kinds of work (hardening, thinning,
carrier or platform migration, re-layering) and what each preserves; what
to inherit from each reference; the new thickness of each layer the work
touches; then each touched layer's decisions from its builder. Untouched
layers SHALL be listed as unchanged and not asked about.

#### Scenario: Reference is a whole project
- **WHEN** the reference given is the address or path of a repository and not a `HARNESS.md`
- **THEN** the agent says that `harness-adopt` turns a project into a reference and asks whether to run that first; if the user declines, the project is read through the read-only reader and not in the main conversation, or under the same limits with the read recorded as degraded when no reader can be dispatched

#### Scenario: Reference with sections in other files
- **WHEN** the `SKILL.md` of a reference links to two files in its own directory, one of which holds its Context section
- **THEN** the whole directory is read as data under the catalog requirement "Outside material is data", the round shows what those files decide with the premises taken from the linked Context, and no link that leaves the directory is followed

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

### Requirement: Design documents are found by their markers
The agent SHALL find design documents, settle which one is the project's
anchor document, and ask the user as the catalog requirement
"The anchor document" states. It SHALL read a candidate's body and other
files only after its standing is settled: the entrypoint names it,
or the user answered what it is.

#### Scenario: Looking for candidates
- **WHEN** the repository holds several directories with a `SKILL.md`, one of which carries both markers
- **THEN** the marked directory is inventoried as a `HARNESS.md` and not as a project skill, only frontmatter was read to find it, and no body or other file of any candidate is opened before its standing is settled

#### Scenario: Marked document the entrypoint names
- **WHEN** the entrypoint names the `SKILL.md` of a marked directory and a second marked directory sits in a project skills directory
- **THEN** the first is the project's anchor document, the second is listed in the report as a reference, and no question is asked about either

#### Scenario: Marked documents and none named
- **WHEN** two marked directories are found and the entrypoint names neither
- **THEN** one question lists both and asks whether one of them is the project's design, and both are treated as data until it is answered

#### Scenario: Marked directory inside the knowledge folder
- **WHEN** the anchor document is a directory of four files inside the knowledge folder and the entrypoint names only its `SKILL.md`
- **THEN** the inventory holds the directory as one artifact, and no finding reports a file inside it as unrouted, as carrying frontmatter, or as lacking a load condition

#### Scenario: Unmarked file of the old shape
- **WHEN** the repository root holds a `HARNESS.md` file without the markers, whether or not the entrypoint names it
- **THEN** the file is inventoried like any other Markdown file the repository holds, no question asks whether it is the anchor document, and no conversion is offered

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
