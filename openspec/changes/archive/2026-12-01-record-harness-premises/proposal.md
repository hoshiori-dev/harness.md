# Proposal

Issue: [#38](https://github.com/hoshiori-dev/harness.md/issues/38).
Carried in one pull request with `show-entry-decisions` (#37), which it follows,
and `exploratory-projects` (#39), which builds on it.

## Why

A harness is designed for the project's conditions on the day it is built,
and nothing in the project records them: they live in the plan,
and the plan is never written into the project.
A layer left out on purpose leaves no trace,
so a later session cannot tell a deliberate omission from an oversight.
Nothing notices that a condition moved (a second committer,
agents now unattended, a prototype that was kept).
`harness-improve` can infer today's conditions but has nothing to compare
them with, and it runs only when someone remembers to call it.
A thin harness therefore stays thin after the reason for it has ended.

## What Changes

Domain: `skill`. Clients: Claude Code, Codex, and Antigravity.
No entry is added or removed.

- A harness records its premises. The entrypoint states the few that are
  likely to change and each layer left out on purpose, with its reason
  and when to decide again; the full conditions go in a knowledge file
  where the project has knowledge files.
  Layers built thin are not listed. A project with no entrypoint records nothing.
- The record tells an agent on an ordinary task to say so once
  when a premise stops holding and to propose deciding again,
  without changing the harness itself.
- After the user's answer the record is brought up to date:
  the harness is redesigned, or the record states the new fact,
  that the design was kept, and the date.
- Changed: `knowledge-building` writes and audits the record;
  `harness-create` hands it the conditions and the omissions;
  `harness-improve` compares the record with today and keeps it current;
  `entropy-building` includes it in a routine and a self-check
  where the project has them.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill`: a harness records its premises, and what the record asks of an agent.
- `skill/knowledge-building`: depositing and auditing the record.
- `skill/harness-create`: handing over what is recorded.
- `skill/harness-improve`: comparing and updating the record.
- `skill/entropy-building`: keeping the record with the harness.

## Impact

- `skills/knowledge-building/`: the entrypoint asset, a conditions asset,
  the build and audit steps.
- `skills/harness-create/` and `skills/harness-improve/`: the handover,
  the fitness reference, the plan assets.
- `skills/entropy-building/`: the routine and self-check assets.
- `.agents/knowledge/plugin-architecture.md`.
- This repository's own entrypoint is not changed by this change.
- A harness built earlier keeps working; `harness-improve` and an audit
  propose the record for it.

## Acceptance

**Becomes true:**

- A harness created with a layer left out has an entrypoint naming the layer,
  the reason, and when to decide again, with no thickness word
  (scenario "Layer left out on purpose").
- An agent working from that entrypoint points out a premise that moved
  and changes no harness file for it
  (scenario "Premise moves during an ordinary task").
- After "keep it as it is" the record states the new fact and the date,
  and a later session raises nothing (scenario "User keeps the design").
- `harness-improve` reports a recorded premise that no longer holds
  (scenario "Prototype that was kept").
- A single-file harness gets no extra file (scenario "Single-file harness").
- `just skills-check` and `just check` pass, and the behavioural test results
  of every new scenario are recorded in the pull request.

**Stays true:**

- The entrypoint stays within its agreed budget, or the overrun is reported.
- Nothing deposited names the plugin or uses its thickness words undefined.
- An agent on an ordinary task never redesigns the harness by itself.
- A project needs no `HARNESS.md` for any of this.
- An anchor document, where a project has one, remains the source of design intent.
