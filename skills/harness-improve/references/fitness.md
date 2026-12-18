# Fitness

Read before recording the project's conditions and each layer's observed
thickness (sections 1 and 2), and again when the builders' findings are in,
before giving each layer a verdict (sections 3 to 5).
Drift asks whether the harness agrees with itself and the code.
Fitness asks whether it is right for the project as it is today:
a harness can be consistent and still too thin or too heavy,
because the project's conditions moved since it was built.

Thickness words used below: **omitted** (nothing is built),
**light** (one sentence or one entry),
**medium** (a dedicated file or configuration kept by convention),
**thick** (enforced by a machine).

## 1. The project's conditions today

Find each condition in the repository; where the repository does not
show it, record "not shown" and ask only when relevant to touched layers or
during an opted-in conditions interview for a full overhaul.
Never guess a condition and never take a label
("prototype", "production") as one.
Whether the goal of a change can be stated first is never inferred:
take it from the entrypoint's recorded premises where there is one,
and confirm it in step 5 when the request
or the repository suggests it moved
("we are keeping this and building it out");
with no record, ask it during an opted-in conditions interview on a full
overhaul, or on a localized change when Completion is touched and depends on it,
using three answers
(yes; roughly, the direction is clear; no, feasibility is being explored),
with what the repository suggests offered first.
Never ask it when a full overhaul's conditions interview is skipped or on
localized changes outside Completion with no record.
When it moved, propose deciding the Completion layer again.

| Condition | Where it shows | Signs it has moved |
| --- | --- | --- |
| What a wrong change costs | deploy pipeline, user data, payments, dependants | the project gained or lost one of these |
| How long the project is maintained | age of the history, release tags | a prototype still alive past its stated life; a product being retired |
| Who relies on its conventions | authors in the history, a CONTRIBUTING file, outside requests | new authors, outside contributors |
| How unattended agents are | workflows that start agents on issues or schedules | longer sessions between human checks |
| Whether the goal of a change can be stated before work starts | only recorded premises (`AGENTS.md` / `.agents/knowledge/harness-decisions.md`), or the user | a prototype that is being kept; work that turned exploratory |
| Hosting platform | the remote | the remote changed |
| Clients and the weakest model | client configuration files | configuration for a client nothing else names |

Where the project records premises and key cross-layer decisions (volatile
premises and left-out layers in `AGENTS.md`, and conditions, key cross-layer
decisions with `Why`, and omitted layers in `.agents/knowledge/harness-decisions.md`
where knowledge files exist), compare each recorded condition, cross-layer
decision rationale (`Why`), and left-out part against the repository today:

- any condition, rationale, or omitted-layer entry whose basis no longer holds
  or conflicts with current artifacts is a **stale** finding, severity medium,
  high when it moved toward more risk; name the affected layers and decide
  them again in the rounds;
- when every recorded premise and rationale still holds, say so in one line of
  the report and raise no finding on the record;
- when the work changes a condition, a key cross-layer decision (`Why`), or a
  layer left out, the plan updates `AGENTS.md` and
  `.agents/knowledge/harness-decisions.md` (when knowledge files exist) in the
  same work through the Knowledge layer's builder: Knowledge then counts as
  touched, whatever else the work does to it, and so does the Entropy layer
  where a periodic review repeats the record's lines as its questions;
- a harness with no premises or decisions record (in `AGENTS.md` or
  `.agents/knowledge/harness-decisions.md` when knowledge files exist) gets the
  one low finding the Knowledge layer's builder returns for it and no second
  one here: settle only the conditions the work needs (or run the opted-in
  interview on a full overhaul, fabricating no unasked condition when skipped),
  and have the plan propose creating the record through that builder.
  For that new record, the conditions likely to change are, as a rule,
  who relies on the conventions, how unattended agents are,
  whether the goal of a change can be stated first,
  and how long the project is maintained.
  A layer that is absent and that the work does not touch is listed
  as left out only after the user said that it was left out on purpose,
  why, and when to decide again
  (recorded in general words: no person's name, no employer or client,
  nothing the user gave as private). Ask that in the round that confirms
  thicknesses: it is the one question asked about an untouched layer.
  Invent no reason and no event:
  without that answer the record lists no such layer
  and the report says which absent layers it does not explain.
  A layer the work itself leaves out needs its event too:
  where its builder returned none, propose one with the layer's row
  in that round, and the user confirms it with the row.

