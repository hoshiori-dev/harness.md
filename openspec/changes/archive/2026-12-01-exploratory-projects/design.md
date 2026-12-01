# Design

## Context

Six conditions drive every thickness: the cost of a wrong change,
the maintenance horizon, who relies on the conventions,
how unattended agents are, the platform, and the clients.
The Completion layer's rules are a first-match list:
omitted for a short-lived, watched, cheap project; thick for several
committers or unattended agents; light for one watched maintainer whose
changes fit one session; medium for anything else.
The table exists three times: in `completion-building`, in `harness-create`,
and in `harness-architecture`.
`spec-driven-development` offers three levels and no answer below spec-first.

This change assumes `show-entry-decisions` (a recommendation to leave
a layer out is shown on its own; no default stands in for a question)
and `record-harness-premises` (the entrypoint says what was left out
and when to decide again).

## Goals / Non-Goals

**Goals:**

- Exploratory work can be named as such, whatever its horizon.
  Checked by the scenarios "Goal cannot be stated" and "Exploration that lasts".
- The plugin's two voices agree: what an entry proposes
  and what `spec-driven-development` answers.
  Checked by running "Feasibility being explored" and
  "Asked in an exploratory project" on the same project description.
- The position "cost scales with the carrier" survives where it holds.
  Checked by the scenario "Small change with a statable goal".
- The three copies of the table agree. Checked by reading them in the
  self-review; nothing compares them mechanically.

**Non-Goals:**

- The condition is not inferred. Checked by the scenario
  "Repository that calls itself a prototype".
- No condition leaves the layer out by itself.
  Checked by the builder returning a recommendation the user confirms.
- No new level of spec-driven development is defined.
  "Not now" is the absence of a level, with a point of return.
- The other six layers get no new rule from the seventh condition here.

## Decisions

### A condition about the work, always asked

The existing conditions describe the project and its people;
none says whether the work can be specified at all.
The new one has three answers because the middle case
(direction clear, details settle on the way) is the most common
and needs the lightest form, not none.
It is asked every time, with what the repository suggests as the default:
a README that says "prototype" describes the code,
while the condition is about how the developer works.

Rejected: inferring it like "one maintainer" (too easy to get wrong
from traces), and two answers (the middle case would be forced to one side).

### A reason to propose, not a reason to decide

"No" makes the builder recommend leaving the layer out;
the user confirms. The maintainer ruled out both automatic variants:
constant supervision alone, and an unstatable goal alone.
Supervision lowers the cost of a misunderstanding within a session
and says nothing about work that outlasts one.
A tool already in use with an unstatable goal is a real conflict,
so the builder returns it open instead of ruling.

### No catch-all in the Completion table

"Anything else: medium" is the row that produced a specification workflow
nobody chose. The table keeps the rows whose conditions select a thickness
and ends there. A specification contract is selected by what the old row
gave as examples: maintenance past one release, a costly wrong change,
or a specification tool already in use.
What matches no row is returned open, with what each option costs and buys.
This contradicts nothing in the entry: its own guidance already says
a layer no condition demands stays thin.

### `spec-driven-development` gains a premise

"Never answer that specs are not worth it" rests on a specification
being writable: then its cost can always be lowered by a lighter carrier.
The requirement keeps the rule with that premise stated.
Where the goal cannot be stated, the skill recommends not adopting now
and names the return points, and its advice on "just start coding"
does not apply.
The existing scenario "Code requested before the specification"
stays as it is: it describes an export whose goal is known.

Rejected: deleting the rule (the agent would again talk users out of
specifications for small but well-understood changes),
and "not now, never never" for every case
(size and lifetime would return as reasons to skip).

### How the skill learns the premise

From the user in the conversation, or from the project's recorded premises.
It does not ask the condition itself on every use;
a project that records nothing and a user who says nothing get the existing advice.

### Three copies of one table

The table is edited in `completion-building` first,
then in `harness-create` and `harness-architecture` in the same commit.
A shared block was considered and rejected for now:
the three copies differ in columns, and a block must be identical.

### Client-specific files

None. No file under a `com.*` directory changes.

## Risks / Trade-offs

- A user may answer "no" to avoid specifications in a project that needs them.
  The answer leads to a recommendation shown on its own, with its reason,
  and the record names when to decide again.
- "Roughly" may become the answer nobody thinks about.
  It leads to the lightest form, which costs one entrypoint entry.
- More thicknesses come back open, so more questions in ordinary projects.
  Bounded to the cases no condition selects.
- The three tables can drift again. The self-review reads them;
  a mechanical check is a separate change.
