# Spec Delta

## MODIFIED Requirements

### Requirement: Outcomes
Given a project and a handover, the agent SHALL leave every decision traceable to an agreed decision, the project's conditions, or an observed fact, and every deposited mechanism reachable from the entrypoint and owned by the project.

#### Scenario: Build with a sync table and a self-check
- **WHEN** build mode runs with agreed decisions naming a sync table, the three drift dispositions, a Python self-check under `scripts/` run by `just harness-check`, and `.agents/knowledge/harness-decisions.md` kept in step, with the list of required paths
- **THEN** the entrypoint holds one keep-in-sync section with the dispositions, the ruling rule, and complete rows; the script exists with every setting filled, including the required paths and the `harness-decisions.md` route; the recipe is part of the aggregate check and a CI job runs it; the first output is in the hand back; nothing deposited calls a file inside one of the plugin's skill directories or inside a Harness Markdown directory; and no file the plan does not list was written

#### Scenario: Design for a long-lived project
- **WHEN** decide mode runs, handed over by an entry, for a project maintained for years with a monthly release and no `HARNESS.md`
- **THEN** the hand back recommends a thickness with its reasons and returns the layer's decisions, each settled with the fact behind it or open with its options, among them a reclamation routine anchored to the release with a monthly cadence; the result fails if it asks the user anything, returns a decision about a Harness Markdown document, or changes a file

#### Scenario: Audit of a neglected harness
- **WHEN** audit mode runs on a project whose reclamation says "Last run: never" after a year and whose CI calls a check script inside a skill directory
- **THEN** the findings include both, each with a class, a severity, evidence, and the source of truth, the first with running the sweep as its proposed disposition and the second with a project-owned copy as its proposed disposition, and no file changed

### Requirement: Behavior: An omitted layer builds nothing
Omitted is the thickness where nothing is built for the layer. When agreed thickness or recorded premises omit the layer, build mode SHALL write nothing except removing an empty reserved keep-in-sync heading and marker from `AGENTS.md`, and SHALL report the layer as omitted. In audit mode, when recorded premises omit the layer, it SHALL report one finding if the project still runs a harness check or sync rule.

#### Scenario: Build with the layer omitted
- **WHEN** build mode runs with the Entropy layer agreed as omitted and the entrypoint holds an empty reserved keep-in-sync heading
- **THEN** the heading and its marker are removed, no script, recipe, or routine is created, and the hand back says the layer is omitted by agreement

#### Scenario: Audit finds a mechanism in an omitted layer
- **WHEN** audit mode runs on a project whose recorded premises omit the layer and whose CI runs a harness check
- **THEN** the findings include one that names the check as evidence and the recorded premises as the source of truth, and no file changed

### Requirement: Behavior: Describe returns prose that stands on its own
In describe mode the agent SHALL return clear causal prose for Harness Markdown without requiring fixed English H2 headings, readable without this plugin: which side wins a disagreement, mirror pairs, drift actions and trace target, sync concerns, self-check scope and triggers, and reclamation event and cadence, with each reason and inferred intent marked.

#### Scenario: Clean-context reader
- **WHEN** a reader who has never seen the skill reads only the returned description of a project whose entrypoint states the drift dispositions, and is asked what to do on finding a stale command in a knowledge file
- **THEN** the reader names the dispositions and their criteria and says a remark in the conversation does not count

#### Scenario: Practice without a stated reason
- **WHEN** the project's CI runs a harness check and no document says why
- **THEN** the description states what the check covers and where it runs, and marks the reason as inferred

## ADDED Requirements

### Requirement: Behavior: Build deposits project-owned harness mechanisms
In build mode the agent SHALL fill the entrypoint's one keep-in-sync section, SHALL deposit the self-check among the project's own management scripts with its recipe, aggregate-check hookup, and CI job as the agreed decisions say, SHALL run it once and hand back its output verbatim, and SHALL hand sync or reclamation project skills to the skill that writes project skills by role. It SHALL create no label and change no remote setting.

#### Scenario: Reserved section present
- **WHEN** the entrypoint holds the keep-in-sync marker under a reserved heading
- **THEN** the content replaces the marker, the heading stays, and the entrypoint has exactly one sync section

#### Scenario: Entrypoint cannot take the section
- **WHEN** the project has no entrypoint yet, or the keep-in-sync content would break its line budget
- **THEN** the agent writes nothing into the entrypoint and hands the content back for the layer that owns Knowledge

#### Scenario: First run reports findings
- **WHEN** the deposited self-check reports stale paths on its first run
- **THEN** the agent hands back each finding as printed for a per-finding decision and does not edit the check's logic to make it pass

