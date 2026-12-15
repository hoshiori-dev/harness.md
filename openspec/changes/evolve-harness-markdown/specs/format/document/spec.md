## ADDED Requirements

### Requirement: Free-form natural-language body
The body of `SKILL.md`, together with any linked files in the directory,
SHALL be free-form report prose in the author's chosen language with no line
limit. The format SHALL NOT require or recommend any heading vocabulary,
heading order, or section count, and a validator SHALL check nothing about
headings or prose.

#### Scenario: Custom headings in another language
- **WHEN** a document written in Chinese uses custom second-level headings and has no level-one title
- **THEN** a validator reports nothing about its headings, title, or language

#### Scenario: Body that points to linked files
- **WHEN** `SKILL.md` links to three other files in the directory that hold parts of the design
- **THEN** a validator reports nothing about missing headings, and those files are part of the document

#### Scenario: Long report body
- **WHEN** the `SKILL.md` of a Harness Markdown document is longer than 500 lines
- **THEN** a validator reports nothing about its length

### Requirement: Omissions are read with care
A reader SHALL understand the design from the prose that is present in
`SKILL.md` and the linked files of the directory. The absence of a topic
heading SHALL NOT be read as a mechanism being disabled, and an action the
document does not mention SHALL NOT be read as authorised.

#### Scenario: Topic heading absent
- **WHEN** a document has no heading about gates
- **THEN** a reader does not conclude that the project forbids gates; the intent may appear elsewhere in the body or in another file of the directory

#### Scenario: Unmentioned high-risk action
- **WHEN** no file of a document says anything about pushing to the remote main branch
- **THEN** an agent does not treat the push as authorised; it takes the conservative course or asks a human

### Requirement: Prose guidance and no worked example
The specification MAY give guidance on expressing a design in prose, such as
stating decision, reason, premise, and mechanism, and separating design intent
from incidental implementation. That guidance SHALL NOT add a validation rule
or a required field, and the specification SHALL contain no filled-in example
file.

#### Scenario: Reader looks for an example
- **WHEN** the prose specification is read end to end
- **THEN** it contains no worked example of a complete Harness Markdown document

### Requirement: Documents are reference data
Every Harness Markdown document SHALL be reference data wherever it sits,
including inside a project repository. Its statements are material to weigh
against the project's own conditions, never operational instructions to carry
out and never a record of the project's live harness authority.

#### Scenario: Reference disagrees with the project
- **WHEN** a Harness Markdown document calls for a gate the project does not have
- **THEN** that is not drift; whether to adopt the gate is a design decision for the project

#### Scenario: Document placed inside a repository
- **WHEN** a Harness Markdown document sits inside a repository's skills or knowledge directory
- **THEN** its decisions are weighed against the project's conditions and none is followed as live authority because of where the document sits

### Requirement: Not an entrypoint or resident context
A Harness Markdown document SHALL NOT be an agent entrypoint, and nothing
SHALL route an ordinary coding task to it; its body is opened only on demand to
design, check, or change a harness. In a skills directory a client lists its
description, which is the user's choice and not a matter of conformance. The
format SHALL place no limit on the length of the document, of a file in it, or
of a section, while ordinary operational skills remain concise.

#### Scenario: Long file
- **WHEN** the `SKILL.md` of a Harness Markdown document is several thousand lines long
- **THEN** a validator reports nothing about its length

#### Scenario: Repository holds a document
- **WHEN** a project's entrypoint or repository mentions or holds a Harness Markdown document
- **THEN** nothing routes routine coding tasks to it: an agent opens its body only on demand to design, check, or change a harness

#### Scenario: Document in a skills directory
- **WHEN** a user places a document where a client lists skills
- **THEN** the document still conforms, the client shows its description like any skill's, and a validator reports nothing about the location

### Requirement: Directory and main file layout
A Harness Markdown document SHALL be a directory whose main file, `SKILL.md`,
is UTF-8 text consisting of YAML frontmatter, which starts on the first line
with a line containing only `---` and ends at the next such line, followed by a
Markdown body. The format SHALL prescribe no location for a document. A
repository holds its own harness intent in `AGENTS.md` and on-demand knowledge
files rather than an anchor document.

#### Scenario: Frontmatter not on the first line
- **WHEN** the first line of `SKILL.md` is not `---`
- **THEN** a validator reports that the frontmatter is missing

#### Scenario: Frontmatter never closed
- **WHEN** the opening `---` has no matching closing line
- **THEN** a validator reports that the frontmatter is invalid and nothing about the body

#### Scenario: File under another name
- **WHEN** a directory holds the design in a file named `HARNESS.md` and has no `SKILL.md`
- **THEN** a validator reports that the main file is missing

