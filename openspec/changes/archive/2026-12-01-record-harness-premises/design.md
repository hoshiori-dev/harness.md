# Design

## Context

The conditions an entry settles (what a wrong change costs,
how long the project is maintained, who relies on its conventions,
how unattended agents are, the platform, the clients)
are written into the plan and nowhere else,
unless the user asked for an anchor document, which is not the default.
"Omitted" means nothing is built, the reason included.
`harness-improve` has a fitness step that lists signs a condition moved
and compares with an anchor document's context when there is one.
The entrypoint is the only file every session loads, and it has a line budget.

## Goals / Non-Goals

**Goals:**

- A later agent can tell from the project alone what the design assumed
  and what was left out on purpose.
  Checked by the scenarios of "A harness records its premises".
- A premise that moved is noticed without anyone invoking a workflow.
  Checked by the scenario "Premise moves during an ordinary task",
  run as a task given to a clean-context subagent in a built project.
- The reminder does not repeat. Checked by the scenario "User keeps the design".
- The record costs the entrypoint a few lines.
  Checked by the scenario "Budget reached" and by the project's own budget check where it has one.

**Non-Goals:**

- No machine detects a moved premise. Checked by the entropy delta
  adding only a missing-file check.
- The record does not replace an anchor document.
  Checked by the unchanged catalog requirement "The anchor document".
- Layers built thin are not justified in the project.
  Checked by the scenario "Layer built thin".

## Decisions

### The entrypoint holds what can move, the knowledge file the rest

An agent can notice a moved premise only if it reads the premise in every session,
so the premises cannot sit behind a route alone.
The entrypoint cannot carry all conditions either: its budget is about a hundred lines.
It carries the ones likely to change (who maintains, how watched the agent is,
whether the work is still exploratory, how long the project is meant to live);
the platform and the clients go to the knowledge file.

Rejected: everything in the entrypoint (a tenth of the budget),
and one entrypoint line pointing at a file (the agent would have to suspect
a change before reading what could have changed).

### Only omissions are listed

A layer built thin is visible: its sentence is in the entrypoint.
A layer left out is invisible, and its reason is usually a state that ends.
The definition of "omitted" becomes "nothing is built except the line that says so";
that line belongs to the Knowledge layer, not to the layer left out,
so a builder whose layer is omitted still writes nothing.

### The record is updated, not remembered

An agent has no memory across sessions, so "remind once" can only mean
that the record stops being false. After the user's answer the record
either changes with the redesign or states the new fact, the kept design,
and the date. The edit to the entrypoint needs the user's agreement,
which is the confirmation.

Rejected: reminding at most once per session with no write;
the same point would return in every new session.

### Who owns it

The Knowledge layer, because it owns the entrypoint and exists in nearly
every harness. Entropy would be the natural owner of "keeping the harness
true", but it is left out in exactly the short-lived projects
that need the record most. Where Entropy has a routine it asks the record's
questions; where it has a self-check, that check covers the route to the
conditions file like any other route.

### The deposited wording

The record is ordinary prose in the project's language.
It names the improving workflow only in words a deposited file may use
(what it does, not the plugin or the skill), so the file stands alone.
`knowledge-building` gets an asset with `# CONFIGURE:` lines for the
entrypoint block and one for the conditions file, and no filled-in example.

### `harness-improve`

The fitness step reads the record as it reads an anchor document's context:
a recorded premise that moved is a finding, and every decision resting
on it is in question. Where both exist the anchor document remains the
source of intent, and a disagreement between the two is a finding of
class contradictory.

### Client-specific files

None. No file under a `com.*` directory changes.

## Risks / Trade-offs

- The reminder depends on an agent reading a few lines of prose and acting
  on them unprompted. The scenario runs on the least capable tier.
- A record that is edited to match every change can drift into
  justifying a harness that no longer fits. `harness-improve` still
  compares it with the layers' conditions.
- A few lines of every entrypoint are spent on something that is rarely used.
  Accepted: without them an omission is permanent.
- Harnesses built earlier have no record. An audit reports it once, at low severity.