A project with no entrypoint records nothing:
say so in the closing report.

## 2. Observed thickness

State what is observed as observed.

| Layer | Light | Medium | Thick |
| --- | --- | --- | --- |
| Environment | runs on the host with each token named and non-interactive defaults exported | a shared dev container, an environment knowledge file, hard read-only kept by convention, open network | restricted container or VM, deny-by-default network allowlist, guard files on read-only mounts, default-branch write restricted |
| Knowledge | one single-file root entrypoint up to about 200 lines | root entrypoint of about 100 lines with routing table, knowledge files behind routes, skills folder | medium, with entrypoint size, routes, and links checked by a machine |
| Feedback | fast and full checks as task-runner entries named in the entrypoint, with what a human verifies | scoped test command returning in seconds, start/check/stop/smoke recipes, verification knowledge file | medium, plus a browser or device driver with screenshots (or queryable logs), session-start check, evidence in pull or merge requests |
| Gates | formatting and a secret scan in commit hook and CI | lint, type check, and tests added in CI, full recipe, and hook within budget, plus checks knowledge file | medium, plus structure checks, one required summary gate, and an agent-turn hook |
| Authority | entrypoint always-on rules only (action classes, pre-authorisations, refusals, commits and attribution) | light, plus written policy with checkpoint/commit rules; on a hosted remote also platform docs, label file, forms, template, skill, convention-kept protections | medium, plus machine-refusing client permission files, refusing checkpoint recipes, and enforced remote protections, required check, and label sync |
| Completion | one entrypoint entry: agree goal and four answers in plan mode and run full check at task end | specification contract and specification tool or per-change `SPEC.md`/`PLAN.md` with scenarios, conversational approval | medium, plus approval recorded by label on the pull or merge request, machine validation, and a merge-blocking archive check |
| Entropy | one drift sentence in the entrypoint | keep-in-sync section (dispositions, ruling rule, sync table or sync skills) and non-blocking self-check in recipe and CI | medium, plus required CI gate depending on self-check and a dated reclamation routine |

Nothing at all is omitted.

## 3. Too little

A layer does too little when the conditions call for more than exists.
Each gap is a **missing** finding whose evidence is the condition
(where it shows) plus what is absent.

| Condition | Expect at least |
| --- | --- |
| A wrong change loses data, causes an outage, or is a security incident | type check, lint, and tests gating every merge; an isolated environment; guard files agents cannot edit |
| Agents work unattended for hours | irreversible and outward actions authorised in advance, never allowed by a permission entry; a format for queued decisions; a definition of done a machine can check; feedback the agent can run itself |
| Agents are triggered by content anyone can write, and hold private data and a way to send it out | real isolation: a restricted token, a network allow list, a container or VM |
| Many people or outside contributors rely on the conventions | conventions as checks, a protected default branch, required checks |
| Maintained for years | a harness self-check, sync rules in both directions, a periodic clean-up |
| Any project agents commit to | a secret scan on every commit; a fast, scoped test command |

When the condition behind a gap is "not shown", report the gap as depending
on that condition, not as a finding.

## 4. Too much

Excess never fails; it makes agents slower and more cautious
and teaches them to work around gates.
The trigger is "what this constraint catches no longer occurs".

Candidates:

- a lint rule or custom check for a problem fixed long ago;
- a skill written for a migration that has finished;
- a route for a module that was removed;
- the full test suite in a pre-commit hook, where a slow hook gets bypassed;
- entrypoint content loaded on every task that applies to rare tasks
  (move it behind a route instead of deleting it);
- an entrypoint over its budget, or one that restates what the code states;
- "ask" permission entries that fire many times a day;
- a layer doing more than the conditions support:
  a spec framework for a one-person throwaway,
  CI structure checks for a project discarded within a quarter.

Each is an **excessive** finding only with its three pieces of evidence:
the constraint, what it caught, and why that no longer occurs.
Without them, list it under questions for the user.

## 5. Verdict per layer

One line per layer: `fits`, `too little`, or `too much`,
the observed thickness, and the condition or evidence behind the verdict.
A layer can be both in different parts of the repository; say which part.
A verdict proposes nothing by itself:
the thickness a layer should have is settled with the user in the rounds.