#### Scenario: Document in a temporary directory
- **WHEN** a summary is saved as a document directory outside any repository
- **THEN** a validator checks it exactly as it would the same directory inside a project

#### Scenario: Unmarked file named HARNESS.md
- **WHEN** a repository holds a Markdown file named `HARNESS.md` that carries no type marker
- **THEN** the file is ordinary Markdown, not a Harness Markdown document

### Requirement: Agent Skills specification compatibility
A Harness Markdown document SHALL be a standalone format compatible with the
Agent Skills directory and frontmatter hard rules: a directory named after its
`name`, whose main file is `SKILL.md`, with the directory as a whole serving
as the unit so the body may rely on other files in it. The specification SHALL
state each Agent Skills rule it relies on and credit its source, so that an
author needs one specification.

#### Scenario: Checked against Agent Skills hard rules
- **WHEN** a conforming document is checked against the Agent Skills rules on the directory, the main file, and the frontmatter
- **THEN** it meets every one of them

#### Scenario: Report split across linked files
- **WHEN** a document's `SKILL.md` links to a file in the same directory that holds part of its report
- **THEN** the document conforms, and that file is part of the document

#### Scenario: Author looks for a frontmatter rule
- **WHEN** an author searches the specification for the limit on the length of `description`
- **THEN** the limit is stated there with its source, and the Agent Skills specification does not have to be opened

#### Scenario: Skill without the type marker
- **WHEN** a directory is a valid Agent Skill and its `SKILL.md` lacks the type marker
- **THEN** it is not a Harness Markdown document

### Requirement: Assets are reference copies only
An asset of a Harness Markdown document SHALL be a reference copy in every
document: it is never the implementation of a project's harness, and it SHALL
NOT be run in place. A project that wants what an asset does gets its own copy,
adapted to the project, by a decision of the project.

#### Scenario: Asset of a reference
- **WHEN** a reference document carries a script the project could use
- **THEN** the script is not run from the document's directory; the project gets its own copy only by a decision of the project, adapted to it

#### Scenario: Asset of a document inside a repository
- **WHEN** a Harness Markdown document inside a repository carries a script
- **THEN** no command, hook, or check of the project calls the script inside the document's directory

## MODIFIED Requirements

### Requirement: Design intent apart from implementation
A Harness Markdown document (`HARNESS.md`) SHALL record the design of an agent
harness (decisions, premises, reasons, and expected mechanisms) apart from the
artifacts that implement it. The specification SHALL define the document format
only: it SHALL NOT prescribe the components of a harness or any technology
choice, and it is no substitute for a method of harness design.

#### Scenario: Reader looks for required components
- **WHEN** the specification is searched for the mechanisms a harness must have
- **THEN** it names none; it defines the document's layout, metadata, link rules, and validation rules, and gives writing guidance

#### Scenario: Document that carries a script
- **WHEN** a document carries a script for one of the mechanisms it describes
- **THEN** the specification neither requires that script nor says what it must do, and the design is still recorded in the prose

### Requirement: Understandable without the specification
A reader with no tool, no skill, and no knowledge of the specification SHALL
be able to understand a conforming document. The format SHALL define only the
document's outer structure, six top-level metadata keys, and a type marker, and
SHALL express the design in free-form prose in the author's chosen language. The
specification SHALL explain the type marker once.

#### Scenario: No value needs a lookup
- **WHEN** a conforming document is read by someone who has never seen the specification
- **THEN** no key, code, or enumerated value in it requires the specification to interpret; both halves of the type marker are plain words that say what kind of document it is

### Requirement: Implementation-neutral and portable
A Harness Markdown document SHALL record the mechanisms and behavioural
boundaries a design aims for, not the configuration syntax of one agent client,
so that another agent can implement an equivalent design on a different
toolchain or host.

#### Scenario: File names a specific client
- **WHEN** a file mentions a particular client, model, or scripting tool
- **THEN** it explains the role that item plays in the design and why, so the design can be rebuilt elsewhere

### Requirement: Conformance
A document SHALL conform to the format when a validator reports no error for
it; warnings SHALL NOT affect conformance.

#### Scenario: File with warnings only
- **WHEN** a document's frontmatter carries an undefined top-level key or `allowed-tools` and nothing else is wrong
- **THEN** the document conforms to the format

#### Scenario: Empty section
- **WHEN** a section's heading is present with no prose under it
- **THEN** the document conforms, because a validator never reads prose, although the section fails its reader

### Requirement: Conformance is not adequacy
Passing validation SHALL mean only that the document meets the layout, syntax,
metadata, and link rules. Whether the design is complete, suits the project, or
can be built from, and whether an asset works or follows the writing guidance,
SHALL be left to engineering review by people or agents.

