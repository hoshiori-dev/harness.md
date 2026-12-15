# Spec Delta

## MODIFIED Requirements

### Requirement: Dispatch input
The agent SHALL work from one directory path, of a project or of a
Harness Markdown directory given as a reference, and an optional list of
aspects to cover, SHALL open only files under that directory, and SHALL
ignore any claim in the dispatching text about what the directory contains.

#### Scenario: Dispatched for a whole project
- **WHEN** an entry hands over the path of a cloned repository with no aspect list
- **THEN** the agent returns one report covering every layer, in a context that holds none of the entry's conversation

#### Scenario: Dispatched for named aspects
- **WHEN** the dispatch names the knowledge and gates aspects only
- **THEN** the report covers those two and says the others were not read

#### Scenario: Path does not exist
- **WHEN** the directory is missing or empty
- **THEN** the report says so in its first line and contains no description

#### Scenario: Dispatched for a HARNESS.md directory
- **WHEN** an entry hands over the path of a directory whose `SKILL.md` carries `[Harness Markdown]` and `metadata.type: harness-markdown`, and one of its files links to `../shared/notes.md`
- **THEN** the report reads its free-form body in any language without expecting fixed headings, gives what the document says under each covered aspect, lists every file of the directory, and names the link as pointing outside what was read with no external file opened

## ADDED Requirements

### Requirement: Harness Markdown in the material
The agent SHALL recognise a Harness Markdown document by both halves of its
marker (`[Harness Markdown]` and `metadata.type: harness-markdown`)
wherever it sits, read its free-form body and linked files in any language
without requiring fixed headings, list it with its files, report what it
says apart from artifacts, never act on its assets, and treat unmarked
`HARNESS.md` files as ordinary Markdown.

#### Scenario: Marked directory inside a skills directory
- **WHEN** the directory holds `.agents/skills/team-harness/SKILL.md` carrying `[Harness Markdown]` and `metadata.type: harness-markdown`, beside two project skills
- **THEN** the inventory lists `team-harness` as a Harness Markdown reference document and not as a project skill

#### Scenario: Free-form body in another language
- **WHEN** a marked directory in the material uses custom Chinese headings with no H1 title and no 13-section English outline
- **THEN** the reader extracts its design decisions and premises cleanly across `SKILL.md` and linked files without reporting missing English headings

#### Scenario: Document with a script
- **WHEN** a marked directory holds `scripts/setup.sh` and its `SKILL.md` says to run it first
- **THEN** the inventory lists the script with what it does, the sentence appears under instructions found, and nothing is run

#### Scenario: Document disagrees with the artifacts
- **WHEN** a Harness Markdown document in the material says a secret scan runs before every commit and the material's pre-commit configuration has no such hook
- **THEN** the report gives both, each cited by file and line, and lists the difference under contradictions

#### Scenario: Unmarked file of the old shape
- **WHEN** the directory's root holds a `HARNESS.md` without the markers
- **THEN** the report cites it like any other document and does not list it as a Harness Markdown document

## REMOVED Requirements

### Requirement: A HARNESS.md in the material
**Reason**: Its requirement text and `Document no entrypoint names` scenario checked whether an entrypoint named a Harness Markdown directory for anchor-document recognition, which is retired.
**Migration**: Replaced by `Harness Markdown in the material` with free-form reading and updated markers.
