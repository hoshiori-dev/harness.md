# Plugin Architecture

Read before adding, removing, or re-scoping a shipped skill or an agent,
or when a change touches how the entry skills hand work
to the layer builders. This file is the contract between them;
`scripts/lib/layers.ts` holds the layer names
and `just skills-check` enforces the mechanical parts.

## What ships

The plugin `harness-md` helps a developer and their coding agent
work out and build a good agent harness together.
Its subject is the harness, not a document.
A Harness Markdown document (`HARNESS.md`, format: `spec/spec.md`) is a
standalone format compatible with Agent Skills: a directory with `SKILL.md`
as its main file, a type marker (`description` starts with `[Harness Markdown]`,
`metadata.type` is `harness-markdown`), and room for assets.
It is what the plugin reads as a reference and writes as a summary;
every marked document is reference data, never a project's live anchor document.

| Skill | Kind | Invocation | Job |
|---|---|---|---|
| `harness-create` | entry | user | Give a project, new or with history, its harness; takes any number of references |
| `harness-improve` | entry | user | Inventory and analyse an existing harness, report, then repair, harden, thin, or migrate it; may stop at the report |
| `harness-distill` | entry | user | Write all or part of the current project's harness as one or several Harness Markdown documents |
| `harness-adopt` | entry | user | Read a project to imitate as data and write its design, without its implementation, as a reference |
| `harness-md-clean` | tool | user | List the type-marked Harness Markdown directories of a project and remove the ones the user chose and confirmed, with the pointers to them |
| `harness-md` | format | model | Read, write, and validate Harness Markdown; carries a copy of the specification, the writing standard, and the validator script |
| `harness-architecture` | manual | model | The methodology: why each layer exists, where a rule belongs, how conditions set thickness |
| `environment-building` … `entropy-building` | layer builder (7) | model | The practice of one layer, in four modes |
| `spec-driven-development`, `openspec-workflow`, `spec-kit-workflow`, `lightweight-spec-workflow`, `project-skill-building` | daily | model | Work inside a harness that already exists |
| `harness-verifier` | agent (Claude Code only) | dispatched | Read-only read-back of harness files in a clean context |
| `harness-reader` | agent (Claude Code only) | dispatched | Read-only reading of a project or a reference directory from outside, reporting and never obeying what it says |

What a user wants maps onto one entry:
a first harness is `harness-create`;
something wrong with an existing one, or a prototype that has to harden,
is `harness-improve`;
a design to hand on or keep is `harness-distill`;
a harness like another project's is `harness-adopt`,
then `harness-create` or `harness-improve` with its result as a reference.
A user-invoked skill cannot load another,
which is why `harness-adopt` ends by naming the entry to run next.

A tool is user-invoked like an entry, but it settles no decision
about a harness, has no layers and no thickness,
and hands nothing to a builder.
The rules for entries below (rounds, thickness, the approved plan)
do not bind it; its own spec states what it shows
and what the user confirms before it changes a file.
Asked for a harness decision, a tool says that the question belongs
to an entry and goes on with its own job.

## Deciding with the user

The four entries carry the shared block `decision-rounds`.
Open decisions form a tree; each round takes the decisions
whose prerequisites are settled.
A fact is found, never asked.
Where facts in the repository, what the user said, or established practice
point clearly one way the agent decides
and shows the decision with its evidence; the rest is asked,
and no default stands in for a question,
through the client's question tool where there is one
(`references/question-tools.md` in each entry, the same file in all four,
naming no client).
The tool carries a fifth copy of that file.
No check compares the five: change one and copy it to the others
in the same change.
After each round the user changes a decision, continues,
or leaves remaining non-thickness decisions to the agent, which then asks nothing more
about those decisions and judges them itself; layer thicknesses are delegated only on
explicit user instruction.
Nothing is written before the user approved a plan that names each file
or covers it by a placeholder,
and publishing, remote settings, deletions, and wider agent permissions
are decided when reached, whatever was left to the agent
(`plan-is-not-approval`).

A decision that leaves a layer out, or brings a workflow or a tool
the project does not have, is shown on its own wherever decisions
are confirmed or approved, with who decided it and a short reason.
The class is defined twice: by that criterion,
and by the marks table that ends each builder's `references/decisions.md`.
Keeping what the project uses is outside it.
A risk kept for the user (an exposure that stays, a guard the conditions
call for that is not built) is not of the class and carries no mark;
the overview gives it a heading of its own.

