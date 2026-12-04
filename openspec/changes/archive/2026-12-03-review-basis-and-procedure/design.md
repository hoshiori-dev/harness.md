# Design

## Context

Review sits in the Feedback builder today:
`references/review-pass.md` describes evidence, self-check steps,
and one read-only reviewer in a fresh context,
and `assets/reviewer-instructions.md` is that reviewer's starting text.
The reviewer answers one question, whether a change meets its specification,
in one pass, with `PASS` or `FAIL`.
`harness-create`'s thickness table lists it in the thick row of Feedback.

The format gives Feedback "which commands the agent runs,
and which output or state it observes,
to check the correctness of its own changes",
and Completion "what conditions must be met for a piece of work
to count as truly complete and deliverable".
A review by another reader that decides whether a change may be handed on
is a condition of delivery, not something the working agent runs and observes.

This repository's own harness holds the practice this change generalises:
`.agents/knowledge/review.md` (the basis, the form of a finding,
acting on findings, the procedure before ready)
and the handoff rules in `.agents/knowledge/agent-authority.md`.
It was run on pull request #42 over six rounds,
and that run is the evidence for several decisions below.

`completion-building`'s description is 211 characters of 240.
Its decision list has ten rows, and its thickness words describe
how much specification workflow the project carries.
Issues #37 to #39 (pull request #40) change `harness-create`
and `harness-improve`; this change leaves `harness-create`'s spec alone
and adds one requirement to `harness-improve`'s,
so the two changes meet only in `symptoms.md` and `thickness.md`.

## Goals / Non-Goals

**Goals:**

- Review is settled and built by one layer.
  Checked by the scenarios "Review handed over", "Client without subagents",
  and "Reviewer that can write" of `feedback-building`,
  and by `just skills-check` (no reviewer asset left under Feedback).
- The amount of review is selected by a condition the entries already
  settle, so no entry asks a new question.
  Checked by the scenarios of "Review follows how unattended agents are";
  `harness-create`'s spec has no delta.
- A basis never states a fact about the project that was not observed
  or given. Checked by "Private project" and "Who supplies input is unknown".
- A deposited review can end.
  Checked by the scenarios "Full procedure" and "Loop with no end".
- Nothing deposited is a filled-in example.
  Checked by `just skills-check` (placeholders only on `# CONFIGURE:` lines)
  and by reading the two assets.
- The description budget holds. Checked by `just skills-check`.

**Non-Goals:**

- A check, hook, or CI job that runs or enforces a review.
- A reviewer shipped as an agent of the plugin:
  the reviewer is deposited in the project, in the form its client offers.
- Reviewing one change, or reviewing for a person.
- A review basis for prose, visual design, or anything only a person judges.
- A format change, a new layer, a new skill, or a new condition in the entries.
- Converting a reviewer an earlier build deposited.

## Decisions

### Review belongs to Completion, and the reviewer moves with it

The Completion builder owns the basis, the reviewer, and the procedure;
the Feedback builder keeps evidence and self-check steps
and hands a review back for the layer that owns Completion.
The reason is the format's own boundary, quoted above,
and that a concept split over two builders has two places to drift.

Rejected: extend the reviewer where it is, in Feedback.
The smaller diff, but "when is a change ready" would then be answered
by the layer that the format gives the working agent's own checks,
and the finishing rules of Completion would point across a layer boundary
for their central step.
Rejected: basis in Completion, reviewer in Feedback.
Every brief needs the basis word for word,
so the two halves could not be built or audited apart.

### One decision with four forms, apart from the layer's thickness

Review is one more row of the Completion decision list.
Its four forms (none, basis, basis with one reviewer and one round,
basis with the full procedure) are selected by how unattended agents are
and whether any agent reviews code, not by the layer's thickness word,
which keeps meaning how much specification workflow the project carries.

A project whose conditions select omitted (the goal of a change
cannot be stated first, say) can still have unattended agent review.
For it the builder does not recommend the layer omitted:
it returns the review decision and says nothing else of the layer is built
(scenario "Layer otherwise omitted").
The entries' rule that an omitted layer builds nothing stays whole.

Rejected: tie the forms to light, medium, and thick.
A disposable prototype with heavy agent review, and a ten-year library
where a person reads every diff, would both get the wrong amount.
Rejected: a new condition in the entries ("does an agent review code").
The entries already settle how unattended agents are;
where that does not answer the question,
the builder returns the decision open,
and the entry asks on any layer whose confirmed thickness is not omitted,
which is the existing mechanism.
When the layer is proposed and confirmed as omitted
(a watched throwaway project, or work whose goal cannot be stated first,
with nothing showing whether an agent reviews code),
the entries drop the layer's decisions and do not ask the review question;
such a project gets review rules only if the user keeps the layer
when confirming thicknesses, or invokes `completion-building` directly.