#### Scenario: Self-check agreed as advisory on GitLab
- **WHEN** the agreed decisions keep the gate independent of the self-check and the project's GitLab pipelines must succeed before a merge
- **THEN** the self-check job is absent from the gate's job list and is allowed to fail with a comment naming it the agreed advisory job, and the hand back says a failing self-check stays visible and blocks no merge

#### Scenario: Advisory self-check and a required aggregate job
- **WHEN** the agreed decisions keep the gate independent of the self-check and a required CI job runs the aggregate check recipe
- **THEN** the self-check is left out of the aggregate recipe, verification does not report that as a failure, and the hand back reports it as a deviation with the fact behind it

#### Scenario: Project scripts in another language
- **WHEN** the agreed decisions name TypeScript as the project's management language
- **THEN** the deposited check is a port with the same settings, rule ids, messages, JSON shape, and exit codes

#### Scenario: Drift label needed
- **WHEN** the agreed decisions name a drift label that does not exist on the remote
- **THEN** the label appears in the hand back as a remote item and the agent creates nothing on the remote

#### Scenario: Reference asset named in the plan
- **WHEN** the handover names a check script carried by a reference Harness Markdown directory as an asset the approved plan lists for the layer
- **THEN** the agent adapts it into the project's own management scripts with the project's settings, and no recipe, hook, or CI job it deposits calls the file where the reference keeps it

#### Scenario: Reference asset the plan does not name
- **WHEN** a reference the handover carries holds a check script that the approved plan does not name
- **THEN** the agent takes nothing from that script, builds the self-check from the agreed decisions, and runs the script nowhere

### Requirement: Script: check_harness.py self-check
The delivered self-check SHALL be read-only and configured by a settings block at its top. It SHALL print JSON findings (file, line, rule, problem, fix) on stdout and one line per finding on stderr, and exit 0 with no finding, 1 with findings, and 2 on bad arguments or an unusable setting. Tier 1 SHALL cover document links and paths, task-runner mentions, knowledge reachability, mirror pairs, and required paths; tier 2 SHALL cover skill frontmatter and the entrypoint budget.

#### Scenario: Stale recipe mention
- **WHEN** the entrypoint mentions a task-runner recipe the runner does not have
- **THEN** a `doc-recipe` finding names the file, the line, and the fix, and the exit code is 1

#### Scenario: Mirror pair out of step
- **WHEN** a configured section of the corrected file lacks a code span the source file has
- **THEN** a `mirror-pair` finding names the corrected file and says to edit it to match the source side

#### Scenario: Required path missing
- **WHEN** a configured required path ending in a slash exists only as a file, or does not exist
- **THEN** a `required-path` finding names it and says to create it or update the configured paths

#### Scenario: Configured path missing
- **WHEN** a configured knowledge directory does not exist
- **THEN** the script names the setting and the path on stderr and exits 2 instead of skipping the check

#### Scenario: Clean repository
- **WHEN** the script runs twice on a repository with no drift
- **THEN** both runs exit 0 with a count of zero and no file is written

### Requirement: Behavior: Build mode alone writes
The agent SHALL work in the mode the handover names (decide, describe, build, audit) or the request implies, and SHALL change files in the project only in build mode. Run directly by a user, it SHALL show what it decided on the evidence, ask the open decisions, and write only after the user accepted; it SHALL create or update no `HARNESS.md`.

#### Scenario: Describe mode
- **WHEN** an entry hands over the layer in describe mode on a repository with a populated sync table and a harness check script
- **THEN** the agent returns prose describing both and what each covers, marks unstated intent as inferred, and changes no file

#### Scenario: Decide mode
- **WHEN** an entry hands over the Entropy layer in decide mode
- **THEN** the agent returns a recommended thickness and the layer's decisions, and no file in the project has changed

#### Scenario: Audit mode runs the existing check
- **WHEN** audit mode runs on a project that has a harness self-check recipe
- **THEN** the agent runs it, includes its findings among its own with a severity of high, medium, or low and evidence, and changes no file

#### Scenario: Direct request
- **WHEN** the user asks directly to set something up so the harness stays true to the code, with no entry running
- **THEN** the agent shows what it decided on the evidence, asks the open decisions through the client's question tool where there is one, writes files only after the user accepted what was shown, and creates or updates no `HARNESS.md`

### Requirement: Behavior: Decide returns Entropy decisions
In decide mode the agent SHALL return a recommended thickness with its reasons and each Entropy decision (which side wins a disagreement, what an agent does on finding drift, how each copy is kept in step, the self-check and its wiring, reclamation) as settled, with the fact that settles it, or as open, with its options, the recommended one first, its reason, and the decisions it depends on. Handed over by an entry it SHALL ask the user nothing itself.