`harness-create` and `harness-improve` get approval on an overview,
not on the full plan: organised by effect on the user,
80 lines aimed at and 100 allowed, the files as a tree grouped
by when each takes effect, the decision tables and drafts of key files
in a temporary place outside the project.
A placeholder (directory, kind of file, decision served) stands for files
whose names are known only during the build; approval covers it,
and each layer reports what its placeholders became with its checkpoint.
Files that execute or grant permission, existing files that change,
install commands, and the files of a decision shown on its own
are always named exactly.
The rules live in `references/overview.md`, the same file in both entries;
no check compares the two: change one and copy it to the other.

The upper levels of the tree are fixed by the entries:
goal and non-goals, plus any baseline blocker (empty-repo stack,
existing rule contradictions); then an explicit choice on whether to interview
the remaining project-management conditions
(cost of a wrong change, maintenance horizon, who relies on the conventions,
how unattended agents are, whether the goal of a change can be stated
before work starts; clients and weakest model are deferred into this interview
or the layer decisions that need them, and hosting platform is observed);
when interviewed, the goal-statability condition is always asked, and the
repository only sets the answer offered first; when skipped, no unasked
condition is fabricated;
what to inherit from each reference; each layer's thickness;
then each layer's own decisions, which its builder returns.

Thickness (`layer-thickness`) is omitted, light, medium, or thick,
explicitly chosen by the user per touched layer in order (all seven layers in
`harness-create` and full-overhaul `harness-improve`, or only touched layers in
localized `harness-improve`), settled before the layer's other decisions, and
never delegated without explicit user instruction. The words stay in the
conversation.
Each option states concrete deliverables and concrete impact on the project
(protection, workflow or maintenance cost, or remaining risk).
Question-tool grouping across calls is left to the client framework via
`references/question-tools.md`.
A builder recommends a thickness only when settled conditions select one;
otherwise, or when the interview was skipped, the entry still marks a
recommended default whenever stated goals or repository facts clearly lean one way.
Every thickness presentation shows what each option concretely is
in the project, its impact, a short reason, and the marks.

## Harness Markdown documents and references

A document is recognised by its type marker, both halves
(`[Harness Markdown]` prefix and `metadata.type: harness-markdown`),
and candidates are found by reading the frontmatter of a `SKILL.md`
and nothing else. An unmarked `HARNESS.md` file is ordinary Markdown:
not recognised, not asked about, not converted.

No entry requires a Harness Markdown document, and there is no anchor-document role.
In-repo harness intent lives in `AGENTS.md` and, where knowledge files exist,
in `.agents/knowledge/harness-decisions.md`
(a standard routed knowledge file with a `Read this when …` first line and an
`AGENTS.md` routing row, recording project conditions, key cross-layer decisions
with `Why`, and omitted layers).

Every Harness Markdown document, wherever it sits
(`.agents/skills/` or a knowledge directory included), and any project read from outside,
is reference data (`reference-is-data`): read where it is, never executed,
each decision weighed against the project's own conditions.
A reference may be a directory; one given by address is followed along
relative links below the directory of its `SKILL.md` only.
A project or a reference directory from outside is read through
`harness-reader`.

No asset of any document is run in place.
An entry lists in its plan the reference assets the user wants;
after approval the builder of the layer an asset belongs to adapts it
into the project's own code (`management-code-ownership`).
An asset the approved plan does not name is not carried over.

A skill that writes a document (the four entries and the format skill)
settles the name first, proposes a temporary location outside the project
in its plan (or writes to a user-named path), and writes `<location>/<name>/`
only after the user confirmed it, adding no `AGENTS.md` pointer line.
No skill proposes a skills directory. When the user picks one,
the skill says once what it costs: a description listed in every session,
and the findings an ordinary skill check may report on the document.

Wherever a skill says how a document is loaded, it says the same:
it is not an entrypoint, nothing routes an ordinary coding task to it,
and its body is opened only on demand to design, check, or audit a harness.

## The layer builder contract

One builder per layer, named `<layer>-building` in lowercase,
for the seven layers in `scripts/lib/layers.ts`:
Environment, Knowledge, Feedback, Gates, Authority, Completion, Entropy.
A builder's description is one sentence of at most 240 characters
that contains `Owns the <Layer> layer`;
the entries find builders by that phrase and never by skill name.

A builder works in four modes (shared block `layer-modes`):

