# Proposal

Issue: [#39](https://github.com/hoshiori-dev/harness.md/issues/39).
Carried in one pull request with `show-entry-decisions` (#37)
and `record-harness-premises` (#38), on both of which it builds.

## Why

Some projects exist to find out what is feasible: a quick feature prototype,
where a developer steers an agent through attempts in an isolated sandbox
and the goal becomes clear only by trying.
A specification written before such work is a guess.

The plugin cannot say so.
None of the conditions it asks describes the work itself,
so an exploratory project can only be expressed as "thrown away within a quarter",
and one that explores for longer is treated as a long-lived product.
The Completion layer may be left out only for a short-lived project with cheap mistakes.
`spec-driven-development` is told never to answer that specifications
are not worth it, and to insist on the specification when the user says
"just start coding", so in an exploratory project the agent argues against
what the user is doing.
The hub entry `exploratory-prototype` already takes the opposite position.

## What Changes

Domain: `skill`. Clients: Claude Code, Codex, and Antigravity.
No entry is added or removed.

- A seventh condition: whether the goal of a change can be stated before
  work starts (yes; roughly; no, feasibility is being explored).
  It is always asked; what the repository suggests only sets the default answer.
- When the answer is "no", the Completion layer's builder recommends leaving
  the layer out, with that reason and when to decide again, and the user decides.
  When it is "roughly", it recommends the lightest form.
  Neither answer, nor a person watching every turn, settles it alone.
- The Completion layer's thickness has no catch-all:
  conditions that select nothing return the thickness as open.
- `spec-driven-development` keeps "never answer that specs are not worth it"
  for work whose goal can be stated first. Where it cannot,
  the skill recommends not adopting now, says when to reconsider,
  and no longer insists on a specification before code.
- When to reconsider is carried by the premises record of `record-harness-premises`.
- Changed: `harness-create`, `harness-improve`, `completion-building`,
  `spec-driven-development`; and the reference of `harness-architecture`
  that repeats the conditions and the thickness table.
- Unchanged: the hub entries; the three carrier skills.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill/harness-create`: the conditions it settles.
- `skill/harness-improve`: the same condition, read from the record or asked.
- `skill/completion-building`: what it recommends when the goal cannot be stated,
  and when nothing selects a thickness.
- `skill/spec-driven-development`: the premise of its adoption advice.

## Impact

- `skills/harness-create/references/conditions.md` and `thickness.md`,
  the plan asset; `skills/harness-improve/references/fitness.md`.
- `skills/completion-building/references/decisions.md` and `SKILL.md`.
- `skills/harness-architecture/references/context-defaults.md`.
  The three copies of the Completion thickness table change together.
- `skills/spec-driven-development/references/adoption-decision.md`
  and `anchoring.md`.
- A project that already runs a specification tool is not affected:
  the tool in use is kept.

## Acceptance

**Becomes true:**

- The condition is asked even when the README calls the project a prototype
  (scenario "Repository that calls itself a prototype").
- With "no", the Completion proposal is to build nothing, for the user to decide
  (scenarios "Goal cannot be stated", "Feasibility being explored").
- A year-long exploration is not given a specification workflow for its horizon
  (scenario "Exploration that lasts").
- Conditions that select no thickness return it open (scenario "Nothing selects").
- In an exploratory project "just start coding" is followed
  (scenario "Code requested in an exploratory project").
- Where the goal can be stated, "not worth it" is still not the answer
  (scenario "Small change with a statable goal").
- The Completion thickness table reads the same in `completion-building`,
  `harness-create`, and `harness-architecture`, checked by reading the three.
- `just skills-check` and `just check` pass, and the behavioural test results
  of every new or changed scenario are recorded in the pull request.

**Stays true:**

- A specification tool in use is kept and is not asked about.
- Leaving a layer out is the user's decision.
- `spec-driven-development` recommends and never decides.
- Existing code enters the discipline without backfilled specifications.
- The hub entry `exploratory-prototype` needs no change.
