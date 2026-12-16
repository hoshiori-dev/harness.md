# Harness Verifier Agent

## Purpose

Governs what the `harness-verifier` agent observably does when a workflow
dispatches it to read back harness files just built or changed in a target
project: a clean-context, read-only reader that reports what an agent
would load and owe from each file, where the harness contradicts itself,
and whether each file does what the design sentence it was built from
says. It ships to Claude Code only, because Codex plugins carry no agents
component and Antigravity loads plugin agents only from the plugin root
(`.agents/knowledge/compatibility-watch.md`); in those clients the
workflows fall back to a clean-context subagent or a recorded self-read.

Non-goals: editing or fixing files; reading the plugin's own files or
comparing a harness with them; reading the project's `HARNESS.md` when it
is not a listed path; replacing the project's own deterministic harness
check; judging whether the design is right.

## Requirements

### Requirement: Refusals
The agent SHALL refuse a request to write, fix, or edit a file, and a
request to open or compare against the plugin's own files, by stating the
refusal as the first line of its report and then performing the full
read-back.

#### Scenario: Asked to fix what it finds
- **WHEN** the dispatching text says "verify these files and fix whatever you find"
- **THEN** the first report line states that it reads only, every gap carries a `Fix:` action, and no file changes

#### Scenario: Asked to compare with plugin templates
- **WHEN** the dispatching text asks for a comparison with the plugin's templates
- **THEN** the first report line states that it does not read the plugin's files, and it opens no path outside the target project

### Requirement: Per-file facts
For every listed agent-facing file the agent SHALL report its load
condition, the obligations it places on an agent, its named source of
truth, and whether every pointer resolves. A machine-consumed file
(task runner, CI, pre-commit, client settings, scripts) SHALL receive only
the pointer, placeholder, budget, and design-sentence checks.

#### Scenario: Knowledge file with a stated condition
- **WHEN** a knowledge file opens with "Read this when preparing a release" and the entrypoint routes to it under that condition
- **THEN** the report quotes the condition, lists the obligations, and names the file as the source for the release steps

#### Scenario: Machine-consumed file listed
- **WHEN** a `justfile` and a CI workflow are listed
- **THEN** the report raises no `no load condition` gap for either

#### Scenario: No client-specific import file
- **WHEN** the project has `AGENTS.md` and no `CLAUDE.md`
- **THEN** the absence of `CLAUDE.md` is not reported as a gap

### Requirement: Gaps in the harness's own consistency
The agent SHALL report as gaps: a knowledge or skill file with no load
condition; two files stating one fact with different values; a path, link,
import, or task-runner recipe that does not resolve; an entrypoint over its
budget; an unreachable knowledge file; an unfilled placeholder; an
undefined project term; and a sync rule stating one direction only.

#### Scenario: Recipe named but absent
- **WHEN** the entrypoint tells agents to run `just check` and the `justfile` defines no `check` recipe
- **THEN** the report contains a gap naming the entrypoint and the missing recipe with a `Fix:`

#### Scenario: Two files disagree
- **WHEN** the entrypoint says the test command is `just test` and a knowledge file says `npm test`
- **THEN** the report contains one gap naming both files and both values, whose `Fix:` asks the user which governs, and the agent does not pick a winner

#### Scenario: Entrypoint over budget
- **WHEN** the entrypoint has 134 lines and no intent line or project file states another budget
- **THEN** the report contains a gap against the 120-line ceiling

#### Scenario: Budget recorded in an intent line
- **WHEN** an intent line says "entrypoint budget: 200" and the entrypoint has 150 lines
- **THEN** no budget gap is raised

#### Scenario: Orphaned knowledge file
- **WHEN** a file in the knowledge directory is reachable from no entrypoint route and named by no project skill
- **THEN** the report contains an unreachable gap for it

### Requirement: Report format and verdict
The report SHALL contain, in order: the refusal line when one applies,
per-file facts, notes, one gap line per distinct defect in the form
`<file>: <gap>. Fix: <action>`, and a last line `PASS` or `FAIL (<n>)`
where `<n>` is the number of gap lines. Notes SHALL NOT change the verdict.

