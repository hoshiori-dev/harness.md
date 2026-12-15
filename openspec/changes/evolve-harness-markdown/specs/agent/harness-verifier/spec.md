# Spec Delta

## ADDED Requirements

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

## REMOVED Requirements

### Requirement: Dispatch input
**Reason**: Its scenario `HARNESS.md not listed` enforced the retired anchor-document exemption.
**Migration**: Replaced by `Verifier dispatch input`.

### Requirement: Design sentences and the design document
**Reason**: Its scenario `Design named for harness changes only` permitted an `AGENTS.md` anchor pointer line, which is retired.
**Migration**: Replaced by `Design sentences and reference documents`.

### Requirement: Recognising the design document
**Reason**: Its scenario `Marked document named by the entrypoint` treated a marked directory as the project's anchor document, which is retired.
**Migration**: Replaced by `Recognising Harness Markdown documents`.

### Requirement: A design document in the knowledge directory is one unit
**Reason**: The anchor-document role and its knowledge-directory unit, load-condition, and placeholder exemptions are retired; unrouted files or directories in `.agents/knowledge/` are checked normally.
**Migration**: Check all knowledge-folder entries under `Gaps in the harness's own consistency` without anchor exemptions.