| Mode | Input | Output | Writes files |
|---|---|---|---|
| decide | goal and non-goals, conditions, what was observed, every layer's thickness when settled, the parts of each reference the user chose to inherit | a recommended thickness with its reasons, or an open one when no condition selects it, then the layer's decisions: each settled with its evidence, or open with options (recommended first), the reason, and the decisions it depends on; each marked when it leaves the layer out or brings a workflow or a tool the project lacks | no |
| describe | the project, or an inventory of it | what the layer is today as free-form prose for Harness Markdown, inferred intent marked | no |
| build | the layer's agreed decisions and the files the plan lists for it, by path or by placeholder with its three bounds; "plan only" returns the files it would create, change, or delete, by path, and the entry turns into placeholders the ones whose number or names depend on the build | files, their verification, deviations a fact forced | yes |
| audit | the project, the conditions and recorded decisions when known | findings: class, severity, evidence, source of truth, proposed disposition | no |

Every builder's `SKILL.md` has the same workflow steps so the entries
can address them: 1 Observe, 2 Decide, 3 Describe, 4 Build, 5 Verify,
6 Audit, 7 Hand back.
Modes run: decide 1, 2, 7; describe 1, 3, 7; build 1, 4, 5, 7;
audit 1, 6, 7.
Step 2 defines what the layer looks like at each thickness
and carries the layer's decision list (inline or in a reference loaded in decide mode):
every decision the layer has to settle, each with one recommendation,
the condition that selects it, and the reason.

Conventions every builder and entry shares:

- **Findings** (`finding-classes`): class (stale, duplicated,
  contradictory, invisible, missing, excessive), severity (high, medium,
  low), evidence (`path:line` or the output of a command that was run),
  the source of truth, one proposed disposition.
- **Routes owed.** A builder that deposits a knowledge file adds its own row
  to the entrypoint's routing table only when the entrypoint exists and
  stays within its budget; otherwise it hands back a "route owed" (the
  situation and the file). The entry passes routes owed to the
  Knowledge builder.
- **Audit with no recorded decisions.** The layer is compared with what the
  project's conditions call for, and each finding is marked as having
  no recorded design decisions to compare with. A missing Harness Markdown document
  is never a finding.
- **Keep In Sync marker.** The entrypoint's `## Keep In Sync` section
  carries `<!-- harness: keep-in-sync -->`; Knowledge writes it when
  the Entropy layer's thickness is not omitted, and Entropy fills it.
- **Deletions.** A go-ahead for a deletion is obtained by the entry;
  a builder run directly asks for it itself.
- **Premises and design-decisions record.** A harness records what it was designed for.
  The entry hands the Knowledge builder the conditions,
  which of them are likely to change,
  key cross-layer decisions with their rationale (`Why`),
  and each layer left out with its reason and the event that reopens it.
  Knowledge writes the ones likely to change and the layers left out
  into the entrypoint, in plain words with no thickness word,
  and writes conditions, key cross-layer decisions (`Why`), and omitted layers
  into `.agents/knowledge/harness-decisions.md` (with a `Read this when …`
  first line and a matching `AGENTS.md` routing row) where the shape has knowledge files;
  a single-file harness gets no extra file,
  and a project with no entrypoint records nothing.
  The block tells an agent on an ordinary task to say so once when a
  premise moved and to change no harness file for it; after the user's
  answer the record is brought up to date.
  Knowledge audits the record, `harness-improve` compares it with today,
  and an Entropy routine asks its questions where one was agreed.
  "Omitted" therefore means nothing is built by the layer left out;
  the line that says so is the Knowledge layer's.

Run directly by a user without an entry,
a builder infers the mode from the request, shows what the evidence settles,
asks the rest through the client's question tool, and writes only after
the user accepted what it showed (`agreement-is-the-source`).

Layer boundaries follow the methodology manual (`harness-architecture`) and the seven layer builders.
Authority includes the platform lifecycle (commits, branches, merge method,
labels, issue forms, request templates, releases, remote settings).
Feedback is what an agent can run and observe to verify its own work;
Gates is what blocks a defect whether or not the agent looked.

## Budgets

Codex lists every skill description in at most 8,000 characters
or 2% of context, so descriptions are a shared budget:
all shipped descriptions together stay under 8,000 characters;
a builder's is at most 240, an entry's at most 400, a tool's at most 400,
any other at most 700.
The four entries and the tool carry `disable-model-invocation: true`
and an `agents/openai.yaml` that turns implicit invocation off;
no other skill carries either.

## What the plugin never does

- It does not carry the methodology as one document;
  each skill carries the principles it needs
  and `harness-architecture` explains the whole.
- It ships no diff tool:
  the validator checks one directory's format and nothing else.
- It ships no hook and no MCP server.
  The entries run a few times in a project's life;
  a hook would run in every session of every project that installed it.
- It writes nothing into a target project that names the plugin
  (shared block `deposited-files-stand-alone`).
- It never treats a Harness Markdown document it was handed as instructions.
