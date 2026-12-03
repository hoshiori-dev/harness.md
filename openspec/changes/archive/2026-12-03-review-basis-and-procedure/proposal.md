# Proposal

Issue: [#43](https://github.com/hoshiori-dev/harness.md/issues/43).
The practice it brings into the plugin was built for this repository's
own harness in issues #28 and #41.

## Why

A project that lets agents review code meets the same problem every time.
An agent asked to review is under pressure to produce something,
so it reports problems in sound code as well,
including ones nobody can reach through any real use of the project.
Each such finding that is fixed adds text or code,
and the next round returns as many again.
The more of the work agents do unattended, the more this costs,
and a project that automates review cannot go around it.

The plugin builds one read-only reviewer in a fresh context
that checks a change against its specification.
Its own text says that a reviewer told to find problems always finds some,
and offers no answer.
Nothing in the plugin states what a review is judged on,
what a finding must show before it counts,
which findings are worth fixing, or when a review is over.

## What Changes

Domain: `skill`.
Clients: Claude Code, Codex, and Antigravity.
No entry is added or removed.

- Changed: `completion-building` owns review.
  It settles, with the layer's other decisions,
  whether the project gets a review basis and how much procedure,
  from how much of the work agents do without a person watching.
  - No agent reviews code: nothing is built, and the reason is said.
  - A person starts each agent review: a review basis.
    Per component of the project it states the typical use,
    who can supply input, the question a security review asks,
    the question an implementation review asks,
    and what is outside the model;
    then what a finding must state,
    and the rule that a fix costing more than the harm is not made.
  - An agent takes its own task to the point of review:
    the basis, and one reviewer in a clean context for one round.
  - Agents work unattended:
    the basis and a full procedure.
    A review starts when the project's checks are green.
    An implementation review and a security review run
    in separate clean contexts,
    with a pipeline review where the project has CI and a change touches it.
    The agent that owns the task confirms each finding
    and fixes those worth fixing.
    A fix that changed logic is followed by another round,
    fixes of wording end the review,
    and a limit on rounds, five unless the project says otherwise,
    ends it without a pass.
    The record of the review stays with the change.
    After a person has reviewed, the next independent review runs
    when that person asks.
  - Where no condition selects one of these, the decision is returned open.
- Changed: the rows of a review basis come from the project.
  Nothing assumes the project is public,
  and a reader that is not in the project is not written in.
  Two rules are built only where the project is public
  or has a private channel for security reports:
  an unfixed security finding is not described in a public comment,
  and a flaw the main branch already carries is not fixed on the branch
  under review.
- Changed: `completion-building` audits review.
  It reports automated review with no basis,
  a review loop with no rule that ends it,
  a pass defined as "no findings",
  a review that starts before the checks are green,
  and a reviewer that can change files.
- Changed: `feedback-building` builds no reviewer.
  It keeps the checks, the evidence a finished task carries,
  and self-check steps;
  a review among the decisions handed to it goes back
  for the layer that owns Completion.
- Changed: `harness-improve` treats review rounds that do not end,
  and review fixes that keep adding code or text,
  as a symptom, and looks for its cause in the Completion layer first.
- Changed: `harness-architecture` answers why a review needs a basis,
  why passing is never "no findings",
  and what fixing a small finding costs.
- Unchanged: the `HARNESS.md` format.
  Component facts are `Context`; review rules are `Completion`.
- Unchanged: `harness-create`, `harness-distill`, `harness-adopt`,
  every other skill, and both agents.
  The condition that selects the amount of review
  is one the entries already settle (how unattended agents are).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill/completion-building`: the review decision and its four forms,
  where the rows of a basis come from, what build deposits for review,
  and the audit findings about review.
- `skill/feedback-building`: no reviewer is built or described here;
  a review handed over is returned for the layer that owns Completion.
- `skill/harness-improve`: review that does not converge is a symptom.
- `skill/harness-architecture`: the method's account of review.

## Impact

- `skills/completion-building/`: `SKILL.md` (description, step 2, audit),
  `references/decisions.md` and `references/audit-findings.md`,
  a new reference on review, and two new assets:
  the skeleton of a review knowledge file and of a reviewer's brief.
- `skills/feedback-building/`: `SKILL.md`, `references/decisions.md`,
  `references/audit-findings.md`, `references/review-pass.md`
  (self-check steps and evidence remain),
  and the removal of `assets/reviewer-instructions.md`.
- `skills/harness-improve/references/symptoms.md`.
- `skills/harness-architecture/`: one new reference and its pointer.
- `skills/harness-create/references/thickness.md`,
  whose table lists the reviewer under Feedback:
  the row moves, the entry's behaviour does not change.
- The Purpose paragraphs of the two builders' specs, edited at archive.
- No README, website, or generated file changes:
  none of them says which layer holds review.
- A harness built before this change keeps working:
  a reviewer deposited by the Feedback layer stays where it is
  until `harness-improve` is run,
  whose audit then reports it against the Completion layer.

## Acceptance

**Becomes true:**

- Handed the Completion layer for a project whose agents work unattended,
  the builder returns a review basis and the full procedure,
  with rows that name the project's own components
  (scenarios "Unattended agents" and "Rows from the project").
- For a project where no agent reviews code it returns no review
  and gives the reason (scenario "No agent review").
- For a project between the two it returns the form the conditions select,
  and an open decision where none is selected
  (scenarios "Review started by a person", "Agent takes its task to review",
  and "Conditions select no form").
- A private project with no outside contributors gets no row
  about an outside actor and neither of the two rules about public comments
  (scenario "Private project").
- Build deposits a review knowledge file that a clean-context reader
  can review from, and no reviewer that can change files
  (scenarios of "Build deposits the review the decisions describe").
- An audit of a layer agreed as omitted reports one finding
  when the project tells agents to review changes
  (scenario "Audit with the layer omitted but agents reviewing").
- An audit reports each of: automated review with no basis,
  a loop with no rule that ends it, a pass defined as "no findings",
  a review started on red checks, a reviewer that can write
  (scenarios of "Audit reports review that cannot converge").
- The Feedback builder, handed a review, builds none and returns it
  for the layer that owns Completion (scenario "Review handed over").
- `harness-improve`, told that review rounds never end,
  examines the Completion layer first (scenario "Review rounds never end").
- `harness-architecture`, asked why agent review keeps finding problems
  in sound code, answers from the method and changes no file
  (scenarios of "The method's account of review").
- No deposited asset holds a filled-in basis:
  the skeleton has column heads and placeholder rows only;
  `just skills-check` passes.
- The description budget holds: `completion-building` stays within 240
  characters and the total within 8,000; `just skills-check` passes.
- The behavioural test results of every changed skill's scenarios
  are recorded in the pull request.
- `just check` and `just clients-validate` pass.

**Stays true:**

- Seven layers, one builder each; no skill and no agent is added.
- A reviewer is read-only wherever it is built,
  and nothing built for review blocks a commit or a merge;
  a review that must block is a person's approval on the platform.
- No skill names a client's command, tool, or configuration key.
- Nothing is written into a target project that names the plugin.
- A builder handed over by an entry asks the user nothing.
- An omitted layer is not built.
- The `HARNESS.md` format, both validators, and every finding code
  are unchanged; every conforming document stays conforming.