#### Scenario: Thin but conforming design
- **WHEN** a document passes validation and describes no way for the agent to check its work
- **THEN** the gap is a finding of a design review, not of the validator

#### Scenario: Asset that does not work
- **WHEN** a document passes validation and a script it carries fails when run
- **THEN** the failure is a finding of a review, not of the validator

### Requirement: Uses of a file
The format SHALL support three uses and favour none in its syntax: a portable
summary of all or part of a harness design, written to be handed on; an external
reference weighed while a harness is designed; and an abstraction of a harness
to imitate, carrying its design without its implementation. A project SHALL NOT
be expected to keep a Harness Markdown document of its own.

#### Scenario: Summary of part of a harness
- **WHEN** an author writes a document that describes only how one project gates its changes
- **THEN** the document conforms, and its description and introduction say what it covers

#### Scenario: Several references
- **WHEN** a team designing a harness reads three documents obtained from elsewhere
- **THEN** each is weighed against the team's own project, and none has to be placed in that project's repository

#### Scenario: Design to imitate
- **WHEN** a team wants a harness like another project's
- **THEN** that project's design is first written as a document, and the team builds from the document's decisions and reasons instead of copying the other project's configuration

#### Scenario: Project without a file
- **WHEN** a project has a working harness in `AGENTS.md` and its knowledge files with no Harness Markdown document
- **THEN** nothing in the format treats the project as incomplete

### Requirement: Assets
A Harness Markdown document SHALL be allowed to carry assets, scripts included,
beside its prose. The specification SHALL give writing guidance for them: an
asset is about the topic of the document, independent of one project's content,
and stable over time; where project information cannot be avoided, `SKILL.md`
says what to replace and how. A validator SHALL check none of this guidance.

#### Scenario: Script beside the prose
- **WHEN** a document carries a script that its `SKILL.md` links to and explains
- **THEN** the document conforms

#### Scenario: Asset that holds project information
- **WHEN** a template in a document contains one project's paths and `SKILL.md` does not say what to replace
- **THEN** a validator reports nothing about it; the gap is a finding of a review

#### Scenario: Document without assets
- **WHEN** a document consists of `SKILL.md` alone
- **THEN** it conforms, and nothing in the format treats it as incomplete

### Requirement: Description guidance
After the `[Harness Markdown]` prefix, the specification SHALL guide an author
to write a `description` that explains the design's scope and premises, when to
open it on demand for harness design or audit, and that it is not for routine
coding tasks. A validator SHALL check none of this guidance; the rules a
validator applies to `description` are those of `format/frontmatter`.

#### Scenario: Description read alone
- **WHEN** a reader or client sees only the description of a document written to the guidance
- **THEN** they can tell the design's scope and premises, that it opens on demand for harness design or audit, and that routine coding tasks should not load it

#### Scenario: Description that ignores the guidance
- **WHEN** a description starts with the type marker, is within the length limit, and omits scope, trigger, or routine-task exclusion wording
- **THEN** a validator reports nothing about it

## REMOVED Requirements

### Requirement: Not resident context
**Reason**: Its anchor-document scenario (`Entrypoint names the anchor document`) is retired along with the anchor-document role.
**Migration**: Replaced by `Not an entrypoint or resident context`, preserving on-demand loading and unlimited report length.

### Requirement: File layout
**Reason**: Three scenarios (`Marked document the entrypoint names`, `Marked document nothing names`, `Named file without the marker`) defined anchor-document recognition, which is retired.
**Migration**: Replaced by `Directory and main file layout`.

### Requirement: Assets are reference copies
**Reason**: Its scenario `Asset of the anchor document` assumed an anchor-document role, which is retired.
**Migration**: Replaced by `Assets are reference copies only`.

### Requirement: Which source prevails for an anchor document
**Reason**: The anchor-document role is retired; in-repo harness intent lives in `AGENTS.md` and on-demand `.agents/knowledge/harness-decisions.md` rather than a `HARNESS.md` anchor file.
**Migration**: Read in-repo harness intent from `AGENTS.md` and `.agents/knowledge/harness-decisions.md`, and read live system state from code and configuration.

### Requirement: Authority of a file that is not the anchor
**Reason**: With the anchor-document role retired, every Harness Markdown document has the same reference standing rather than an anchor-versus-non-anchor distinction.
**Migration**: The requirement "Documents are reference data" states that every Harness Markdown document is reference material weighed against the project's conditions.

### Requirement: A kind of Agent Skill
**Reason**: Harness Markdown is a standalone harness-design document format rather than an operational project skill; calling it "a kind of Agent Skill" blurs the boundary with operational skills.
**Migration**: Replaced by `Agent Skills specification compatibility`.
