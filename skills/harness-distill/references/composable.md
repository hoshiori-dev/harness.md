# Composable Components

Read when the user wants composable topic components
or wants to survey the project's harness before choosing topics.
A composable Harness Markdown (`HARNESS.md`) document covers one self-contained
topic (or only the topics the user explicitly asked to combine)
so teams can mix and match references without rules colliding across documents.

## Surveying candidate topics

When the user wants to see what the project offers before choosing:

1. Run step 2's read-only inventory across the repository.
2. Group the working mechanisms found into distinct,
   self-contained topics a team could adopt on its own:
   for example, pre-commit secret scanning, commit-message conventions,
   knowledge routing, scoped feedback commands,
   review basis and procedure, or specification approval flow.
3. Show each candidate topic in one line with the layer(s) it touches
   (Environment, Knowledge, Feedback, Gates, Authority, Completion, Entropy),
   and ask which topic(s) to extract.
4. For the chosen topics, settle one atomic portable document per topic
   (recommended; combine only on explicit request),
   each one's `name` and location before moving to step 3.

## What stays in and what stays out

Every sentence in a composable component must earn its place for the chosen topic:

| Keep | Leave out |
|---|---|
| Decisions, causal reasons, and premises that directly implement the chosen topic | General harness best practices outside the topic (entrypoint budgets, progressive disclosure, container setup, permission defaults) |
| Examples or approved assets belonging to that topic | Adjacent rules from the same layer (for example: omit branch protection and release rules when the topic is commit messages; omit CI type-checks when the topic is a pre-commit secret scan) |
| Neutral assumptions where the topic relies on another layer | Unrequested global rules (invariants, code style, layout) and untouched layers (write no "nothing found" prose for layers outside the topic) |
| Premises that at least one decision in this component rests on | Unrelated project conditions, clients, hosting platforms, maintenance horizons, or language stacks |

A decision with no visible reason still follows the marking rule
(confirmed, restated as a premise, or left out in a portable design;
"reason not recorded" or marked inference in an as-is report).

## Neutral cross-layer assumptions

When the chosen topic relies on another part of a harness
that this component does not own
(for example, a pre-commit runner in Environment,
a test or check command in Feedback,
or required status checks on a hosting platform):

- state that reliance in plain words as an assumption
  ("assumes the project runs pre-commit hooks",
  "assumes a command runs the project's automated checks");
- never prescribe how that other layer is built, configured, or gated,
  and never name a concrete tool in that other layer as mandatory.

## Scope boundary in description and introduction

State the single-topic boundary in two places:

- **`description`** (after `[Harness Markdown]`):
  name the single topic, state that the document is a composable component
  built to combine with other Harness Markdown references,
  state when to open on demand for harness design or audit,
  and state that routine coding tasks do not load it and all other harness
  topics are left out.
- **Introduction**:
  name the single topic covered, explain what it achieves on its own,
  and state explicitly that every other part of a harness
  is left out and undecided here (not absent from the source project).

## Atomicity review before validation

Check every draft of a composable component sentence by sentence:

- No decision, rule, or setting falls outside the chosen topic
  (whether an adjacent rule in a touched layer, or an untouched layer).
- No general harness best practice was added as background advice.
- Unrequested global rules (invariants, style, layout) are absent
  unless the chosen topic specifically requires them.
- Every condition in premises prose is cited as a premise
  by at least one decision in this component.
- Every dependency on another part of a harness is worded as a neutral assumption.
- Both `description` and the introduction state the topic and exclusions clearly.
