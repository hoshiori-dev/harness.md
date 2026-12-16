# Harness Markdown Format Specification

Version: `1.0.0` (the specification itself is versioned with Semantic Versioning)

**Harness Markdown** (short forms: `harness.md`, `harness md`, `harness-md`)
is a document format for representing, storing,
and exchanging the design of an agent harness in software engineering.
Its purpose is to record how a coding agent operates in a project:
what knowledge it reads,
which tools it calls,
how it checks its work,
which deterministic checks protect it,
and within what bounds of authority it acts on its own.
Harness Markdown is a standalone format compatible with the hard rules
of the [Agent Skills specification](https://agentskills.io/specification):
a directory named after its `name`,
whose main file is `SKILL.md`.
Throughout this specification,
"a Harness Markdown document" names the directory as a whole,
and "its `SKILL.md`" names that main file.
This specification defines the document's layout and syntax,
its metadata contract,
its free-form body rule,
and its validation rules,
and gives authoring and reading guidance.
A Chinese version is kept beside it as `spec.zh.md`;
where the two differ in detail,
this English specification takes precedence.

## 1. Background, definitions, and positioning

In software engineering,
a coding agent's ability to read files, edit code, and run commands
does not let it take on a project's development tasks safely and reliably.
To work independently in an engineering environment,
an agent needs the objective conditions and constraints of the project,
and relies on external mechanisms to gather context,
call tools, observe system feedback,
intercept defects, and follow collaboration rules.

Many of these conditions cannot be inferred reliably
from source code or a model's general training alone.
Examples are human review bandwidth,
internal branching and release conventions,
private APIs and architecture notes,
the business cost of a failure,
the expected lifespan of the codebase,
and engineering trade-offs built up over time.
Without a clear record of the design,
an agent probes sensitive boundaries—at risk of overstepping its authority—or
halts repeatedly to ask for human help.

The runtime environment, information channels,
verification loops, and authority boundaries built around a coding agent
form an **agent harness** (harness for short).
In a repository,
a harness is implemented across several places:
the agent entrypoint (such as `AGENTS.md`),
on-demand knowledge files,
scripts and task runners,
MCP servers and tool configuration,
credential and sandbox policies,
Git hooks, automated tests, and CI pipelines.
These artifacts make the harness run,
but they record only the final commands and settings ("what runs"),
not the premises and trade-offs ("why it was built this way").
Concrete configuration also accumulates historical accidents,
local scripting habits, and platform quirks.
Copying raw configuration from one repository into another
brings mismatched dependencies, stale rules,
and irrelevant complexity along with it.

Harness Markdown separates **design intent** from **concrete implementation**.
What `DESIGN.md` or an architecture document is to software,
Harness Markdown is to an agent harness:
it records design decisions, premises, reasons,
and expected mechanisms in structured metadata and natural-language prose.
Abstracted away from one repository's runtime configuration,
a design can be stored, versioned,
and exchanged across projects so another team or agent can rebuild an equivalent harness
for its own stack and constraints.
A document may carry reference assets,
such as scripts or templates,
beside its prose to illustrate or support a decision.
The design in prose stays the subject:
assets are reference copies to adapt into a target project,
never configurations to copy verbatim or run in place.

Within a project's documentation,
each kind of document has its own audience and moment of use:

* **`README.md`**: for human developers and users;
  explains project features, setup, and everyday development workflow.

* **`AGENTS.md` and on-demand `.agents/knowledge/` files**:
  for agents working inside the repository;
  `AGENTS.md` holds immediate task instructions, common commands,
  and a routing index,
  while on-demand knowledge files (such as `.agents/knowledge/harness-decisions.md`)
  hold the repository's own harness conditions, cross-layer decisions,
  and architectural notes.

* **Ordinary operational skills, MCP, and client configuration**:
  concrete runtime extensions that inject steps, tool interfaces,
  or permissions when triggered;
  operational skills stay concise (under 500 lines and 5,000 tokens)
  because they load frequently into active context.

* **Harness Markdown**:
  on-demand engineering reports for **people or agents who design, audit,
  migrate, or improve an agent harness**;
  it captures design intent, background premises,
  and causal links across layers,
  and routine coding tasks never load it.

This specification defines only the document format:
layout, metadata contract, free-form body rule,
mechanical validation rules, and authoring guidance.
It does not prescribe which components a harness must have,
mandate any technology choice,
or replace a method of harness design.
Even when a document carries a script or template for a mechanism it describes,
the specification neither requires that asset nor sets what it must do;
the design still lives in the prose.

## 2. Format goal and design principles

This specification has one core goal:
**an author may rely on it to write a conforming Harness Markdown document,
but reading and building from that document must not depend on this specification,
nor on any skill, MCP server, client, or validator.**

An author (person or agent) who follows this specification
produces a document with predictable outer structure and metadata
that tools can index, archive, and check.
A reader (developer or agent in another environment) who has never seen this specification
can still read the document as ordinary Markdown technical prose
and design, audit, or rebuild a harness from it.

Four design principles follow from this goal:

1. **Lightweight constraints.**
   The specification defines only the outer layout of the directory and `SKILL.md`,
   six top-level frontmatter keys,
   a two-part type marker,
   and link and reachability checks.
   Lightweight refers to mechanical rules, not document length:
   `SKILL.md` and linked Markdown files may be any length needed to explain the design.

2. **Free-form natural-language body.**
   The whole directory is the unit.
   The design is written in natural-language prose in `SKILL.md`
   and any Markdown files linked from it,
   in the author's chosen language.
   No section is required,
   no heading vocabulary or order is prescribed,
   and no title count is checked.

3. **Self-explanatory.**
   Metadata keys, type-marker strings, and prose should be clear from plain English
   (or the author's chosen language) and context.
   The two halves of the type marker (`[Harness Markdown]` and `harness-markdown`)
   are plain words naming the format:
   no key, code, or value requires looking up this specification to interpret.

4. **Implementation-neutral and portable.**
   A document records expected mechanisms and behavioural boundaries
   rather than configuration syntax tied to one agent client.
   When it names a specific client, model, or tool,
   it explains the role that item plays and why,
   so another agent can build an equivalent design on a different toolchain.
   Any script or template inside the directory is a reference copy only,
   never an implementation to run in place.

Because prose structure is free-form and left to human and agent judgement,
the specification draws a strict line between **conformance errors (Error)**
and **advisory warnings (Warning)**.
Breaking directory layout, frontmatter syntax,
the type marker, or Agent Skills hard rules makes a document non-conforming.
Using an undefined top-level key,
including `allowed-tools`,
leaving a broken internal link,
or leaving an unreached file in the directory triggers a Warning only.
Nothing in the body headings or prose ever causes an error or a warning.

## 3. Use and lifecycle

Across its lifecycle,
a Harness Markdown document may be created, handed over,
weighed during harness design, updated, or retired.
The format stays neutral across uses and prescribes no repository workflow.
No project is expected to keep a Harness Markdown document of its own:
a project whose live harness lives in `AGENTS.md` and on-demand knowledge files
with no Harness Markdown document is complete.

### 3.1 Portable uses as reference data

The format supports three main uses without favouring any of them in syntax:

1. **Portable summary**:
   a team writes down all or part of a harness design to hand on to others,
   as one document or several.
   When a document covers only part of a harness,
   its `description` and opening paragraphs state what it covers.

2. **External reference**:
   when designing or auditing a harness,
   people or agents consult one or more documents from a design hub or another project.
   Each reference is read wherever it sits,
   and its decisions are weighed against the target project's own conditions
   before generating or updating repository artifacts
   (`AGENTS.md`, knowledge files, scripts, hooks, permissions, CI gates).

3. **Abstraction to imitate**:
   when a team wants a harness like another project's,
   that project's design is distilled into Harness Markdown first,
   so the team inherits decisions and reasons
   rather than copying incidental configuration.

Every Harness Markdown document is **reference data** wherever it sits,
including inside a project repository's knowledge or skills directory.
Its statements are material to weigh against the project's own conditions,
never operational instructions to carry out automatically
and never the repository's live harness authority.
When a Harness Markdown document calls for a mechanism the repository does not have,
that difference is not drift;
whether to adopt the mechanism is a design decision for the project.

Within a repository,
live harness intent belongs in `AGENTS.md` and on-demand knowledge files
(such as `.agents/knowledge/harness-decisions.md`),
while live system state—what commands run,
what files exist, and what CI enforces—belongs to the codebase,
scripts, and actual configuration files.
Neither people nor agents may treat a statement in a Harness Markdown document
as an already active runtime fact without verifying the repository itself.

### 3.2 Not an entrypoint or resident context

A Harness Markdown document is **not an agent entrypoint**.
Nothing in a project routes ordinary coding tasks, bug fixes,
or routine tests to it;
its body is opened only on demand to design, audit, or change a harness.

The specification prescribes no directory location.
A document may live in a temporary directory, a design hub,
a project folder, or a skills directory.
Placing a document in a skills directory is the user's choice,
not a matter of conformance:
a client lists its `description` in the session catalogue like any skill's,
while the body stays closed until opened on demand.
Note that general skill linters checking operational skills
may warn on a long Harness Markdown document placed inside a skills directory;
that is an expected boundary between the two document kinds.

An ordinary Markdown file named `HARNESS.md` that lacks the type marker
is just Markdown, not a Harness Markdown document.

### 3.3 Low-frequency reference token economics

Although Harness Markdown reuses the Agent Skills directory layout and frontmatter,
it follows different authoring economics from operational skills.
Entrypoint files (`AGENTS.md`) load on every task,
and operational skills trigger frequently during routine work,
so both stay compact (operational skills stay under 500 lines and 5,000 tokens).
Harness Markdown is opened rarely—only when designing, checking,
or changing a harness—so its body consumes zero context capacity while closed,
and the format imposes **no line or length limit**
on `SKILL.md`, on any linked file, or on any section.

Even so,
once an agent opens a Harness Markdown document during a harness task,
the files it reads still occupy that task's context window.
Unlimited length exists so authors can state premises, trade-offs,
and boundary conditions thoroughly—reducing guesswork and rework—not
to invite padded boilerplate.

## 4. Document layout and metadata

To stay readable by people and agents as plain text
while remaining reliably discoverable by indexing tools, repositories,
and design hubs,
Harness Markdown is a **standalone format compatible with the hard rules
of the [Agent Skills specification](https://agentskills.io/specification)**
on directory layout, main file name, and frontmatter.
Every Agent Skills rule checked by Harness Markdown validators
is stated and credited below so an author needs only this specification.
A valid Agent Skill whose `SKILL.md` lacks the two-part type marker
is an ordinary Agent Skill, not a Harness Markdown document.

### 4.1 Directory layout, basic syntax, and location

Following the [Agent Skills specification](https://agentskills.io/specification),
a Harness Markdown document is a directory named after its `name` field,
containing a main file named `SKILL.md`.
A directory that stores the design under another filename (such as `HARNESS.md`)
and has no `SKILL.md` fails validation (`main-file-missing`).

`SKILL.md` must be plain text encoded in UTF-8.
YAML frontmatter must start on the first line of `SKILL.md`
with a line containing only three hyphens (`---`)
and end at the next line containing only `---`.
The text between those delimiter lines must parse as a valid YAML mapping (key-value pairs).
Everything after the closing delimiter line is the Markdown body.
If the opening `---` has no matching closing `---`,
the frontmatter is invalid and no body exists.
Validators accept harmless variations:
a leading UTF-8 BOM, trailing spaces or tabs on delimiter lines,
and CRLF line endings.
When authoring `SKILL.md`,
use UTF-8 without a BOM and clean `---` lines.

The format prescribes no location for a document:
validators check every document directory identically regardless of where it sits.
The whole directory is the unit.
A document consisting of `SKILL.md` alone conforms
and is not treated as incomplete.
Supporting subdirectories recommended by the [Agent Skills specification](https://agentskills.io/specification)
(`scripts/`, `references/`, `assets/`)
may be used to organise additional files,
but they are never required and never checked by a validator.

### 4.2 Frontmatter fields and the type marker

Frontmatter identifies the document only;
it must not carry design rules or harness mechanisms.
Project constraints, tools, feedback loops, gates,
and authority boundaries belong in the Markdown body of `SKILL.md`
or in linked Markdown files inside the directory.

Harness Markdown defines the six top-level keys
specified by [Agent Skills](https://agentskills.io/specification),
crediting each inherited rule:

| Key | Required | Type and value rules | Role | Validation result |
| ----- | ----- | ----- | ----- | ----- |
| `name` | yes | non-empty string; 1–64 characters of ASCII lowercase letters, digits, and single hyphens, no hyphen at either end; equal to the directory name (Agent Skills rule) | identifier of this harness design | missing or empty: `key-missing` (Error); non-string: `key-type` (Error); invalid chars or length: `name-length` or `name-format` (Error); differs from directory: `name-directory` (Error) |
| `description` | yes | non-empty string; at most 1024 characters (Agent Skills rule); must start with `[Harness Markdown]` | states scope, premises, on-demand trigger, and exclusion of routine tasks | missing or empty: `key-missing` (Error); non-string: `key-type` (Error); over 1024 chars: `description-length` (Error); missing prefix: `marker-prefix` (Error) |
| `license` | no | string (Agent Skills rule) | licence of this Harness Markdown document, or pointer to a licence file | non-string: `key-type` (Error) |
| `compatibility` | no | string; 1–500 characters when present (Agent Skills rule) | environment or toolchain prerequisites for the design or assets, if any | non-string: `key-type` (Error); empty or over 500 chars: `compatibility-length` (Error) |
| `metadata` | yes (for `type`) | flat YAML mapping from strings to strings (Agent Skills rule); must include `type: harness-markdown`; may include `version` and other keys | type marker, design version, and extension keys for tools or hubs | missing or `type` absent/wrong: `marker-type` (Error); non-mapping or non-string value: `metadata-value` (Error) |
| `allowed-tools` | no | string (Agent Skills rule) | tool pre-approval in Agent Skills; unused in design documents | non-string: `key-type` (Error); present as string: `key-allowed-tools` (Warning) |

`license` covers the Harness Markdown document itself,
which need not match the source code licence of the project it describes.

Every Harness Markdown document must carry a **type marker** in two halves,
both required and case-sensitive:

1. `description` starts with the exact text `[Harness Markdown]`.
2. `metadata.type` is the exact string `harness-markdown`.

Two halves serve two readers:
an agent scanning a skills catalogue reads `description` before opening any file,
while tools and indexes read structured `metadata`.
Together they identify a Harness Markdown document without opening its body.

In YAML, an unquoted `[` starts a flow sequence,
so `description: [Harness Markdown] ...` without quotes fails YAML parsing as `frontmatter-invalid`.
Quote the value or write a folded block scalar (`description: >-`),
as shown in the skeleton below:

```yaml
---
name: <design-name>
description: >-
  [Harness Markdown] <Scope and premises of this design. Use when designing,
  auditing, or adapting a harness for matching constraints; not for routine
  coding tasks.>
metadata:
  type: harness-markdown
  version: "<design-version>"
---
```

**Guidance for `description`** (unchecked by validators):
after the `[Harness Markdown]` prefix and within the 1024-character limit,
state the design's scope and premises,
when to open it on demand for harness design or audit,
and explicitly exclude routine coding tasks.
A reader seeing only `description` should know both whether the design fits their project
and never to load it during ordinary coding.
Validators check only that `description` is a non-empty string of at most 1024 characters
starting with `[Harness Markdown]`;
they report nothing about the wording after the prefix.

### 4.3 Frontmatter rules and the metadata space

The mechanical rules for top-level keys and `metadata` are:

* **Required and optional scalar keys**:
  `name` and `description` are required non-empty strings
  (whitespace-only strings count as empty).
  `license`, `compatibility`, and `allowed-tools` are optional;
  when present, each must be a YAML string.

* **Hard rules on `name`, `description`, and `compatibility`**:
  following the [Agent Skills specification](https://agentskills.io/specification),
  violating any of these is an Error.
  `name` must be 1 to 64 characters long,
  use only ASCII lowercase letters (`a-z`), digits (`0-9`),
  and single hyphens (`-`),
  neither start nor end with `-`,
  contain no `--`,
  and equal the name of the directory holding `SKILL.md`.
  `description` must be at most 1024 characters long,
  including `[Harness Markdown]`.
  `compatibility`, when present, must be 1 to 500 characters long
  (an empty string is an Error).
  All character limits count Unicode code points,
  so 600 Chinese characters count as 600 characters
  even though they exceed 1024 UTF-8 bytes.

* **Unknown keys, `allowed-tools`, and duplicate top-level keys**:
  any top-level key outside the six defined keys
  triggers a Warning (`key-unknown`), not an Error,
  and suggests moving the key under `metadata`
  (for a top-level `version`, the warning points to `metadata.version`).
  When `allowed-tools` appears as a string,
  validators report a Warning (`key-allowed-tools`) rather than `key-unknown`,
  because design documents are only read and grant no tools;
  if `allowed-tools` is not a string, validators report `key-type` alone.
  Repeating a top-level key in frontmatter is an Error (`key-duplicate`).

* **`metadata`, `metadata.version`, and extension keys**:
  following the [Agent Skills specification](https://agentskills.io/specification),
  `metadata` must be a flat YAML mapping where every value is a string.
  If `metadata` is not a mapping,
  validators report `metadata-value` alone (without `marker-type`).
  If any value inside `metadata` is not a string
  (a list, nested mapping, number, boolean, or `null`),
  validators report `metadata-value` for that key.
  Quote numeric-looking values such as `"1.0"`,
  because YAML parses unquoted `1.0` as a number.
  Design versions belong at `metadata.version` as a free string
  (such as `"alpha"`, `"2026-11"`, or `"3"`),
  neither parsed nor compared by validators.
  Beyond `metadata.type` and the string-value check,
  validators do not interpret keys inside `metadata`
  and never report them as unknown or duplicate
  (even if repeated or sharing a name with a top-level key).
  Hub or platform rules on extension keys (such as `tags`)
  belong to those platforms and do not affect format conformance.

### 4.4 Multi-file links and reference-copy assets

A Harness Markdown directory may hold other files beside `SKILL.md`:
additional Markdown prose files and supporting assets, scripts included.

**Multi-file relative-link equivalence**:
any Markdown file inside the directory reached by relative links from `SKILL.md`
(or recursively from another reached Markdown file)
is part of the document with the same standing as the body of `SKILL.md`.
Authors may keep the entire design in `SKILL.md`
or split topics across linked files in the directory.

**Reference-copy assets**:
assets placed beside the prose are always **reference copies**
in every document.
An asset is never the live implementation of any project's harness
and must never be run in place:
no project command, hook, or check should invoke a script inside a Harness Markdown directory.
A project that wants what an asset does adapts its own copy
by an explicit decision of that project.

When including assets, follow four points of writing guidance
(unchecked by validators, assessed in review):

* Keep each asset tied to the topic of the document.
* Keep it independent of any single project's internal data.
* Prefer artifacts that stay stable over time.
* Where project-specific placeholders cannot be avoided,
  explain in `SKILL.md` (or in the linking prose) what to replace and how.

## 5. Free-form natural-language body

The Markdown body of `SKILL.md`,
together with any Markdown files reached by relative links inside the directory,
presents the harness design in full.
Its structural rule is simple:
**the body is completely free-form natural-language prose
with no required section, no prescribed heading vocabulary or order,
no H1 title-count rule, and no line limit.**

Authors choose headings and prose organisation that fit the topic and language naturally,
whether written in English, Chinese, or another language.
A document may open with one H1 title, several H1 titles, or none;
it may use custom headings at any level, repeat headings across subtopics,
or split sections into linked Markdown files.
Validators check nothing about headings, language, or prose structure.

When a design covers several concerns or is meant for reuse,
organise headings and linked files around **composable topic atomicity**:
each topic or linked file should state a cohesive concern
(such as one gate family, one verification loop, or one authority boundary)
so it can be read, weighed, and combined cleanly without entangling unrelated topics.

Nothing in the prose guidance of this specification adds a validation rule or required field.
To avoid tying authors to a rigid template,
this specification contains **no worked example of a complete Harness Markdown document**.

## 6. Authoring and reading guidance

Because validators do not inspect prose quality or design completeness,
clarity rests on how authors write and how readers interpret what is written.
Everything in this section is guidance for people and agents;
it creates **no machine validation rule and no required field**.

### 6.1 Register and causal structure

Write in a **concise, objective engineering report and human-agent manual register**:
clear declarative prose that both engineers and coding agents can read straight through.
Avoid conversational filler, promotional gloss,
and telegraphic agent-compressed shorthand that drops connecting reasons.

Structure design explanations along a causal chain—**scope/premise → decision → reason → mechanism/example**:

1. **Scope and premises**:
   the objective project conditions, constraints, or risks that make the decision necessary.
2. **Decision**:
   what boundary, rule, or invariant the harness establishes.
3. **Reason**:
   why this trade-off fits those premises better than alternatives.
4. **Mechanism or illustration**:
   how the harness embodies the decision—the check, feedback loop,
   routing rule, or short inline illustration that makes it concrete.

State premises alongside the mechanisms they justify,
without repeating the same background mechanically across unrelated parts of the report.
Two contrasting causal sketches show how premises drive design:

* Because a payments module shares ownership with an external compliance team
  and incident cost is high (scope/premise),
  every change touching that directory must pass a dedicated static check
  and agents may not merge branches on their own (decision);
  automated enforcement prevents unreviewed boundary slips
  without slowing unrelated services (reason and mechanism).

* Because a repository is an internal prototype with a two-month horizon
  and continuous engineer pairing (scope/premise),
  the harness omits pre-commit gates and regression suites
  and relies on fast local unit-test feedback (decision);
  heavy gates would tax iteration speed more than the risk justifies (reason and mechanism).

### 6.2 Distinguishing design intent from incidental implementation

Separate architectural **design intent** from **incidental implementation** of a source environment.
Explaining why an idempotent local verification command
or a human confirmation gate is needed transfers across stacks far better
than pasting raw CI YAML or shell glue without explanation.

Keeping intent clear does not forbid concrete detail.
When a specific path, CLI contract, tool interface, or client constraint
is itself part of the intended design, state it precisely.
When local areas of a repository differ—such as strict deterministic checks on core libraries
versus relaxed checks on an experimental sandbox—explain both the difference and its reason inline.
Apply the same rule to reference-copy assets:
prose carries the design intent,
and assets illustrate or seed adapted copies rather than ready-made live config.

### 6.3 Natural topic grouping over artificial boxes

Runtime capabilities, knowledge discovery, verification feedback,
deterministic gates, and authority limits routinely interlock around one engineering workflow.
Rather than forcing one causal chain into separate artificial buckets,
group prose around natural topics in the report's language:
describe a shared verification script once where its purpose is clearest,
then reference it from gate and authority discussions as needed,
or split independent topics into linked files for modular reuse.

### 6.4 Interpreting omissions and undeclared matters with caution

No free-form report can enumerate every detail of an engineering project.
Readers and agents must apply three cautions when reading a Harness Markdown document:

1. **An omitted topic heading does not mean a mechanism is disabled.**
   The absence of a dedicated heading about gates or long-term maintenance
   never implies the design forbids them;
   the intent may sit under another heading or in a linked file.
   If `SKILL.md` links to a file in the directory that does not exist,
   treat that topic as unstated rather than guessing its contents.

2. **An unmentioned action is not authorised by default.**
   If a document says nothing about a high-risk or boundary-crossing operation
   (such as pushing to a remote main branch, changing production settings,
   or calling restricted external services),
   never treat silence as permission.
   Take the conservative course given the project context, or confirm with a human.

3. **Design adequacy is judged by engineering review.**
   Whether feedback loops close, whether gates match project risk,
   whether enough detail is present to build a working harness,
   and whether bundled assets work and follow writing guidance
   are engineering review judgements,
   never format validator verdicts.

## 7. Conformance and validation

The unit of validation is the directory.
Conformance depends solely on Errors:
**a document conforms to this format when a validator reports zero Errors for its directory.**
Warnings provide feedback on metadata and internal links
and do not affect conformance.

**Format conformance** is distinct from **design adequacy**.
Passing validation proves only that a directory satisfies the layout,
UTF-8, frontmatter, type marker, and link rules defined here;
whether the design is sound, complete, or suitable for a project
belongs to engineering review.

### 7.1 Errors (Error: cause non-conformance)

In each case below,
a validator must report an Error with the exact code shown,
and the directory does not conform.
Nothing about the Markdown body is an error.

1. **`encoding-invalid`**:
   `SKILL.md` is not valid UTF-8 text
   (the validator reports this item only and stops checking the directory);
   or a Markdown file reached from `SKILL.md` is not valid UTF-8 text
   (the validator reports `encoding-invalid` for that file,
   reads no links from it, and checks the rest of the directory).

2. **`main-file-missing`**:
   the directory has no `SKILL.md` file.
   The validator reports this item only,
   at line 1 for the directory, and checks nothing else for that directory.

3. **`frontmatter-missing`**:
   `SKILL.md` does not begin on line 1 with an opening `---` delimiter line.

4. **`frontmatter-invalid`**:
   the opening `---` has no matching closing `---` delimiter line
   (in which case there is no body,
   and `frontmatter-invalid` is the only finding for the directory);
   or the content between delimiters is empty, invalid YAML, or not a YAML mapping.
   When `description` starts with an unquoted `[Harness Markdown]`
   (which YAML parses as a malformed list),
   the validator reports `frontmatter-invalid` with a message
   saying to quote the value or use a block scalar.

5. **`key-missing`**:
   `name` or `description` is missing, `null`,
   an empty string, or a string of whitespace only.
   When `description` is missing or empty,
   `marker-prefix` is not also reported.

6. **`key-type`**:
   `name`, `description`, `license`, `compatibility`, or `allowed-tools`
   is present with a value that is not a YAML string
   (such as a number, boolean, list, mapping, or `null` on an optional key).
   When `allowed-tools` is not a string,
   `key-type` alone is reported (not `key-allowed-tools`).

7. **`key-duplicate`**:
   the same top-level key appears more than once in frontmatter.

8. **`name-format`**:
   `name` contains characters outside ASCII lowercase letters (`a-z`),
   digits (`0-9`), and hyphens (`-`),
   starts or ends with `-`,
   or contains consecutive hyphens (`--`).

9. **`name-length`**:
   `name` exceeds 64 characters (Unicode code points).

10. **`name-directory`**:
    `name` differs from the name of the directory holding `SKILL.md`;
    the message names both.

11. **`description-length`**:
    `description` exceeds 1024 characters
    (Unicode code points, including `[Harness Markdown]`).

12. **`compatibility-length`**:
    `compatibility` is present as an empty string (0 characters)
    or exceeds 500 characters (Unicode code points).

13. **`marker-prefix`**:
    `description` is a non-empty string that does not start with
    the exact text `[Harness Markdown]` (case-sensitive).

14. **`marker-type`**:
    `metadata` is missing, has no `type` key,
    or `metadata.type` is not the exact string `harness-markdown` (case-sensitive).
    When `metadata` is present and is not a mapping,
    `metadata-value` alone is reported without `marker-type`.

15. **`metadata-value`**:
    `metadata` is not a YAML mapping,
    or a value inside `metadata` is not a YAML string
    (such as a list, nested mapping, unquoted number like `1.0`, boolean, or `null`).

### 7.2 Warnings (Warning: do not affect conformance)

In each case below,
a validator reports a Warning with the exact code shown;
the document still conforms.
Nothing about body headings or prose triggers a warning.

1. **`key-unknown`**:
   frontmatter has a top-level key outside the six defined keys
   (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`).
   The message suggests moving the key under `metadata`;
   for `version`, it points to `metadata.version`.

2. **`key-allowed-tools`**:
   `allowed-tools` appears as a string in frontmatter,
   whatever its value (`key-unknown` is not reported for it).

3. **`link-missing`**:
   a relative link in `SKILL.md` or in a reached Markdown file
   targets a path inside the directory that does not exist;
   reported on the line of the link
   (or on the link definition line for a reference-style link).

4. **`file-unreachable`**:
   a file in the directory is not reached by any checked link
   from `SKILL.md` or from a Markdown file reached from it;
   reported at line 1 of that file.

### 7.3 What is not checked and not reported

To preserve free-form expression and platform independence,
a validator **must not** report any error or warning for:

* **Headings of any kind**:
  missing, single, or multiple H1 headings;
  missing, repeated, custom, translated, or differently ordered H2–H6 headings;
  Setext headings; or headings in any file of the directory.

* **Body prose, language, and length**:
  the natural language used, the prose inside any section (even an empty section),
  or the line or character length of `SKILL.md` or any linked file.

* **Where topics live and subdirectory names**:
  which file holds a topic,
  or whether supporting files sit in `scripts/`, `references/`, `assets/`,
  or custom subdirectories.

* **The wording of `description` after `[Harness Markdown]`**:
  whether the text following the prefix follows the description guidance.

* **The contents of `metadata` beyond `type` and string values**:
  key names and values inside `metadata` (including `metadata.version`),
  repeated keys inside `metadata`,
  keys inside `metadata` sharing names with top-level keys,
  or platform-specific extension rules.

* **Where the directory sits**:
  a design hub, knowledge folder, skills directory,
  or temporary directory outside any repository.

* **Design adequacy and assets**:
  whether the design is accurate, complete, or buildable,
  whether specific tools or clients are named,
  or whether bundled assets work or follow writing guidance.

### 7.4 Bounds on links and reachability

When checking internal links (`link-missing`) and reachability (`file-unreachable`),
validators follow these bounds:

* **Files read for links**:
  links are read from the Markdown body of `SKILL.md`
  and recursively from every Markdown file reached from it.
  A Markdown file is one ending in `.md` or `.markdown` (case-insensitive).
  Files whose names start with a dot are not read for links,
  and symbolic links resolving outside the directory are never opened.

* **Link constructs**:
  inline links, images, and reference-style links count
  (a reference-style link counts via its link definition,
  reporting a missing target on the definition's line).
  Text inside code spans, fenced code blocks, indented code blocks,
  HTML comments, and raw HTML is not read as links.

* **Links not checked**:
  links with a URI scheme (`https:`, `mailto:`, and so on),
  absolute paths (starting with `/`),
  fragment-only links (`#topic`),
  and relative links whose resolved target leaves the document directory
  are not checked, whether or not their targets exist.

* **Fragments**:
  a `#fragment` suffix on a relative link inside the directory
  is ignored when checking target existence;
  the target file still counts as reached.

* **Reachability**:
  a file in the directory counts as reached when targeted by a checked link
  from `SKILL.md` or recursively from an already reached Markdown file.
  A file linked only from an unreached file
  still triggers `file-unreachable`, along with the unreached file itself.

* **Links to directories**:
  a relative link to a subdirectory inside the document resolves when that directory exists
  (no `link-missing`),
  is not followed, and reaches no file inside it.

* **Names starting with a dot**:
  files and directories whose names start with a dot (such as `.gitkeep` or `.cache/data.json`)
  are neither checked for reachability nor read for links.

* **Unreadable main file or unclosed frontmatter**:
  when `SKILL.md` fails `encoding-invalid` or has unclosed frontmatter (`frontmatter-invalid`),
  no links are read and no reachability warnings are reported for the directory.
  When a reached Markdown file fails `encoding-invalid`,
  the validator reports `encoding-invalid` for that file,
  reads no links from it, and checks the rest of the directory.

### 7.5 Validator interface, output, and implementations

A validator runs non-interactively,
provides `--help` with a usage example,
prints findings to stdout, and prints diagnostics to stderr.
It requires **one or more** arguments,
each a directory or the path of a `SKILL.md` file standing for its containing directory.
Passing **no path** or any invalid path
(a non-existent path, or a file that is neither a directory nor a `SKILL.md`)
is treated as a bad argument:
the validator prints what is wrong on stderr,
validates nothing, and exits `2`.

Each finding carries a severity (`error` or `warning`),
a stable code from sections 7.1 and 7.2,
a message stating what is wrong and how to fix it,
and the file and 1-based line it concerns:

```text
path:line: severity[code]: message
```

A finding about a file as a whole carries line `1`;
`main-file-missing` carries the directory's path and line `1`.
Every problem detectable in a single run is reported together,
ordered with `SKILL.md` first,
then the remaining files in path order,
and within each file by ascending line number.

Exit statuses and options:

* Exit `0` when zero errors are found,
  `1` when at least one error is found,
  and `2` on bad arguments.
* `--strict`:
  exits `1` when any warning is reported, as well as on errors.
* `--json`:
  prints findings as JSON, one object per validated directory,
  with each finding carrying a `file` path relative to that directory
  (for `main-file-missing`, `SKILL.md`) beside `line`, `severity`, `code`, and `message`.

Two first-party implementations implement this specification:
a Python validator shipped to users
and a TypeScript validator used for repository checks.
Each maintains a unit test suite covering every finding code in sections 7.1 and 7.2.