#### Scenario: Throwaway prototype
- **WHEN** the project's conditions say it will be discarded within a quarter and only its author relies on its conventions
- **THEN** the agent recommends the thickness omitted and gives that reason

#### Scenario: Long-lived project with unattended agents
- **WHEN** the project's conditions say it is maintained for years, several people rely on its conventions, and agents work unattended
- **THEN** the hand back recommends thick, the machine-enforced thickness, and its recommendations carry the three drift dispositions, a sync mechanism per concern, a self-check wired into the task runner and CI with the gate depending on it, and a reclamation routine anchored to a named event with a cadence

#### Scenario: Maintained past a release by a small team
- **WHEN** the project's conditions say it outlives one release, two people rely on its conventions, and a wrong change is cheap to undo
- **THEN** the recommendations carry a sync table and a self-check in the aggregate check and CI, do not make the gate depend on it, and say reclamation is left out and what would add it

#### Scenario: No design document decision
- **WHEN** decide mode runs on any project
- **THEN** no returned decision concerns an anchor or Harness Markdown document, and none recommends creating one

### Requirement: Behavior: Required paths are configured without parsing prose
In build mode the agent SHALL configure the self-check to require every path the agreed decisions list as required, taking paths only from that list and never by parsing prose. It SHALL configure no Harness Markdown anchor setting, SHALL treat `.agents/knowledge/harness-decisions.md` as an ordinary routed knowledge file, and in audit mode SHALL check nothing about an anchor document.

#### Scenario: Required path removed later
- **WHEN** a directory the handed-over list requires is deleted after the build
- **THEN** the project's self-check reports that path as required and missing

#### Scenario: No path list in the handover
- **WHEN** build mode runs and the handover carries no list of required paths
- **THEN** the agent configures none, reports the gap, and writes no path it guessed from a document's prose

### Requirement: Behavior: Audit compares with recorded premises or the conditions
In audit mode the agent SHALL compare what keeps the harness in step with the project's recorded premises and decisions when present, and otherwise with what the project's conditions call for. Each finding SHALL have a class (stale, duplicated, contradictory, invisible, missing, excessive), a severity (high, medium, low), evidence, the source of truth, and a proposed disposition.

#### Scenario: Recorded premises and decisions
- **WHEN** recorded premises and sync decisions state a self-check runs in CI and no CI job runs one
- **THEN** a finding quotes the recorded rule as the source of truth, gives the CI configuration as evidence, and proposes adding the job or updating the recorded decision

#### Scenario: Nothing recorded to compare with
- **WHEN** the handover asks for an audit of a project with no recorded premises or sync decisions
- **THEN** the agent compares the project with what its conditions call for and marks each finding as having no recorded design to compare with

## REMOVED Requirements

### Requirement: Behavior: Build deposits project-owned mechanisms
**Reason**: Retiring anchor-document handovers removes three anchor/design-document scenarios, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Behavior: Build deposits project-owned harness mechanisms`.

### Requirement: Script: check_harness.py
**Reason**: Retiring `DESIGN_DOC` special cases removes the two design-document validator scenarios, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Script: check_harness.py self-check`.

### Requirement: Behavior: Only build mode writes
**Reason**: Retiring anchor-document write-back removes the anchor direct-request scenarios, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Behavior: Build mode alone writes`.

### Requirement: Behavior: Decide returns the layer's decisions
**Reason**: Retiring anchor-document decisions removes the "Adopted anchor document" scenario, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Behavior: Decide returns Entropy decisions`.

### Requirement: Behavior: An adopted anchor document is held in step with the harness
**Reason**: Retiring anchor-document and `DESIGN_DOC` configuration removes the anchor-document scenarios, and a modified requirement cannot drop scenarios.
**Migration**: Replaced by `Behavior: Required paths are configured without parsing prose`.

### Requirement: Behavior: Audit compares with the anchor document or the conditions
**Reason**: Retiring anchor-document comparison changes the scenario away from anchor documents, and a modified requirement cannot drop or rename scenarios.
**Migration**: Replaced by `Behavior: Audit compares with recorded premises or the conditions`.

### Requirement: Script: check_harness.py takes the design document as a directory
**Reason**: Anchor-document and `DESIGN_DOC` special cases are retired from `check_harness.py`; the self-check takes no design-document path or validator setting and grants no directory unit exemptions.
**Migration**: Remove `DESIGN_DOC` settings and unit exemptions from `check_harness.py`, and verify `.agents/knowledge/harness-decisions.md` as an ordinary knowledge file instead.
