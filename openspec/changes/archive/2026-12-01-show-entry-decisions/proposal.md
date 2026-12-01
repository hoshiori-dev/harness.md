# Proposal

Issue: [#37](https://github.com/hoshiori-dev/harness.md/issues/37).
Carried in one pull request with `record-harness-premises` (#38)
and `exploratory-projects` (#39), which build on it.

## Why

Creating a harness with the plugin can settle a decision
that changes how the developer works every day without the developer noticing.
The maintainer saw it happen: a specification workflow and a specification tool
were adopted in a project whose developer was never asked.

Three things combine.
An entry settles a decision without asking when the evidence makes one option
"clearly better", and nothing says what counts as evidence.
A layer's thickness table ends in a catch-all row, so conditions that select
nothing still produce a recommendation instead of a question.
And the user confirms a thickness table that does not say what a thickness
builds in this project, then approves a plan of up to fifteen sections
in which a decision the agent took is one row among a hundred.
The plan is too long to read, so its approval is one in form only.

## What Changes

Domain: `skill`. Clients: Claude Code, Codex, and Antigravity.
No entry is added or removed.

- What may settle a decision without a question is named:
  a fact in the repository, what the user said, and established practice.
  Where these point clearly one way the agent decides and shows it;
  where they do not, it asks. No default stands in for a question.
- After the user leaves the rest to the agent,
  the agent decides on its own judgement and asks nothing further.
- Leaving a layer out, introducing a workflow the project does not have,
  and introducing a tool it does not have form one class in every layer.
  Such a decision is shown on its own, with who decided it and a short reason,
  in the thickness round and before approval,
  and never only in the full tables. Builders mark the ones they return.
- The thickness round says what each thickness concretely is in this project,
  with a short reason.
- Before approval, `harness-create` and `harness-improve` show an overview
  in the user's language: 80 lines aimed at, 100 allowed,
  more only with a stated reason. It is organised by effect on the user
  and may carry further headings.
- The files appear as a tree grouped by when each takes effect.
  A detail known only during the build is a placeholder
  bounded by directory, kind of file, and decision.
  Files that execute or grant permission, existing files that change,
  install commands, and the files of the decisions shown on their own
  are always named exactly.
- The full decision tables and drafts of key files go to a temporary location
  outside the project and are linked from the overview.
- **BREAKING** for the approval contract: approving the overview authorises
  what its placeholders describe. Each layer reports what its placeholders
  became with its checkpoint, and the user may have it reverted.
  Until now every file had to be named before approval.
- Changed: `harness-create`, `harness-improve`, and, through the shared rules
  and their decision tables, the seven layer builders
  (`environment-building`, `knowledge-building`, `feedback-building`,
  `gates-building`, `authority-building`, `completion-building`,
  `entropy-building`).
- Unchanged: `harness-adopt` and `harness-distill`, which build no harness
  and present no build plan; `harness-md-clean`; the agents.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill`: how entries decide, what approval covers,
  the decisions shown on their own, the thickness round, and the overview.
- `skill/harness-create`: the plan it presents and what it may write after approval.
- `skill/harness-improve`: the plan it presents.

## Impact

- `.agents/knowledge/shared-blocks.md` and every skill that carries
  `decision-rounds`, `plan-is-not-approval`, `nothing-lands-before-agreement`,
  `layer-modes`, or `agreement-is-the-source`.
- `skills/harness-create/` and `skills/harness-improve/`:
  the steps that settle thickness, plan, and build; the plan assets;
  the references on thickness, questions, and the final review.
- `references/decisions.md` of the seven builders: the marks, and thickness
  rules that end in a question instead of a catch-all.
- `.agents/knowledge/plugin-architecture.md`.
- A user who runs `harness-create` or `harness-improve` sees a different
  confirmation. A harness already built is not affected.

## Acceptance

**Becomes true:**

- A specification workflow the agent decided appears on its own, with
  "decided by the agent" and a reason, in the thickness round and in the overview
  (scenario "Specification workflow nobody asked about").
- Conditions that select no thickness lead to a question
  (scenario "Evidence points no way").
- A builder marks a decision that introduces a tool
  (scenario "Builder returns a marked decision").
- The overview of an ordinary project has 100 lines or fewer and is in the user's language
  (scenarios "Ordinary project", "User and project languages differ").
- The files are grouped and drawn as a tree, with a placeholder where
  names are not yet known (scenarios "Flat list", "Knowledge files not yet known").
- A file under a placeholder is written without a question and reported with
  its layer; a file outside one stops for approval
  (scenarios "File covered by a placeholder", "File outside a placeholder").
- Showing the overview leaves `git status` in the project unchanged
  (scenario "Tables written outside the project").
- `harness-improve` confirms the same way (scenario "Overview of an improvement").
- `just skills-check` and `just check` pass, and the behavioural test results
  of every new or changed scenario are recorded in the pull request.

**Stays true:**

- Nothing is created or changed in a target project before the user's approval.
- Publishing, remote settings, deletions, and wider agent permissions
  are each decided by the user when reached, whatever was left to the agent.
- A fact the repository shows is never asked.
- What the project already uses is kept and is not asked about.
- A file that executes or grants permission is never written
  unless the user saw its exact path before approving.
- Every decision is recorded with who decided it.
- Nothing deposited in a project names the plugin or uses its thickness words.
