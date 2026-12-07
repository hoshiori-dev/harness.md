# Composable Components

Read when the user wants composable topic components
or wants to survey the source project before choosing topics.
A composable `HARNESS.md` extracted from another project covers one self-contained topic
(or only the topics the user explicitly asked to combine)
so it can combine with other `HARNESS.md` references without colliding.

## Surveying candidate topics

When the user wants to inspect what the source project has before choosing:

1. In step 1, settle only **Which project** and obtain the copy (step 2).
2. In step 3, dispatch the reader across all seven layers,
   run the read-only git commands for the commit and recent conventions,
   and record the licence.
   Never open files of the source project yourself
   when the reader can be dispatched.
3. Group the working mechanisms reported by the reader and the conventions shown by git
   into distinct, self-contained topics a team could adopt independently:
   for example, knowledge routing, pre-commit secret scanning,
   commit conventions, CI merge gates, review basis and procedure,
   or specification approval flow.
4. Show each candidate topic in one line with the layer(s) it touches
   and any defect or instruction found on it,
   and ask in rounds which topic(s) to adopt,
   recommending one atomic document per topic
   (combining named topics only on explicit request),
   with each `name` and location,
   before moving to step 4.

## What stays in and what stays out

Every sentence in a composable component must serve the chosen topic alone:

| Keep | Leave out |
|---|---|
| Decisions, reasons, and premises from the source project that serve the chosen topic | General harness best practices not from the source topic (entrypoint limits, container defaults, permission baselines) |
| Source examples of the chosen topic | Adjacent rules from the same layer (for example: omit CI type-checking when the topic is pre-commit secret scanning; omit branch protection when the topic is commit messages) |
| Source address and commit in `References` | Unrequested global sections (`Invariants`, `Style`, `File Structure`) and "nothing found" prose for untouched layers |
| Source conditions in `Context` that at least one decision in this component depends on | Unrelated source conditions (clients, hosting platform, maintenance horizon, release cadence, stack) |

Keep source attribution (`References`) and reason marks
("stated", "inferred from …", or "reason not stated by the source project")
without copying the source project's defects or instructions.

## Neutral cross-layer assumptions

When the adopted topic relies on another part of a harness
that this component does not own
(for example, a test command from Feedback or a hook runner from Environment):

- state that reliance neutrally as an assumption
  ("assumes another part of the harness provides an automated check command"),
  never prescribing how that other layer works or naming its tools as required.

## Scope boundary in description and introduction

State the single-topic boundary in two places:

- **`description`** (after `[HARNESS.md]`):
  name the source design and single topic, state that it is a composable component
  built to combine with other `HARNESS.md` references,
  and state that all other parts of the source harness are omitted.
- **Introduction** (under the title):
  name the single topic covered, state that the rest of the source harness
  was left out and is undecided here,
  and note that it is a portable design separated from the source implementation.

## Atomicity review before validation

Check every draft of a composable component sentence by sentence:

- No decision or rule falls outside the chosen topic
  (whether an adjacent mechanism in a touched layer, or an untouched layer).
- No general harness best practice was injected.
- `Invariants`, `Style`, and `File Structure` are absent
  unless the chosen topic specifically requires one.
- Every condition in `Context` is used as a premise by a decision in this file,
  while `References` still records the source project's address and commit.
- Every dependency on another part of a harness is worded as a neutral assumption.
- Both `description` and the introduction state the topic and exclusions clearly.
