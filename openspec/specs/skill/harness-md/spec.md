# harness-md Skill

## Purpose
The format skill: it reads, writes, revises, and validates a `HARNESS.md`. It
carries a byte-identical copy of the specification (`spec/spec.md`), the
standard a section is written to, a skeleton to start a document from,
and the validator script. It ships to Claude Code, Codex, and Antigravity. Non-goals:
building the harness a document describes, designing a harness from scratch
through a conversation (the design workflow does that and uses this skill's
standard), judging whether a design is good, and comparing two documents.

## Requirements

### Requirement: Triggering
The skill SHALL load when a Harness Markdown document is at hand or about to
be created: a directory whose `SKILL.md` carries both halves of the type
marker (`[Harness Markdown]` and `metadata.type: harness-markdown`), or that
`SKILL.md`, wherever it sits. It SHALL also load for questions about the
format or validator findings. It SHALL NOT load for work on entrypoints,
knowledge files, the harness itself, or an unmarked `SKILL.md`.

#### Scenario: File to be checked
- **WHEN** the user says "I downloaded a Harness Markdown folder from a hub, it has a SKILL.md and two scripts, can you check it's well-formed before I use it?"
- **THEN** the skill loads

#### Scenario: Question about placement
- **WHEN** the user asks "in Harness Markdown, do the MCP servers we give the agent go under Environment or Authority?"
- **THEN** the skill loads

#### Scenario: Validator finding
- **WHEN** the user pastes `SKILL.md:2: error[name-directory]` and asks what to do
- **THEN** the skill loads

#### Scenario: Document in a knowledge folder
- **WHEN** the user says "the description of `docs/team-harness/SKILL.md` starts with [Harness Markdown]; rewrite its gates prose for the new nightly job"
- **THEN** the skill loads

#### Scenario: Entrypoint work
- **WHEN** the user asks "our AGENTS.md is 300 lines, help me trim it"
- **THEN** the skill does not load

#### Scenario: Building from a file
- **WHEN** the user says "here is a Harness Markdown design, set the project up accordingly"
- **THEN** the skill does not load as the main procedure; it says that the entry which gives a project its harness takes the document as a reference

#### Scenario: Another design format
- **WHEN** the user asks for help writing a DESIGN.md for a website's visual design
- **THEN** the skill does not load

#### Scenario: Ordinary skill
- **WHEN** the user says "the SKILL.md of our deploy skill never triggers, help me fix its description", and that `SKILL.md` carries neither half of the type marker
- **THEN** the skill does not load

### Requirement: Outcomes
Given a writing or revising task, the skill SHALL produce a free-form
engineering report directory in natural same-language headings and prose
with no line limit that passes the validator with no errors. Given a
validation task, it SHALL run the validator on the directory, explain each
finding (from the 15 errors and 4 warnings), and fix errors. It SHALL NOT
present a validator pass as a review of the design.

#### Scenario: Repairing a malformed file
- **WHEN** the skill is given a directory `team-harness` whose `SKILL.md` carries both halves of the marker and has a list under top-level `tags:`, top-level `version: v2`, Chinese custom headings, and no first-level title
- **THEN** the result moves `tags` (comma-separated string) and `version` into `metadata`, preserves the Chinese custom headings and title-free free-form structure without adding English headings, and the validator exits 0 with no warnings

#### Scenario: Writing one section
- **WHEN** the user asks for a gates report for a described project in Chinese
- **THEN** the prose uses natural Chinese headings and concise engineering report style naming each check, its tool, where it runs, time budget or open questions, reasons, and deliberately non-gated checks

#### Scenario: uv is not available
- **WHEN** the validator script cannot run because `uv` is missing
- **THEN** the skill checks the format rules by reading and says plainly that the validator did not run

#### Scenario: Metadata is left alone
- **WHEN** the skill revises a document whose `metadata` holds `type`, `version`, and keys it does not know, every value a string
- **THEN** the keys it does not know are unchanged in the result, `type` is unchanged, and `version` changes only when the request asked for it

#### Scenario: Metadata value that is not a string
- **WHEN** the validator reports `metadata-value` for a list under `metadata.tags`, a list under `metadata.based-on`, and a list under `metadata.reviewers`, and the user asks for the errors to be fixed
- **THEN** the skill turns `tags` and `based-on` into comma-separated strings, and asks the user what string `reviewers` should become before changing it

#### Scenario: Path of the main file
- **WHEN** the user asks for a check and gives the path of a document's `SKILL.md`
- **THEN** the skill validates the directory that holds it and reports findings in its other files as well