### The rows of a basis are observed, and open where they are not

Decide mode proposes one row per component it found
(what the inventory and the entry's observation show: services, libraries,
migrations, CI, deposited templates, the harness itself),
with typical use and suppliers of input taken from the conditions
(hosting, who can push, whether outside contributions arrive).
A supplier the evidence does not show is an open decision.
The asset is a table head, the two finding forms, the triage rules,
and placeholder rows on `# CONFIGURE:` lines; it carries no component.

Rejected: ship a table of common components to choose from.
It would be a filled-in example by another name,
and a row copied for a project it does not describe is exactly the wider
model a basis exists to prevent.

### What is general and what is conditional

General, in every form that has a procedure:
review after green checks; reviewers in clean contexts with a brief that
carries the rows and never the author's opinion; the owning agent confirms
and triages; a round is repeated only after a fix to logic;
a limit on rounds; a record; after a person's review, another round
only at that person's request.

Configurable: the limit on rounds, five unless the agreed decisions differ.
Five is what this repository uses; no evidence favours another number.

Conditional on the project:
the pipeline reviewer, only where the project has CI;
keeping unfixed security findings out of public comments,
and leaving a flaw the main branch already carries off the branch under review,
only where the project is public or has a private channel for security reports.
In a private project with no such channel both rules would hide findings
from the only people who can act on them.

Where the record goes (a comment on the request, the request's text,
the final message) follows the evidence decision the Feedback layer returns;
posting it is an outward action and follows the Authority layer's rules.
The Completion builder states the record's content and names no platform call.

### The checks a review waits for are not named here

The procedure takes "the checks are green" from the agreed decisions
of the Feedback and Gates layers, as decision 7 already does for the checks
run while working. With none agreed and none found it builds the basis
and hands back the gap. Pull request #42 showed why the wording matters:
"no check is red" let a review start while a check had not yet appeared,
so the deposited text says which checks must have reported success
and that an absent one has not passed.

### Two lessons go into the manual, not into rules

From the run on pull request #42:
a fix to a low finding costs a round and can add a defect
(one medium finding there came from such a fix);
and a finding that different reviewers keep raising
means the reason for leaving it was weak.
Both are judgement, and a rule made of either would be gamed or misapplied
by the weakest supported model ("fix nothing low", "fix anything raised twice").
The manual states them as reasons; the deposited triage rule stays
"fix when the fix costs less than the harm".

### Reviewers an earlier build left

A project built before this change may hold a reviewer and its instructions
with no basis. The Completion audit reports the missing basis
and names the reviewer as kept; the Feedback audit says nothing about it.
Nothing converts or deletes it: `harness-improve` proposes the basis,
and the user decides.

### Files

- `skills/completion-building/`: `SKILL.md` (description gains "review";
  step 2 points to the decision; step 6 points to the findings);
  `references/decisions.md` (row 11 and its marks);
  `references/audit-findings.md`; new `references/review.md`
  (forms, rows, finding forms, procedure, the conditional rules);
  new `assets/knowledge-review.md` and `assets/reviewer-brief.md`.
- `skills/feedback-building/`: `SKILL.md`, `references/decisions.md`,
  `references/audit-findings.md`; `references/review-pass.md` keeps
  evidence, self-check steps, and placement, and loses the reviewer;
  `assets/reviewer-instructions.md` is deleted, its questions carried
  into the brief skeleton.
- `skills/harness-improve/references/symptoms.md`: one row.
- `skills/harness-architecture/`: new `references/review.md`
  and its pointer in `SKILL.md`.
- `skills/harness-create/references/thickness.md`: the reviewer leaves
  the Feedback row.
- No file under a `com.*` directory changes and `just gen` produces nothing
  new: no skill or agent is added, renamed, or removed.

## Risks / Trade-offs

- The Completion builder grows by one reference and two assets.
  Its `SKILL.md` gains pointers only; the detail is disclosed on demand.
- A review procedure is advisory text: nothing forces an agent to follow it.
  That is stated in the deposited file, as `review-pass.md` states it today;
  a review that must block stays a person's approval on the platform.
- Pull request #40 edits `harness-create`'s `thickness.md` and
  `harness-improve`'s `symptoms.md`. Whichever merges second rebases;
  the edits are to different rows.
- The behavioural scenarios for the four forms depend on how the weakest tier
  reads "how unattended agents are". If it cannot separate the middle two
  forms, they are returned open more often, which costs a question
  and builds nothing wrong.