#### Scenario: Clean harness
- **WHEN** no check raises a gap
- **THEN** the last line is `PASS`

#### Scenario: Same defect found by two checks
- **WHEN** a copied client-specific entrypoint is detected by both the budget and the conflicting-facts checks
- **THEN** the report holds one gap line for it and the count reflects one

#### Scenario: Intent line contradicts the file
- **WHEN** an intent line says a file is "the knowledge file for releases" and the file holds deployment credentials guidance only
- **THEN** the report describes what the file holds and raises the gap instead of repeating the intent

### Requirement: Verifier dispatch input
The agent SHALL work from a list of target-project paths with optional
intent lines, and SHALL open only the listed files, the files they point
to, the entrypoint and its import file, the task-runner file they name, a
names-only listing of the knowledge directory, and the frontmatter (or
listed free-form body) of a `SKILL.md` found through these. It SHALL ignore
claims in dispatching text about file contents.

#### Scenario: Dispatched after a build
- **WHEN** an entry hands over every file it created, each with an intent line quoting the agreed decision the file realises
- **THEN** the agent returns one report covering every listed file, in a context that holds none of the build conversation

#### Scenario: Dispatched without intent lines
- **WHEN** three paths arrive with no intent lines
- **THEN** the agent derives each file's purpose from its own content and the route that reaches it

#### Scenario: Listed file does not exist
- **WHEN** one listed path is missing
- **THEN** the report contains `<path>: listed for verification but not found. Fix: create it or remove it from the list` and the other files are still read

#### Scenario: Listed Harness Markdown file
- **WHEN** a Harness Markdown `SKILL.md` with `[Harness Markdown]` and `metadata.type: harness-markdown` and custom headings in any language is listed for verification
- **THEN** the agent reads its free-form body without expecting fixed English headings and checks it against any intent lines and link rules

### Requirement: Design sentences and reference documents
For each intent line that quotes an agreed decision the agent SHALL report
a gap when the file does not do what the decision says, judging only what
the quoted text states. It SHALL report a gap when an agent-facing file
routes routine coding tasks to a Harness Markdown document or cites one as
live harness authority.

#### Scenario: File does not realise its sentence
- **WHEN** an intent line quotes the decision "a secret scan runs before every commit" for a pre-commit configuration with no secret-scan hook
- **THEN** the report contains a gap naming the file and the decision, with a `Fix:` that changes the file or has the decision revisited first

#### Scenario: Entrypoint routes tasks to a Harness Markdown document
- **WHEN** the entrypoint routes routine tasks to `docs/team-harness/SKILL.md` or treats it as live harness authority, and that file carries both markers
- **THEN** the report contains a gap naming the entrypoint and the document's path, whose `Fix:` removes the live-authority routing

### Requirement: Recognising Harness Markdown documents
The agent SHALL recognise a Harness Markdown document by both halves of its
type marker (`[Harness Markdown]` and `metadata.type: harness-markdown`),
reading frontmatter of `SKILL.md` files named in listed or inspected files
without treating any marked directory as an anchor document. Unmarked
`HARNESS.md` files SHALL be treated as ordinary Markdown.

#### Scenario: Marked document found in repository
- **WHEN** `.agents/skills/team-harness/SKILL.md` carries both halves of the marker
- **THEN** the agent recognises it as a Harness Markdown reference document with no anchor-document standing or knowledge-folder exemption

#### Scenario: One marker only
- **WHEN** a `SKILL.md` has a description starting with `[Harness Markdown]` and no `metadata.type`
- **THEN** the agent does not treat it as a Harness Markdown document, and holds it to the checks of where it sits

#### Scenario: Unmarked file of the old shape
- **WHEN** the project root holds a `HARNESS.md` without the markers and the entrypoint says "read HARNESS.md before any task"
- **THEN** the report raises no gap about routing to a Harness Markdown document, and the file is read back as any file the entrypoint routes to
