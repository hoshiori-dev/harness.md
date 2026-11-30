# HARNESS.md Format Specification

Version: `1.0.0` (the specification itself is versioned with Semantic Versioning)

`HARNESS.md` is a document format for representing, storing,
and exchanging the design of an agent harness in software engineering.
Its core purpose is to record how a coding agent runs in a particular project,
what knowledge it obtains, which tools it calls, how it verifies its work,
which deterministic checks protect it,
and within what limits of authority it acts on its own.
A `HARNESS.md` is a special kind of [Agent Skill](https://agentskills.io/specification) that also follows this specification:
a directory named after its `name`,
whose main file is `SKILL.md`.
Throughout this specification,
"a `HARNESS.md`" names the directory as a whole,
and "its `SKILL.md`" names that main file.
This specification defines the document's layout and syntax,
its metadata contract,
the recommended body vocabulary,
and the validation rules,
and gives writing guidance.
A Chinese version is kept beside it as `spec.zh.md`;
where the two differ in detail, this English specification takes precedence.

## 1. Background, definitions, and positioning

In real software engineering,
a coding agent's basic ability to read and write files and run commands
does not mean that it can take
on the development tasks of a specific project directly, safely,
and with high quality.
To finish work independently in an engineering environment,
an agent first needs to understand the objective conditions
and boundaries of the project,
and then depends on a set of external mechanisms
that work together to obtain context, call tools, observe the system's feedback,
intercept defects, and follow the rules of collaboration.

A considerable part of these supporting conditions cannot be reliably inferred
by an agent from source code analysis
or from the model's own general knowledge alone.
Examples are the team's capacity for human review,
the organisation's internal branching and release conventions,
non-public internal APIs and architecture documents,
the business cost of a failure, the project's expected maintenance period,
and the particular engineering trade-offs the team has formed
over a long evolution. Without a clear record of the design,
an agent either keeps probing at key boundaries,
even acting beyond its authority,
or keeps interrupting its task to ask for human intervention
because it lacks enough information.

The collection of runtime environment, information channels,
means of verification, and limits of authority built around a coding agent
is called an **agent harness** (harness for short).
In a specific repository,
the implementation of a harness is usually spread over several places:
the entrypoint file (such as `AGENTS.md`
or a client-specific instructions file), domain knowledge documents,
scripts and task entries, MCP servers or tool registration configuration,
credential and sandbox policy, Git hooks, automated tests, and CI pipelines.
These artifacts are what make the harness actually run,
but in themselves they usually show only the final commands
and configuration of "how to do it",
and do not record the premises and trade-offs of "why it was designed this way".
At the same time, concrete artifacts inevitably carry the historical accidents,
scripting habits, and platform-specific limits of the original project;
if one repository's configuration files
are copied directly, as they are, into another project, mismatched dependencies,
outdated rules, and irrelevant engineering complexity
are very easily brought into the new environment along with them.

`HARNESS.md` aims to solve the problem of separating design intent
from concrete implementation.
The role it plays for an agent harness is similar to the role a `DESIGN.md`
or an architecture design document plays for a software system:
it carries the harness's design decisions, the premises under which they apply,
the reasons for the trade-offs,
and the expected mechanisms in structured metadata and a natural-language body.
By abstracting the design into a document format that is independent of any concrete runtime configuration,
`HARNESS.md` becomes a representation of a design that can be stored, versioned,
and exchanged across projects.
Just as a general data-exchange format allows different systems to pass data
without sharing their internal implementation,
`HARNESS.md` allows different teams and projects to pass harness designs
between them, to be implemented again by the receiving person
or agent according to the target project's actual technology stack
and constraints.
A `HARNESS.md` may also carry reference assets,
such as scripts or templates,
beside its prose to carry or illustrate a design decision.
The design recorded in prose stays the subject:
an asset is supporting material to adapt into a target project,
and copying another project's configuration as it is remains what the format warns against.

In a project's body of documentation,
different documents address their own audiences and moments of use,
and complement rather than replace one another:

* **`README.md`**: mainly for human developers and users;
  it introduces the project's features, how to get started quickly,
  and the everyday development workflow.

* **`AGENTS.md` or an equivalent entrypoint file**:
  mainly for an agent carrying out everyday coding tasks in the repository;
  it provides the immediate instructions, common commands,
  and knowledge index that have to be loaded for every task.

* **Ordinary skills, MCP, and client configuration**:
  concrete extensions of capability or means of runtime control,
  used to inject steps,
  tool interfaces,
  or permission limits into an agent under particular trigger conditions;
  ordinary skills are kept short for frequent triggering and are not suited to holding,
  at length,
  the overall design reasoning that cuts across layers.

* **`HARNESS.md`**: mainly for **the people or agents who build, migrate,
  review, and improve an agent harness**;
  it preserves the overall design intent, the background assumptions,
  and the causal relations between the mechanisms.

This specification defines only the document's layout,
its metadata contract,
the recommended section vocabulary,
and the mechanical validation rules,
together with writing guidance.
It does not prescribe "which components an excellent harness must contain",
does not mandate any engineering technology choice,
and does not replace a concrete methodology of harness design.
Even when a document carries a script or other asset for a mechanism it describes,
the specification neither requires that asset nor prescribes what it must do,
and the design is still recorded in prose.

## 2. Format goal and design principles

This format specification has only one core goal:
**an author may rely on this specification to write a well-formed `HARNESS.md`;
but understanding a `HARNESS.md` should not depend on this specification,
nor on any particular skill, MCP, client, or parsing tool.**

An author (whether a human engineer or a coding agent)
who writes the document by following this specification
can produce a document with a predictable structure and consistent metadata,
which is convenient for tools to search, archive, and validate.
A reader (whether a developer taking over the project or an agent
in another environment), even one who has never come across this specification,
can directly understand the harness design the document describes, and build,
assess, or rework a harness accordingly,
provided they are able to read an ordinary Markdown technical document.

Around this core goal,
the format establishes the following four design principles:

1. **Lightweight constraints.**
   The specification defines only the outer structure of the directory and its `SKILL.md`,
   six top-level metadata keys,
   a two-part type marker,
   and the basic rules for recognising headings and internal links.
   Lightweight means that the specification itself has very few mechanical constraints,
   not that the length of a document is limited;
   to explain the design clearly,
   `SKILL.md` and the other files in the directory may be of any length.

2. **Free-form body.**
   The whole directory is the unit:
   the design content of a harness is written in natural language in the Markdown body of `SKILL.md` and in any other Markdown files it links to,
   and the directory may also carry reference assets beside the prose.
   The specification has no required section,
   in `SKILL.md` or in another file,
   prescribes no form fields that must be filled in,
   and does not restrict authors from freely adding,
   removing,
   or combining extra sections as the project needs.

3. **Self-explanatory.** The metadata key names,
   the recommended section headings,
   and the design narrative in the body should all be understandable
   from common sense and context. Authors should explain specific terms,
   background conditions, and design reasons clearly in the body,
   so that readers can understand the whole design
   without consulting an external format manual.
   The two values of the type marker (`[HARNESS.md]` and `harness-design`) are plain words chosen for the same reason:
   no key,
   code,
   or enumerated value requires consulting this specification to interpret.

4. **Implementation-neutral and portable.**
   A `HARNESS.md` records the engineering mechanisms and behavioural boundaries
   that are expected to be achieved,
   not the proprietary configuration syntax bound
   to one particular agent client.
   Even when a document mentions a specific client, model, or scripting tool,
   the emphasis is on explaining the role it plays in the overall design
   and the reason, so that other agents
   can implement the design again equivalently on a different toolchain
   or host environment.
   Where a document carries a script,
   template,
   or other asset,
   that asset is material that carries a design decision rather than an implementation to run in place:
   the design stays the subject,
   and copying another project's configuration as it is remains what the format warns against.

To raise the efficiency of exchange across projects
while keeping the body free-form,
section 5 of this specification provides a recommended vocabulary
of second-level sections and an order for them.
The vocabulary is not a closed semantic taxonomy,
nor a checklist for judging whether a design is acceptable,
but a set of shared section signposts.
When different documents use the same English headings (such as `Context`,
`Environment`, `Gates`, `Authority`)
to organise similar subjects,
human readers and coding agents
can both locate the information they care about in a long document more quickly.
The recommended order, meanwhile, follows semantic dependency,
from overall background and constraints, to requirements on code and structure,
and then to running mechanisms and long-term evolution,
so that the premises set out earlier naturally support the specific design
that follows.

Precisely because the shared vocabulary serves readability and predictability
and is not enforced by machine,
this specification strictly distinguishes "format conformance errors (Error)"
from "advisory warnings (Warning)".
Violating the directory layout,
the frontmatter contract,
the type marker,
or the Agent Skills hard rules makes a document non-conforming;
departing from the recommended heading structure,
using an undefined top-level key or `allowed-tools`,
or leaving a broken internal link or an unlinked file in the directory produces only a warning,
which reminds the author to check whether it was intended,
and never causes a `HARNESS.md` with sound content to be judged invalid.

## 3. Use and lifecycle

Over the actual engineering lifecycle, a `HARNESS.md` goes through creation,
handover, expansion into an implementation, retention for reference,
drift checking, and iterative revision.
A project team may decide how to use and dispose of the document according to its own needs;
the format stays neutral towards the different ways of use
and does not favour any one mode in its syntax.
Most often a document is a **portable design**, used in one of three ways:
as a summary written to be handed on, as a reference brought in from outside,
or as the abstraction of a harness a team wants to imitate.
A project may also keep one as its **anchor document**.
No project needs a `HARNESS.md` of its own;
keeping one is a decision a project takes explicitly.

In any of these uses,
a `HARNESS.md` is not an agent entrypoint,
nothing routes an ordinary task to it,
and its body is opened only to design,
check,
or change a harness.
An agent does not load its body for everyday business coding,
bug fixing,
or writing routine tests.
The format prescribes no location:
a document may sit in a knowledge folder,
or in a skills directory where the client lists its description as it does for any skill.
Placing a document in a skills directory is the user's choice and not a matter of conformance.
Usually a person or an agent reads or writes a `HARNESS.md` on demand only in the following kinds of situation:

1. **Writing or revising a document**:
   drafting a harness design or updating an existing one,
   including summarising the harness of an existing project so that it can be handed on.

2. **Designing or building a harness with one or more documents as a reference**:
   weighing the design decisions set out in those documents against the target project's conditions,
   and generating or completing the repository's configuration,
   documents,
   and scripts from what is adopted.

3. **Checking the harness for drift**
   (only where a project keeps an anchor document):
   after the project has gone through several rounds of evolution,
   checking whether the repository's existing entrypoint file, scripts,
   permission settings, and gates have departed from the design intent
   recorded in the anchor `HARNESS.md`,
   or whether there are mechanisms the design requires
   that were never put in place.

4. **Improving the harness deliberately**
   (only where a project keeps an anchor document):
   when engineering conditions change (for example, a new tool is introduced,
   the boundary of autonomy is adjusted,
   or a recurring collaboration defect is found),
   first assessing and revising the design in the anchor `HARNESS.md`,
   and then updating the implementation artifacts in the repository to match.

### 3.1 Use as a portable design

A team may write down all or part of a project's harness design as a summary
so that it can be handed to others.
A design may be written as one document or as several;
when a document covers only part of a harness,
its `description` field and its general introduction state what it covers.

When a project designs or reworks its own harness,
the people and agents doing so may read one or more documents obtained from a public design repository (a hub) or from other projects.
Such a reference is read wherever it is;
it does not have to be placed in the target project.
Its decisions are weighed against the target project's own conditions
(the reference's `Context` records what it assumes).
The agent then turns what is adopted into actual artifacts
of the current repository (for example, generating an `AGENTS.md`,
configuring check scripts, and setting up permission rules and CI gates).

When a team wants a harness like that of another project,
the other project's design is first written as a document,
so that the team inherits the decisions and the reasons for them
rather than the incidental details of that project's implementation.
This is the case section 1 already describes,
where copying configuration files between repositories
carries mismatched dependencies, outdated rules,
and irrelevant complexity along.

### 3.2 Use as an anchor document

A project may decide to keep a `HARNESS.md` in its repository for the long term,
as the authoritative basis of the project's harness design.
This is a deliberate choice,
not the default.
The format prescribes no directory for it:
a project may keep it in a knowledge folder,
in a skills directory,
or in any other directory it chooses.
An anchor document is recognised by two conditions together,
wherever it sits:
it carries the type marker (section 4.2),
and the project's entrypoint names it.
Naming the anchor document in the entrypoint identifies where the design lives without routing ordinary tasks to it:
an agent still opens its body only to design,
check,
or change the harness.
A type-marked document that sits in the repository without being named by the entrypoint is not the anchor document.
Likewise,
a Markdown file named by the entrypoint that lacks the type marker (even one called `HARNESS.md` in the repository root) is ordinary Markdown:
neither a `HARNESS.md` nor an anchor document.
In this mode the document normally stays stable,
like an engineering charter,
and is not changed frequently along with everyday business feature development.

### 3.3 Context cost and the trade-off on length

Although a `HARNESS.md` uses the Agent Skill directory structure,
it deliberately does not follow the usual authoring practices for ordinary skills:
the format sets no upper limit on the length of a `HARNESS.md`,
of any file in it,
or of a section;
its `description` is not written behaviour-first;
and its prose is not compressed for agents.
This follows directly from how rarely it is opened.
An entrypoint file (such as `AGENTS.md`) is read into context when every everyday task starts,
and an ordinary skill that triggers often occupies the context window each time it runs,
so both must be short and condensed to avoid crowding out the space for everyday work.
A `HARNESS.md` is not that kind of skill:
it is opened rarely,
only when designing,
checking,
or changing a harness,
and its body consumes no context capacity while it is not open.
(Where a user places a document in a skills directory,
the client lists its `description` in the session catalogue,
as with any skill;
the body itself stays closed.)

But this does not mean that reading on demand has no cost.
When an agent carries out a task of building,
reviewing,
or refactoring the harness,
once it opens a `HARNESS.md`,
the files it reads still occupy the context window of that task and affect the efficiency of information retrieval.
Setting no limit on length in the format is meant to allow authors to write out the necessary engineering premises,
reasons for trade-offs,
and boundary conditions thoroughly:
what matters is the design and its trade-offs,
and a moderate amount of clear causal explanation can significantly reduce wrong guesses and rework during building and evolution.
A good `HARNESS.md` should pursue information density and structural clarity,
and be written until a reader can understand and build the expected harness from the document together with the project's code,
rather than piling up irrelevant preamble.

### 3.4 Boundaries of authority: which source prevails

When a `HARNESS.md` is kept in the repository as an anchor document,
there is a clear boundary of responsibility and authority
between it and the project's code and configuration files:

* **Design intent follows `HARNESS.md`.**
  The entrypoint file, knowledge documents, hooks, scripts,
  and gate configuration that implement the harness in the repository
  are all artifacts of this design.
  When the structure or rules these artifacts exhibit
  are inconsistent with what `HARNESS.md` records,
  the system has undergone design drift:
  either the artifacts should be repaired
  so that they conform to `HARNESS.md` again,
  or `HARNESS.md` should be formally revised once the new practice
  has been confirmed to be more reasonable.

* **System state follows the code and the actual configuration.**
  What action a command actually performs at present,
  whether a directory or file really exists in the repository,
  and which checks the CI pipeline actually runs at this moment
  can be answered only by the current state of the codebase, scripts,
  and configuration files. No person or agent may,
  without verifying the actual state of the repository,
  take a design description in `HARNESS.md` directly as a runtime fact
  that is already in effect in the system.
  Likewise,
  if the anchor document carries a script and the project runs a different one for the same purpose,
  what the project actually does is read from the project's own script,
  never from the asset.

* **Assets are reference copies.**
  An asset inside a `HARNESS.md` is a reference copy in every document,
  a project's anchor document included:
  it is never the implementation of a project's harness,
  and is never run in place.
  No command,
  hook,
  or check of a project calls a script inside a `HARNESS.md` directory.
  A project that wants what an asset does takes its own copy,
  adapted to the project,
  by a decision of the project.

A `HARNESS.md` that a project has not adopted as its anchor document has no authority over that project,
wherever it sits,
including inside the project's own repository,
a knowledge folder,
or a skills directory.
Its statements are material to weigh against the project's own conditions,
never instructions to carry out and never a record of the project's intent;
a difference between such a document and the repository is not design drift.

## 4. Document layout and metadata

So that a design document can be read directly as ordinary text by people and agents,
and can also be reliably recognised and distributed by indexing tools,
code repository platforms,
and design hubs,
a `HARNESS.md` follows the hard rules of the [Agent Skills specification](https://agentskills.io/specification) on directory layout,
main file name,
and frontmatter.
Each of those rules is written out in full below so that an author needs only this specification.
Its main file,
`SKILL.md`,
has two parts:

1. **YAML frontmatter**:
   at the start of `SKILL.md`,
   used only to hold the document's identity,
   type marker,
   and basic metadata.

2. **Markdown body**:
   immediately after the frontmatter,
   used together with any other files in the directory to carry all of the concrete harness design content.

### 4.1 Directory layout, basic syntax, and location

A `HARNESS.md` is a directory named after its `name` field,
containing a main file named `SKILL.md` (both rules come from the [Agent Skills specification](https://agentskills.io/specification)).
A directory that holds the design under another file name (such as `HARNESS.md`) and has no `SKILL.md` does not conform.

`SKILL.md` must be a plain-text file encoded in UTF-8.
The YAML frontmatter must start on the first line of `SKILL.md`;
the opening delimiter line and the closing delimiter line are each three hyphens (`---`) on a line of their own.
The content between the two delimiter lines must parse as a valid YAML mapping (a collection of key-value pairs).
All text after the closing delimiter line belongs to the Markdown body.
If the opening delimiter line has no matching closing delimiter line,
the frontmatter is invalid and no body exists.
A validator must accept the following harmless variations:
a UTF-8 BOM at the start of `SKILL.md`,
spaces and tabs at the end of a delimiter line,
and CRLF line endings.
When writing `SKILL.md`,
however,
it is recommended to use UTF-8 encoding without a BOM and clean `---` delimiter lines.

This specification prescribes no location for a `HARNESS.md`,
whether it is an anchor document kept in a project,
a summary written to be handed on,
a reference obtained from elsewhere,
or an entry in a public or internal hub.
A validator checks a document directory in the same way wherever it sits.

The whole directory is the unit.
A document consisting of `SKILL.md` alone conforms,
and nothing in the format treats it as incomplete.
When a design uses additional files,
they live inside the same directory and are found through relative links from `SKILL.md` or from a Markdown file reached from it.
Following the [Agent Skills specification](https://agentskills.io/specification),
`scripts/`,
`references/`,
and `assets/` are recommended subdirectory names for organising supporting files;
they are never required and never checked by a validator.

### 4.2 Frontmatter fields and the type marker

The sole responsibility of the frontmatter is to say what this design document is;
it must not be used to carry specific design statements about the target project or the mechanisms of the harness.
Any content that concerns project constraints,
environment and tools,
limits of authority,
or workflow rules must be written in the Markdown body of `SKILL.md` or in linked Markdown files of the directory.

Following the [Agent Skills specification](https://agentskills.io/specification),
the format defines six top-level frontmatter keys:

| Key | Required | Type and value requirements | Meaning | Validation result |
| ----- | ----- | ----- | ----- | ----- |
| `name` | yes | non-empty string; 1 to 64 characters of ASCII lowercase letters, digits, and single hyphens, no hyphen at either end; equal to the directory name (from Agent Skills) | the identifier of this harness design | missing or empty: `key-missing` (Error); not a string: `key-type` (Error); length or characters invalid: `name-length` or `name-format` (Error); differs from directory name: `name-directory` (Error) |
| `description` | yes | non-empty string; at most 1024 characters (from Agent Skills); must start with `[HARNESS.md]` | says what the design is, whom it suits, and when it is worth opening | missing or empty: `key-missing` (Error); not a string: `key-type` (Error); over 1024 characters: `description-length` (Error); missing prefix: `marker-prefix` (Error) |
| `license` | no | string (from Agent Skills) | declares the licence of this `HARNESS.md` itself, or points to a licence file in the directory | not a string: `key-type` (Error) |
| `compatibility` | no | string; 1 to 500 characters when present (from Agent Skills) | notes environment or toolchain requirements, if any | not a string: `key-type` (Error); empty or over 500 characters: `compatibility-length` (Error) |
| `metadata` | yes (for `type`) | YAML mapping from strings to strings (from Agent Skills); must include `type: harness-design`; may include `version` and other keys | type marker, design version, and extension keys for a platform, tool, or organisation | missing or `type` absent or different: `marker-type` (Error); not a mapping or a value is not a string: `metadata-value` (Error) |
| `allowed-tools` | no | string (from Agent Skills) | tool pre-approvals in Agent Skills; not used by a design document | not a string: `key-type` (Error); present as a string: `key-allowed-tools` (Warning) |

Note that `license` describes the licence terms of this `HARNESS.md` design document itself,
which are not necessarily the same as the source code licence of the software project it is in.

Every `HARNESS.md` must carry a **type marker** in two halves,
both required:

1. `description` starts with the exact text `[HARNESS.md]` (case-sensitive).
2. `metadata.type` is the exact string `harness-design` (case-sensitive).

The marker has two halves because its two consumers read different things:
an agent scanning a skills list sees only `description` before opening the file,
whereas a tool reads structured `metadata`.
Together they identify a `HARNESS.md` without opening its body.
A valid Agent Skill whose `SKILL.md` lacks the type marker is not a `HARNESS.md`.

In YAML,
an unquoted `[` starts a flow sequence,
so writing `description: [HARNESS.md] ...` without quotes is not a YAML string and fails parsing as `frontmatter-invalid`.
Quote the value or write it as a block scalar (`description: >-`),
as in the skeleton below:

```yaml
---
name: <design-name>
description: >-
  [HARNESS.md] <What this design is, whom it suits, and when it is worth opening.>
metadata:
  type: harness-design
  version: "<design-version>"
---
```

After the `[HARNESS.md]` prefix,
authors should write a `description` that says what the design is,
whom it suits,
and when the document is worth opening,
so that a reader who sees only the description can tell whether to open the body.
Do not write the description in the behaviour-first style usual for an ordinary skill.
This guidance is not checked by any validator:
a validator checks only that `description` is a non-empty string of at most 1024 characters starting with `[HARNESS.md]`,
and reports nothing about the wording after the prefix.

### 4.3 Frontmatter rules and the metadata space

The rules for the top-level keys and `metadata` are as follows:

* **Required keys and type constraints**:
  `name` and `description` are required keys,
  and their values must be non-empty strings (a string containing only whitespace characters counts as empty).
  `license`,
  `compatibility`,
  and `allowed-tools` are optional keys;
  when present,
  their values must be YAML strings.
  Violating any of these requirements is a format error (Error).

* **Hard rules on `name`, `description`, and `compatibility`**:
  following the [Agent Skills specification](https://agentskills.io/specification),
  these limits are format errors (Error).
  `name` must be 1 to 64 characters long,
  must consist only of ASCII lowercase letters (`a-z`),
  digits (`0-9`),
  and single hyphens (`-`),
  must not start or end with a hyphen,
  must not contain two consecutive hyphens (`--`),
  and must equal the name of the directory holding `SKILL.md`.
  The format does not require `name` to match the first-level heading of the body.
  `description` must be at most 1024 characters long,
  the `[HARNESS.md]` prefix included.
  `compatibility`,
  when present,
  must be 1 to 500 characters long (an empty string is an error).
  All lengths are counted as Unicode code points,
  so a description of 600 Chinese characters counts as 600 characters even though it takes more than 1024 bytes in UTF-8.

* **Unknown keys, `allowed-tools`, and repeated top-level keys**:
  any top-level key other than the six defined keys (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`) produces a Warning (`key-unknown`),
  not an Error,
  and suggests moving the key under `metadata`;
  for a top-level `version` key,
  the warning points to `metadata.version`.
  When `allowed-tools` is present as a string,
  a validator reports a Warning (`key-allowed-tools`),
  whatever its value,
  and does not report `key-unknown`,
  because a design document is only read and grants no tools;
  if `allowed-tools` is present with a non-string value,
  a validator reports `key-type` alone.
  The same top-level key appearing more than once in the frontmatter is an Error (`key-duplicate`).

* **`metadata`, `metadata.version`, and extension keys**:
  following the [Agent Skills specification](https://agentskills.io/specification),
  `metadata` must be a YAML mapping whose every value is a string.
  If `metadata` is not a mapping,
  a validator reports `metadata-value` alone (without `marker-type`).
  If any key inside `metadata` holds a value that is not a string (a list, a nested mapping, a number, a boolean, or `null`),
  a validator reports `metadata-value` for that key.
  Note that YAML reads an unquoted `1.0` as a number,
  so numeric-looking values must be quoted.
  The version of a design lives at `metadata.version`;
  when present,
  it must be a string like every `metadata` value,
  its form and meaning belong to the author (for example `"alpha"`, `"2026-11"`, or `"3"`),
  and a validator neither interprets nor compares it and reports nothing about its wording.
  (This specification itself is versioned with Semantic Versioning,
  currently `1.0.0`.)
  Apart from `metadata.type` and the string-value rule,
  every key inside `metadata` belongs to whoever put it there:
  a format validator does not interpret or compare its value,
  and does not report keys inside `metadata` as unknown or repeated (even if a key is written twice or shares a name with a top-level key).
  Whichever external platform agrees on extension keys inside `metadata` (for example, a hub defining `tags` and `based-on` as comma-separated strings) checks them at its own intake or publishing stage;
  those rules belong to the platform and do not affect format conformance.

### 4.4 Supporting files and assets

A `HARNESS.md` may hold other files beside `SKILL.md` in its directory:
both additional Markdown files carrying prose and assets,
scripts included.

Any Markdown file in the directory reached by relative links from `SKILL.md` (or from another reached Markdown file) is part of the design with the same standing as the body of `SKILL.md`.
Any section,
recommended or custom,
may live in such a file.

Assets are allowed beside the prose and are always **reference copies**,
in a portable design and in a project's anchor document alike:
an asset is never run in place,
and a project that wants what it does adapts its own copy by a decision of the project.
When including assets,
authors should follow four points of writing guidance:

* An asset is about the topic of the document.
* It does not depend on one project's content.
* It stays stable over time.
* Where project-specific information cannot be avoided,
  `SKILL.md` says what to replace and how.

No validator checks this writing guidance;
gaps in an asset are findings of a review.

## 5. Body organisation and the recommended vocabulary

The Markdown body of `SKILL.md`,
together with any other files in the directory,
sets out the project's harness design in full.
The basic principle of the format for the body's structure is:
**the body is entirely free-form,
and there is no required section,
in `SKILL.md` or in another file.**

Authors may decide freely how to organise the body
according to the project's actual complexity, level of risk,
and habits of expression. To help authors draft,
and to let human readers and coding agents of different backgrounds
quickly form an expectation of the document's structure,
this specification provides a convention for the document's main title
and a shared vocabulary made up of thirteen recommended second-level sections.

### 5.1 The document's main title (H1) and the general introduction

It is recommended to use one first-level ATX heading
at the start of the Markdown body of `SKILL.md`
(for example `# Name of the project or harness`)
as the main title of the whole document.
The text of this first-level heading may be written freely and is not required
to match the `name` field in the frontmatter.
If the body of `SKILL.md` has no first-level heading at all,
or has more than one,
a validator gives a warning (Warning),
once for the document,
but this does not affect the document's format conformance.
First-level headings in other files of the directory are not counted.

After the first-level heading and before the first second-level heading,
it is recommended to write a general introduction directly
in natural-language paragraphs.
This introduction takes on the role of an overall overview,
and is usually used to explain:
who this harness serves,
what engineering goals it is centrally meant to achieve,
what it explicitly does not intend to bring under management,
and which key decisions are always reserved for humans.
This specification does not require the introduction to exist
and does not prescribe its length or format,
and a validator performs no check on whether the introduction exists
or on what it specifically says.

### 5.2 The recommended vocabulary of second-level sections

After the general introduction,
this specification defines
the following thirteen recommended second-level section headings (H2)
and their recommended order.
The table below lists the exact English name of each recommended heading
and a hint about the design content it can usually be used to express:

| Recommended order | Recommended second-level heading (case-sensitive) | Semantic hint for the section (not a requirement on content) |
| ----- | ----- | ----- |
| 1 | `Context` | The objective facts about the project, external conditions, business risks, maintenance period, and premises of collaboration that affect design decisions |
| 2 | `Invariants` | The global design constraints expected to hold at all times across tasks, and the bottom-line rules that must not be broken |
| 3 | `Style` | The preferences in code structure and engineering style established so that agents can understand, modify, and verify the code |
| 4 | `File Structure` | The layout of directories and key files the design expects the repository to have, and the responsibility each path carries |
| 5 | `Environment` | The runtime environment the agent is in, the tools, scripts, and MCP it can call, and the range of systems it can actually reach |
| 6 | `Knowledge` | The project knowledge and internal documentation sources the agent needs to consult in everyday work, and when it reads them |
| 7 | `Feedback` | Which commands the agent runs, and which output or state it observes, to check the correctness of its own changes |
| 8 | `Gates` | The gates and checking mechanisms that automatically intercept defects in a deterministic way at commit, merge, release, and similar stages |
| 9 | `Authority` | Which operations the agent may perform on its own, and which actions must ask for human confirmation or be completed by a human in person |
| 10 | `Completion` | How the goal is aligned before a task starts, and what conditions must be met for a piece of work to count as truly complete and deliverable |
| 11 | `Entropy` | How, in long-term evolution, deviations between harness artifacts, documentation, and the code implementation are identified and repaired |
| 12 | `Open Questions` | Matters in the current design that are not yet settled and are left for later practice to test or for the team to decide |
| 13 | `References` | The external materials and sources the author consulted or relied on when making this `HARNESS.md` design |

The order above follows a main line of logic from macro-level premises
to micro-level mechanisms and then to lifecycle evolution:
it first sets out the objective background the design sits in (`Context`)
and the overall requirements on the codebase itself (`Invariants`, `Style`,
`File Structure`); it then unfolds in turn the core running conditions
and control mechanisms that support an agent's autonomous work (`Environment`,
`Knowledge`, `Feedback`, `Gates`, `Authority`);
next it explains the criteria for closing a single task
and the mechanisms of long-term maintenance (`Completion`, `Entropy`);
and it ends with open questions and references (`Open Questions`, `References`).
This arrangement follows the dependencies between the concepts:
for example, only once the project's risk background (`Context`)
and the agent's environment and reachable range (`Environment`)
are clear can the degree of autonomy it should be given (`Authority`)
be reasonably defined.
But this order is meant to provide a predictable experience of reading
and generation, and does not prescribe the mechanical steps an agent takes
when executing a task.

### 5.3 Rules for section recognition, optionality, and extension

When recognising body sections,
validators and tools follow these explicit rules:

* **Exact match on an English second-level ATX heading in `SKILL.md`**:
  a recommended section is recognised only in `SKILL.md`,
  through a second-level ATX heading (such as `## Context`),
  and the heading text must match the English name in the table
  in section 5.2 exactly (case-sensitive);
  for the syntax details see section 7.4.
  Although the body paragraphs of a `HARNESS.md`
  may be written in Chinese or any other natural language,
  it is recommended that second-level headings themselves stay in English
  and untranslated, to guarantee that tools across languages
  and different agents recognise the section skeleton consistently.

* **A non-matching heading is treated as ordinary free content**:
  if a document writes one of the terms as a third-level heading
  (such as `### Context`), changes its spelling or case (such as `## context`),
  translates it into another language (such as `## 背景`),
  writes the heading inside a fenced code block,
  or writes it in another file of the directory,
  a validator does not recognise it
  as the corresponding recommended second-level section.
  Such headings are treated only as ordinary free body text or custom headings,
  and take no part in the order
  or duplicate checks of the recommended vocabulary.

* **All optional, adopted as needed**:
  all thirteen recommended sections in the table are optional.
  Authors need only pick and write the sections
  that have real expressive value for the current design;
  recommended sections that are not adopted are simply omitted,
  and a validator produces no error or warning for this.

* **Any extra sections are allowed**:
  authors may add any number of custom second-level headings
  or lower-level subheadings anywhere in the body (including between, before,
  or after the recommended sections) to express design content particular
  to the project.

* **The warning mechanism for order and repetition**:
  if the recommended second-level sections actually adopted in `SKILL.md` are not arranged in the relative order of the table in section 5.2 (for example, `Authority` is written before `Environment`),
  or the same recommended second-level section appears more than once in `SKILL.md`,
  a validator issues a warning (Warning),
  but this likewise does not break the document's format conformance.
  Headings in other files of the directory are never compared across files and do not count towards order or repetition.

* **Sections in other files**:
  the content of any section,
  recommended or not,
  may live in another file of the directory linked from `SKILL.md`,
  whether `SKILL.md` keeps the heading with a link or links the file from its introduction.
  Such a file is part of the design with the same standing as the body.
  A reader who needs a recommended section follows the links of `SKILL.md` to the file that holds it and reads it as that section,
  and must not treat the section as left out merely because `SKILL.md` lacks its text or its heading.
  A validator does not report where a section lives.

The recommended vocabulary **is not a form to be filled in**.
When reading a `HARNESS.md`,
readers and agents must understand the design
on the basis of the natural-language content in `SKILL.md` and the other files of the directory,
and must never treat the recommended sections
as a checklist of feature switches:
they cannot infer, merely because a document
does not write out a recommended heading (for example,
it has no separate `## Gates` or `## Entropy`),
that the project forbids gates or does not care at all
about long-term maintenance;
the relevant design intent may well already be merged
into the narrative of the introduction, of other recommended sections,
of custom sections,
or of another file in the directory.

## 6. Expressing design information in a free-form body

Because the body of a `HARNESS.md` is free text with no mandatory sections,
a format validator does not check for the author whether the body
is substantial or its logic self-consistent.
For a `HARNESS.md` to have real value in being passed across environments,
guiding construction, and supporting long-term maintenance,
its author needs to organise the design information effectively
in natural-language narrative.
This section sets out principles for expressing information in a free-form body;
these principles are a communication guide for authors and readers,
and **do not constitute any new machine validation rule
or required-field contract**.

### 6.1 Carrying causal context: decision, reason, premise, and embodiment

The core value of a harness design that can be migrated
and maintained lies not in listing scattered commands,
but in making clear the causal chain behind the design.
Whether it uses recommended sections or custom paragraphs,
a good design narrative usually lets the reader see the connections
on four levels: **what decision was made, why it was made this way,
what preconditions the decision depends on,
and through what mechanism or artifact it is expected to be embodied**.

Explaining "why" and "which premises it depends on" is the key
to supporting a design's evolution across projects.
Many constraints in engineering, an organisation's internal private knowledge,
and a team's preferred code style need to be written into `HARNESS.md` precisely
because they form the premises of the decisions behind concrete mechanisms.
For example:

* Because a core module is jointly maintained with an external compliance team
  and the cost of a change incident is extremely high (premise),
  the design requires all modifications touching
  that directory to pass a dedicated static check,
  and forbids agents to merge branches directly (decision and mechanism);

* Because the project is only an internal prototype expected to live
  for two months, with an engineer supervising
  in real-time pairing throughout (premise),
  the design decides not to configure complex pre-commit gates
  and an automated regression suite,
  and relies only on lightweight unit-test feedback (decision and reason).

When writing, an author may gather the global objective conditions
in the `Context` section,
or may explain the background reasons a mechanism depends
on right where the concrete mechanism is set out
(such as in `Gates` or `Authority`);
there is no need to repeat the same fact mechanically across several sections
for the sake of tidy form,
and still less to treat the various dimensions of background as a fixed table
that must be filled in item by item in `Context`.
Only when readers understand the premises a rule depends on can they,
when project conditions change in future or the design
is migrated to a new repository,
judge accurately which parts of the design need to be kept
and which should be adjusted or dropped.

### 6.2 Distinguishing design intent from incidental implementation details

When describing the mechanisms of a harness,
authors should consciously distinguish "design intent
at the architectural level" from "incidental implementation
in the current environment".

When a design is meant to be reused across projects or to guide evolution
over the long term, explaining "why a certain kind of knowledge entry,
means of feedback, or limit of authority is needed"
is usually more portable than directly pasting a piece of script code
in one particular language. For example,
explaining that "the agent should be able to verify quickly and locally,
through a single idempotent command,
whether a change breaks existing contracts"
helps a receiving agent rebuild an equivalent mechanism in a new environment
more than merely writing down a line of parameter invocation
for one particular framework.

On the other hand, staying implementation-neutral does not mean that the body
may contain only abstract principles.
If certain specific directory paths, entrypoint file names,
command-line interfaces, tool names,
or model-client features are themselves the target state
the design explicitly requires,
the author may perfectly well write them in specific detail in the body.
The key is to let readers understand which specific details
are contracts the design deliberately locks in,
and which are only the current way of implementing things,
cited to illustrate the intent.
When different parts of a repository take different approaches (for example,
the main application directory requires strict deterministic gates,
while the experimental `experiments/` directory allows relaxed checks),
it is enough to explain this local difference and its reasons directly
in the paragraph on the mechanism concerned.

The same distinction applies when a document carries a script,
template,
or other asset in its directory.
The design stays the subject:
an asset is material that carries a decision,
not a ready-made configuration to copy as it is or run in place.
A reader still takes the intent from the prose and adapts any asset into the target project's own code and conventions,
and copying another project's configuration verbatim remains what the format warns against.

### 6.3 Understanding the vocabulary as a whole, and the elasticity of its boundaries

The headings of the recommended vocabulary represent different perspectives
on the same harness, not classification boxes
that are sealed off from one another and mutually exclusive.
In actual engineering, environment capabilities, knowledge reading,
observed feedback, deterministic gates,
and authorisation to act are often closely interwoven,
and together they support the agent's working loop.

For example, the same command-line tool or test script exists
in the runtime environment as an available capability (`Environment`);
it is also the self-check the agent uses, after modifying code,
to observe whether behaviour meets expectations (`Feedback`);
it may at the same time be configured in the commit flow as a mandatory check
that intercepts defects (`Gates`);
and whether the agent may execute it with particular arguments involves
the limits of authority (`Authority`).
When organising the body,
authors should take as their standard whatever reads most naturally
and is easiest to understand for humans and agents:
they may write a tool's existence and purpose in `Environment`
and refer to it directly in `Authority` and `Feedback`;
or they may explain closely related mechanisms thoroughly together
in one core section, without breaking a complete line of logic into fragments
to fit the heading classification.

In everyday writing and reading,
the following common conceptual distinctions help keep things clear and orderly,
but they too are rules of thumb that aid understanding,
not exclusive format prohibitions:

* **Tool capability and authorisation to use**:
  when introducing tools (including MCP servers registered with the client,
  preinstalled platform CLIs, the project's own task scripts, and so on),
  explaining "which tools the environment provides,
  what external systems or credentials they can reach,
  and which tools are deliberately not provided" usually belongs
  to the depiction of the runtime environment (`Environment`);
  stipulating "under what conditions the agent may call them directly,
  without asking, to perform actions with side effects,
  and when it must stop for a human to decide" focuses on authority to act
  (`Authority`); and "how to use these tools to start, drive,
  and observe the system under development" serves the verification of work
  (`Feedback`).

* **`Knowledge` and `References`**: both mention documents or external material,
  but they serve different audiences.
  `Knowledge` describes the information sources an agent needs to consult
  when carrying out everyday development tasks in the project
  (such as the entrypoint file, architecture notes, API manuals,
  and when to consult them); `References` lists the external articles,
  standards, or upstream design sources the author consulted
  when writing this `HARNESS.md` design document,
  which is equivalent to the reference list at the end of a paper,
  and an agent usually does not need to read them in everyday coding work.

* **`File Structure` and the actual state of the directories**:
  whether it is described with a directory tree, a table, or prose,
  `File Structure` expresses the target layout and division of responsibilities
  that this design requires the repository to have,
  so it may include paths that have not been created yet
  but are planned to be generated by an agent;
  which files actually exist in the repository at present
  is answered by the file system itself.

### 6.4 Interpreting omissions and undeclared matters with caution

Because the body is free-form,
no `HARNESS.md` can exhaust every detail of an engineering project.
When parsing and applying a design document,
readers and agents should remain careful and restrained about omitted content:

1. **An omitted section does not mean a disabled mechanism**:
   as stated earlier, the absence of a recommended section means
   only that the author did not give the subject a section
   of its own under that standard heading;
   it cannot be inferred from this that the design rejects
   that kind of mechanism.
   Likewise,
   if `SKILL.md` links to a file in the directory for a subject and that file does not exist,
   the reader treats that subject as not stated rather than guessing its content.

2. **An action that is not mentioned is not authorised by default**:
   on safety and the limits of authority,
   if a document does not explicitly state
   that some high-risk or boundary-crossing operation
   (such as pushing to the remote main branch,
   modifying production configuration,
   or accessing a restricted external service)
   may be carried out by the agent on its own,
   the agent must not interpret it as authorised
   because the document "does not forbid it",
   but should adopt a conservative strategy in light of the project's background
   or confirm with a human.

3. **The adequacy of a design is judged by engineering review**:
   whether the feedback loops a `HARNESS.md` describes are closed,
   whether the strictness of its gates matches the project's risks,
   whether its information is enough for an agent to build a usable harness,
   and whether any asset it carries works and follows the writing guidance all belong to the domain of engineering design quality.
   These problems should be discovered and made good by people or agents
   through substantive assessment in the course of creating, migrating,
   or reviewing a harness,
   and are not ruled on mechanically by a document format validator.

## 7. Conformance and validation

The unit of validation is a directory (a `HARNESS.md`).
Whether a `HARNESS.md` conforms to this format specification is determined entirely by whether a format validator reports an error (Error):
**as long as a validator reports no Error for a directory,
the document conforms to this format specification.**
Warnings (Warning) give the author feedback on structural suggestions,
and do not affect conformance.

**Format conformance** and **design adequacy** must be clearly distinguished.
Passing format validation means only that the document satisfies the directory layout,
syntax,
metadata contract,
and heading rules defined by this specification.
Whether the harness design described in the prose is complete,
whether it suits the target project,
whether working engineering mechanisms can be built from it,
and whether any asset it carries works or follows the writing guidance are assessments at the level of engineering review,
and are not among the responsibilities of machine format validation.

This section lists every finding code a validator reports,
what it explicitly does not check,
its bounds on heading recognition and internal links,
and its command-line contract.

### 7.1 Errors (Error: cause non-conformance)

In any of the following cases,
a validator must report an Error with the code shown,
and the document is judged not to conform to this format.
Nothing about the Markdown body is an error.

1. **`encoding-invalid`**:
   `SKILL.md` is not valid UTF-8 text (the validator then reports this item only and checks nothing else for the directory);
   or a Markdown file reached from `SKILL.md` is not valid UTF-8 text (the validator reports `encoding-invalid` for that file,
   reads no links from it,
   and checks the rest of the directory).

2. **`main-file-missing`**:
   the directory has no `SKILL.md` file.
   The validator reports this item only,
   for the directory as a whole at line 1,
   and checks nothing else for that directory.

3. **`frontmatter-missing`**:
   `SKILL.md` does not start on its first line with an opening `---` delimiter line.

4. **`frontmatter-invalid`**:
   the opening `---` has no matching closing `---` delimiter line (in which case there is no body,
   and `frontmatter-invalid` is the only finding for the directory);
   or the content between the delimiter lines is empty,
   cannot be parsed as valid YAML,
   or is not a YAML mapping.
   When `description` starts with an unquoted `[HARNESS.md]` (which YAML reads as a malformed list),
   the validator reports `frontmatter-invalid` with a message saying to quote the value or use a block scalar.

5. **`key-missing`**:
   `name` or `description` is absent,
   `null`,
   an empty string,
   or a string containing only whitespace characters.
   When `description` is absent or empty,
   `marker-prefix` is not also reported.

6. **`key-type`**:
   `name`,
   `description`,
   `license`,
   `compatibility`,
   or `allowed-tools` is present with a value that is not a YAML string (for example a number, a boolean, a list, a mapping, or a `null` value on an optional key).
   When `allowed-tools` is not a string,
   `key-type` alone is reported (not `key-allowed-tools`).

7. **`key-duplicate`**:
   the same top-level key appears more than once in the frontmatter.

8. **`name-format`**:
   `name` contains characters other than ASCII lowercase letters (`a-z`),
   digits (`0-9`),
   and hyphens (`-`),
   starts or ends with a hyphen,
   or contains two consecutive hyphens (`--`).

9. **`name-length`**:
   `name` is longer than 64 characters (Unicode code points).

10. **`name-directory`**:
    `name` differs from the name of the directory holding `SKILL.md`;
    the message names both.

11. **`description-length`**:
    `description` is longer than 1024 characters (Unicode code points, the `[HARNESS.md]` prefix included).

12. **`compatibility-length`**:
    `compatibility` is present as a string that is empty (0 characters) or longer than 500 characters (Unicode code points).

13. **`marker-prefix`**:
    `description` is present as a non-empty string,
    but does not start with the exact text `[HARNESS.md]` (case-sensitive).

14. **`marker-type`**:
    `metadata` is absent,
    `metadata` has no `type` key,
    or `metadata.type` is not the exact string `harness-design` (case-sensitive).
    When `metadata` is present and is not a mapping,
    `metadata-value` alone is reported,
    without `marker-type`.

15. **`metadata-value`**:
    `metadata` is not a YAML mapping,
    or a value inside `metadata` is not a YAML string (for example a list, a nested mapping, a number such as an unquoted `1.0`, a boolean, or `null`).

### 7.2 Warnings (Warning: do not affect conformance)

In any of the following cases,
a validator should report a Warning with the code shown,
but the document still conforms to this format.
The four heading warnings (`title-missing`, `title-multiple`, `section-duplicate`, `section-order`) are read from `SKILL.md` only.

1. **`key-unknown`**:
   the frontmatter contains a top-level key outside the six defined keys (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`).
   The message suggests moving the key under `metadata`;
   for `version`,
   it points to `metadata.version`.

2. **`key-allowed-tools`**:
   `allowed-tools` is present as a string in the frontmatter,
   whatever its value.
   (`key-unknown` is not reported for it.)

3. **`link-missing`**:
   a relative link in `SKILL.md` or in a Markdown file reached from it targets a path inside the directory that does not exist;
   reported on the line of the link (or on the line of the definition for a reference-style link).

4. **`file-unreachable`**:
   a file in the directory is not reached by any checked link from `SKILL.md` or from a Markdown file reached from it;
   reported at line 1 of that file.

5. **`title-missing`**:
   there is no line in the Markdown body of `SKILL.md` that is recognised as a first-level ATX heading (`# ...`).

6. **`title-multiple`**:
   two or more first-level ATX headings appear in the Markdown body of `SKILL.md`;
   reported once for the document.

7. **`section-duplicate`**:
   among the thirteen recommended second-level headings defined in section 5.2,
   the same heading appears as a second-level ATX heading in `SKILL.md` more than once;
   reported once for each repeated section name.

8. **`section-order`**:
   the relative order of the recommended second-level headings that actually appear in `SKILL.md` is inconsistent with the order defined in the table in section 5.2.

### 7.3 What is not checked and not reported

To guarantee the body's freedom of expression and the independence of platform extensions,
a validator **must not** report any error or warning for the following:

* **Omitting any or all of the recommended second-level sections**:
  one,
  several,
  or all thirteen of the recommended second-level headings in section 5.2 do not appear in `SKILL.md` or in any other file (the format has no required section).

* **The text of the H1 heading and the form of the introduction**:
  the text of `SKILL.md`'s H1 heading differs from `name` in the frontmatter,
  or no general introduction paragraph follows the H1 heading.

* **Custom headings and headings outside `SKILL.md`**:
  any second-level heading outside the recommended vocabulary (including translated or custom headings),
  subheadings at any level (H3–H6) in `SKILL.md`,
  and headings of any kind in any file other than `SKILL.md`.

* **Where sections live and subdirectory names**:
  which file of the directory holds a section,
  and whether supporting files sit in `scripts/`,
  `references/`,
  `assets/`,
  or another subdirectory.

* **The wording of `description` after `[HARNESS.md]`**:
  whether the text following the marker prefix follows the description guidance or is written behaviour-first.

* **The length and quality of prose and assets**:
  the length of any file or section (even an empty section),
  whether the design described in prose is accurate,
  reasonable,
  complete,
  or executable,
  and whether an asset works or follows the writing guidance.

* **The contents of `metadata` beyond `type` and string values**:
  the key names and wording of values inside `metadata` (including `metadata.version`),
  repeated keys inside `metadata`,
  keys inside `metadata` named like top-level keys,
  and whether `metadata` satisfies extension rules of a particular platform (such as a hub).

* **Where the directory sits**:
  whether the document sits in a knowledge folder,
  a skills directory,
  a hub,
  or a temporary directory outside any repository.

* **Specific engineering and client details**:
  whether the prose mentions particular harness layers,
  particular tool commands,
  or the configuration of a particular coding agent client.

### 7.4 Syntax boundaries of heading recognition

When recognising first-level headings (H1) and recommended second-level headings (H2),
a validator reads the Markdown body of `SKILL.md` only and follows the conventional syntax boundaries of CommonMark for ATX headings:

* No line of text inside a fenced code block
  (a block formed by three or more backticks `` ` `` or tildes `~`)
  is treated as a heading.

* A heading line may contain an indentation of at most three spaces
  before the opening `#` or `##`;
  the `#` or `##` must be followed immediately by at least one space or tab
  (except for an empty heading),
  and the line may end with an optional closing `#` sequence
  that conforms to CommonMark's rules, and trailing whitespace.

* After the plain-text content of a second-level ATX heading has been extracted
  (with leading and trailing whitespace
  and any valid trailing closing `#` sequence removed),
  the heading is identified as a recommended second-level section
  only when it matches one of the thirteen English names in the table
  in section 5.2 exactly, character by character (case-sensitive).
  Headings at any other level,
  Setext-style underlined headings,
  second-level headings whose spelling does not match completely,
  and headings in any file other than `SKILL.md` are all handled as ordinary body content,
  and do not trigger the order or duplicate checks for recommended sections.

### 7.5 Bounds on links and reachability

When checking internal links (`link-missing`) and file reachability (`file-unreachable`),
a validator follows these bounds:

* **Files read for links**:
  links are read from the Markdown body of `SKILL.md` and from every Markdown file reached from it.
  A Markdown file is one whose name ends in `.md` or `.markdown`,
  in any letter case.
  A file whose name starts with a dot is not read for links.
  A file that a symbolic link places outside the directory is not opened.

* **Link constructs**:
  inline links,
  images,
  and reference-style links count (a reference-style link counts through its link definition,
  and a missing target is reported on the definition's line).
  Text inside code spans,
  fenced code blocks,
  indented code blocks,
  HTML comments,
  and raw HTML is not read as links.

* **Links not checked**:
  a link with a URI scheme (such as `https:` or `mailto:`),
  an absolute path (starting with `/`),
  a fragment-only link (such as `#gates`),
  or a relative link whose resolved target leaves the document directory is not checked,
  whether or not its target exists.

* **Fragments**:
  a `#fragment` suffix on a relative link into the directory is ignored when checking whether the target exists;
  the target file still counts as reached.

* **Reachability**:
  a file in the directory counts as reached when a checked link read from `SKILL.md`,
  or recursively from a Markdown file already reached from `SKILL.md`,
  targets it.
  A file linked only from an unreached file is still reported as `file-unreachable`,
  along with the unreached file itself.

* **Links to directories**:
  a relative link to a directory inside the document resolves when that directory exists (no `link-missing`),
  is not followed,
  and reaches no file inside it.

* **Names starting with a dot**:
  files and directories whose name starts with a dot (such as `.gitkeep` or `.cache/data.json`) are not checked for reachability and are not read for links.

* **Unreadable main file or unclosed frontmatter**:
  when `SKILL.md` is not valid UTF-8 (`encoding-invalid`) or has an unclosed frontmatter (`frontmatter-invalid`),
  no links are read and no reachability warnings are reported for the directory.
  When a reached Markdown file is not valid UTF-8,
  the validator reports `encoding-invalid` for that file,
  reads no links from it,
  and checks the rest of the directory.

### 7.6 Validator interface, output, and implementations

A validator runs without prompting,
offers `--help` with a usage example,
writes findings to stdout,
and writes diagnostics to stderr.
It accepts one or more directories or paths of a `SKILL.md` file (each `SKILL.md` path stands for its containing directory);
any other path (a path that does not exist,
or a file that is neither a directory nor a `SKILL.md`) is treated as a bad argument:
the validator prints what is wrong on stderr,
validates nothing,
and exits `2`.

Each finding carries a severity (`error` or `warning`),
a stable code from sections 7.1 and 7.2,
a message stating what is wrong and how to fix it,
and the file and 1-based line it concerns,
printed in the form:

```text
path:line: severity[code]: message
```

A finding about a file as a whole carries line `1`;
a finding about the directory as a whole (`main-file-missing`) carries the directory's path and line `1`.
Every problem detectable in a single run is reported together,
ordered with `SKILL.md` first,
then the other files in path order,
and within each file by line number.

Exit statuses and options:

* Exit `0` when no error was found,
  `1` when at least one error was found,
  and `2` on bad arguments.
* `--strict`:
  exits `1` when any warning is reported,
  as well as on errors.
* `--json`:
  prints the findings as JSON,
  one object per validated directory,
  with each finding carrying a `file` path relative to that directory (for `main-file-missing`, `SKILL.md`) beside its line,
  severity,
  code,
  and message.

Two first-party implementations implement this specification:
a Python validator shipped for users and a TypeScript validator used for repository checks.
Each has its own unit test suite covering every finding code listed in sections 7.1 and 7.2.
