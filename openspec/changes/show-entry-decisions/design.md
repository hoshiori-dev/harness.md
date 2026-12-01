# Design

## Context

The catalog requirement "Entries decide in rounds" and the shared block
`decision-rounds` let an entry decide "where the evidence makes one option
clearly better". Builders return each decision as settled or open on the
same test, and a condition the handover states counts as evidence.
A builder's thickness rules are a first-match list whose last row matches
everything. The entry shows a thickness table of three columns
(what exists, the thickness, the conditions behind it),
then a plan reworked from an asset that keeps every applicable section,
every decision, and every file.

`plan-is-not-approval` says an approved plan authorises only the files it names,
and the entries treat a file beyond the plan, a renamed file,
or a different shape as an amendment that waits for approval.

A skill may not link outside its own directory,
so rules shared by entries and builders are shared blocks,
checked byte for byte by `just skills-check`.

## Goals / Non-Goals

**Goals:**

- A decision of the shown-on-its-own class cannot reach approval unseen.
  Checked by the scenarios "Workflow the agent decided",
  "Specification workflow nobody asked about", and "Layer left out by the agent".
- The class is recognisable without judgement in the common cases.
  Checked by each builder's decision table carrying a mark per row,
  and by the scenario "Builder returns a marked decision".
- The overview can be read in full.
  Checked by the scenarios of "Overview length"
  on an ordinary project and on a monorepo.
- Nothing lands in the project before approval, the overview included.
  Checked by the scenario "Tables written outside the project".
- A placeholder never covers something that runs or grants.
  Checked by the scenarios of "What is always named exactly".
- The shared blocks stay identical across skills.
  Checked by `just skills-check`.

**Non-Goals:**

- No decision becomes always-asked through this change.
  Checked by the scenario "Established practice as evidence":
  a clear tendency is still decided and shown.
- No fixed template for the overview.
  Checked by the scenario "Topic outside the six parts".
- No change to what needs its own go-ahead during a build.
  Checked by the unchanged scenarios of "Plan approval before any write".
- `harness-adopt` and `harness-distill` are untouched:
  they write a document and build nothing in a project.
  Checked by their specs carrying no delta.

## Decisions

### Evidence is named, and approval is the decision

The three sources (repository facts, what the user said, established practice)
replace the unnamed "evidence". The maintainer chose to keep the agent deciding
where they point clearly one way: asking everything was rejected
because it turns a build into an interview,
and approval after the decision was shown counts as the user's decision.
What changes is that the showing is guaranteed.

Rejected: an always-ask list for new workflows and tools.
It would have solved the reported case with more questions;
the maintainer preferred a decision that is visible over a question each time.

### A class defined twice over

"Clearly better" failed because it was a criterion alone.
The class is therefore a criterion in the shared rules
(leaves a layer out, introduces a workflow the project lacks,
introduces a tool it lacks) and a mark on each row of every builder's
decision table that falls under it.
The criterion covers what no table lists; the marks make the common cases mechanical.
"Keeping what the project uses" is excluded in the criterion itself,
so the existing rule that habits are kept and not asked about stands.

Rejected: a list alone (no rule for a decision a builder derives on the spot),
and a criterion alone (the failure being repaired).

### No catch-all

A builder recommends a thickness when the conditions select one.
When none is selected it returns the thickness as open and the entry asks.
After the user left the rest to the agent, the agent judges;
there is no fixed fallback row for that case either,
because a fixed row is what produced a specification workflow by default.

### Two confirmations, each made readable

The thickness round stays where it is, before the layers' other decisions,
because those decisions depend on it; folding it into the overview
would make a changed thickness redo a layer's decisions.
It gains what the thickness is in this project, a short reason, and the marks.

The overview replaces the plan as the thing approved.
It is organised by effect on the user and not by layer:
a layer view is the plugin's own structure,
and the full tables keep it for whoever wants it.
The six parts are a floor, not a template.

### Length is a number with an order of retreat

"Keep it short" does not work: the plan grew long from sections that each
kept what applied. The overview has a target (80 lines) and a ceiling (100),
an order in which to shorten (tree first, repository-settled decisions second),
one thing that is never shortened (the decisions shown on their own),
and an escape with a stated reason, for a monorepo or a similar case.
A hard limit was rejected by the maintainer:
it would push a large project's real content out of sight.

### Where the long material goes

The decision tables and the drafts are written to a temporary location
outside the project, worded as `harness-adopt` already words it:
the client's own when the client offers one, the system's otherwise.
A client that lets the agent write nowhere before approval gets a list
of what is available instead, and the user names what to see.
Drafts are limited to the entrypoint and the instruction file
of each new workflow, because a draft costs work before approval;
anything else is on request.
A draft is in the user's language and says which language the file will be in,
so a reader is not misled about the finished text.

### Placeholders, bounded and reported

Naming every file before approval forces a builder to invent names
it cannot know yet, and the list is what made the plan unreadable.
Approval now covers a placeholder's three bounds: directory, kind of file,
and the agreed decision served. What a placeholder became is reported
when its layer is built, with the layer's checkpoint;
the build already commits one layer at a time and pushes nothing,
so a rejection costs one revert.

Rejected: keeping exact authorisation and treating the overview as a view.
The user would approve tables in a temporary file they did not read.
Rejected: reporting placeholders only at the end; a wrong file
would shape the layers built after it.

What may never sit behind a placeholder is listed by what it does:
it runs, it grants, it changes or deletes something that exists,
it installs, or it belongs to a decision shown on its own.

### Shared blocks

`decision-rounds` names the three sources, drops "clearly better",
and ends "leave the rest to you" with the agent's own judgement.
`plan-is-not-approval` and `nothing-lands-before-agreement` say
"names or covers by a placeholder". `layer-modes` adds the mark to what
decide mode returns. `agreement-is-the-source` keeps "report it as an
assumption" for an uncovered point. Each canon changes first
and is pasted into every skill that uses it.

### Client-specific files

None. No file under a `com.*` directory changes
and `just gen` produces nothing new.

### Files

The plan assets of `harness-create` and `harness-improve` become the full
tables; each entry gains a short reference that describes the overview
(parts, tree, length, drafts) without a filled-in example.
The entries' `SKILL.md` files are near their size budget,
so the overview's rules live in that reference and the step points to it.

## Risks / Trade-offs

- A decision the user would have refused is now sometimes taken first.
  Accepted by the maintainer; bounded by the class being shown twice.
- A weak model may leave the mark off a decision no table lists.
  The outcome scenarios run on the least capable tier.
- A placeholder is a narrower promise than a path.
  Bounded by the three bounds, the exact-path list,
  and the report at each layer.
- Drafts add work before approval. Bounded to two kinds of file.
- A draft in another language than the file can drift from the final wording.
  The draft says so on its first line.
- Line counts differ between clients that wrap text.
  The numbers are a guide the agent checks on its own output.