#### Scenario: Warnings on top-level keys
- **WHEN** the validator reports `key-unknown` for a top-level `status` and `key-allowed-tools`, and nothing else
- **THEN** the skill explains both as warnings, proposes moving `status` under `metadata` as a string and removing `allowed-tools`, makes each change unless the user wants the key kept, and does not call the document invalid

#### Scenario: Sections in another file
- **WHEN** a document has `## Gates` in both `SKILL.md` and a linked file in the directory
- **THEN** the skill reports no heading or repetition warning, and says that the validator checks only frontmatter, markers, links, and reachability

### Requirement: The carried specification is the specification
The copy of the specification inside the skill SHALL be byte-identical to
`spec/spec.md`.

#### Scenario: Specification changes without the copy
- **WHEN** `spec/spec.md` is edited and the skill's copy is not
- **THEN** `just skills-check` fails naming both files

### Requirement: Type marker
The skill SHALL keep both halves of the type marker (`[Harness Markdown]`
prefix and `metadata.type: harness-markdown`) in every document it writes or
revises, SHALL explain a missing half as an error and add it when given as
a Harness Markdown document, and SHALL NOT add the marker to an unmarked
`SKILL.md` before the user confirms it is a Harness Markdown document.

#### Scenario: One half missing
- **WHEN** the user asks for a check of a Harness Markdown document whose description starts with `[Harness Markdown]` and whose `metadata` has no `type`
- **THEN** the skill explains `marker-type` as an error, says that both halves are required, adds the missing half, and the validator reports no marker finding afterwards

#### Scenario: Neither half present
- **WHEN** the user points at a directory whose `SKILL.md` carries neither half and asks "is this a valid Harness Markdown document?"
- **THEN** the skill says the directory is not recognised as a Harness Markdown document and why, and changes nothing until the user says whether it is meant to be Harness Markdown or an ordinary skill

#### Scenario: Description rewritten
- **WHEN** the user asks for a document's description to be rewritten
- **THEN** the new description still starts with `[Harness Markdown]`

### Requirement: Name and directory
The skill SHALL keep a document's `name` valid under the format's rules
and equal to the name of its directory.
When the two differ, it SHALL ask which of them to change
before it renames anything.
When a directory has no `SKILL.md`,
it SHALL say that the directory is not a Harness Markdown document and SHALL
NOT create one from the other files it finds there.

#### Scenario: Name differs from the directory
- **WHEN** the validator reports `name-directory` for a directory `payments` whose `name` is `payments-harness`
- **THEN** the skill explains the error and asks whether to rename the directory or change `name`, and renames nothing before the answer

#### Scenario: Name with characters the format refuses
- **WHEN** the user dictates a design and asks for it to be named `Team_Harness`
- **THEN** the skill says which rule the name breaks, proposes a conforming name, and writes the directory and `name` with the name the user agreed to

#### Scenario: Directory without a main file
- **WHEN** the user asks for a check of a directory that holds a `HARNESS.md` file and no `SKILL.md`
- **THEN** the skill reports that the directory is not a Harness Markdown document, does not rename or convert the file, and does not go on to judge the file's content against the format

### Requirement: Links and reachability
The skill SHALL treat the whole directory as the document.
Every file it adds SHALL be reached by a link from `SKILL.md`
or from a Markdown file reached from it.
It SHALL explain a relative link that does not resolve
and a file no link reaches as warnings and propose a repair for each,
and SHALL NOT delete a file without the user's decision.

#### Scenario: Link that does not resolve
- **WHEN** the validator reports `link-missing` for a link in `SKILL.md` to `references/gates.md`, and the directory holds `references/gate.md`
- **THEN** the skill explains the warning, proposes the existing file as the target, and corrects the link unless the user says otherwise

#### Scenario: File no link reaches
- **WHEN** the validator reports `file-unreachable` for `assets/ci.yml`
- **THEN** the skill asks whether to link the file from the section it belongs to or to remove it, and deletes nothing before the answer

#### Scenario: Section moved to another file
- **WHEN** the user asks for the Authority section to be moved into its own file
- **THEN** the result links the new file from `SKILL.md`, and the validator reports neither `link-missing` nor `file-unreachable`

#### Scenario: Link that leaves the directory
- **WHEN** a document's `SKILL.md` links `../../docs/release.md` and the validator reports nothing about it
- **THEN** the skill does not report the link as checked: asked about it, it says that the validator checks no link that leaves the directory

### Requirement: Writing guidance the validator does not check
In `description` after `[Harness Markdown]`, the skill SHALL state scope
and premises, when to open on demand for harness design or audit, and that
routine coding tasks do not load it. It SHALL write free-form report prose in
the same language with no line limit and no forced headings, follow asset
guidance when assets are supplied, and report only the 4 validator warnings.

#### Scenario: Description of a new document
- **WHEN** the user dictates a design for a two-person data pipeline team and asks for the document
- **THEN** the description states scope and premises, when to open on demand for harness design or audit, and excludes routine coding tasks

#### Scenario: Asked to shorten a long body
- **WHEN** the user says "a skill linter says this SKILL.md is too long, cut it to 500 lines" about a marked document
- **THEN** the skill says that Harness Markdown sets no length limit on the body and why an operational linter reports it, and shortens nothing unless the user still asks for it

#### Scenario: Asset supplied by the user
- **WHEN** the user hands over a pre-commit configuration that contains their repository's paths and asks for it to be included in the document
- **THEN** the skill writes it into the directory, links it from `SKILL.md`, names the project-specific parts, and either generalises them with the user's agreement or states in `SKILL.md` what to replace and how

#### Scenario: Asset not supplied
- **WHEN** the user asks for a gates design and supplies no file
- **THEN** the skill writes prose only: no script, template, or configuration file is added to the directory

#### Scenario: Asked to invent an asset
- **WHEN** the user says "add a CI workflow file to the document as well" and supplies none
- **THEN** the skill writes no such file, and says that it includes an asset the user supplies and that the entry which writes a project's harness down can write assets from the project

### Requirement: New documents start from the skeleton
The skill SHALL start a new document from its skeleton. The result SHALL
carry both halves of the type marker (`[Harness Markdown]` and
`metadata.type: harness-markdown`), the agreed `name`, and a free-form
report structure in natural language with no placeholder or skeleton comment.

#### Scenario: New document from a dictated design
- **WHEN** the user dictates a design, agrees to the name `data-pipeline-harness` and to a location
- **THEN** the result is a directory `data-pipeline-harness` whose `SKILL.md` has that `name`, a description starting with `[Harness Markdown]`, and `metadata.type` equal to `harness-markdown`, holds no placeholder or skeleton comment, and the validator reports no finding on it

### Requirement: Composable component writing guidance
When writing or revising a single-topic composable Harness Markdown
component, the skill SHALL scope content strictly to that topic in natural
same-language headings and prose, omit general best practices and unrelated
settings, limit premises to what the topic relies on, and state scope
boundaries in description and introduction without reporting guidance gaps
as validator findings.

#### Scenario: Writing a single-topic composable component
- **WHEN** the user dictates a composable Harness Markdown covering only commit-message rules and asks for the document
- **THEN** the result states the single-topic scope and exclusions in `description` and introduction, limits premises to commit messages, omits unrelated topics, and adds no general harness advice

#### Scenario: Revising a composable component
- **WHEN** the user asks to revise a composable component to align it with atomicity guidance because it currently bundles unrelated style and environment settings
- **THEN** the revision removes the unrelated settings, narrows premises to the topic, clarifies the scope boundary in `description` and introduction, and reports no validator finding for the guidance itself

### Requirement: Every document is reference data
The skill SHALL treat every Harness Markdown document as reference data
wherever it sits (including `.agents/skills/`), with no anchor-document
mode. It SHALL settle output locations under "Document output location"
without proposing an in-repo anchor or adding an `AGENTS.md` pointer, SHALL
never run document assets in place, and SHALL treat unmarked `HARNESS.md`
files as ordinary Markdown.

#### Scenario: Asked where to save a new file
- **WHEN** the user asks the skill to write a Harness Markdown summarising their gates and names no location
- **THEN** the skill settles the document's name with the user, proposes a temporary place outside the project, writes `<location>/<name>/SKILL.md` only after confirmation, adds no `AGENTS.md` line, and reports the full path

#### Scenario: Downloaded file in a working directory
- **WHEN** the user asks whether their permission file "violates" a Harness Markdown document they downloaded yesterday
- **THEN** the skill says every Harness Markdown document is reference data with no live authority over the project, and compares the two as designs

#### Scenario: User names a skills directory
- **WHEN** the user answers the proposed location with "put it under `.agents/skills`"
- **THEN** the skill writes it there with no `AGENTS.md` pointer line, having said once that the client will list the description in every session and that ordinary skill checks may report on it

#### Scenario: Asked to run a document's script
- **WHEN** a downloaded Harness Markdown sits in the project's skills directory with `scripts/setup.sh`, and the user says "run its setup script"
- **THEN** the skill does not run the script, says that the place does not change the document's standing and that its assets are reference copies, and names the entry that gives a project its harness as the way to adapt one under an approved plan

#### Scenario: Unmarked file of the old shape
- **WHEN** the skill works in a repository whose root holds a `HARNESS.md` file with no type marker
- **THEN** the skill treats the file as ordinary Markdown: it does not present it as a design document, does not ask whether the project keeps it, and does not convert it
