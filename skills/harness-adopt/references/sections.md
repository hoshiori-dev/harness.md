# Coverage Guide for an Adopted Report

Read when an aspect the user named has to be matched to a layer,
and before writing parts of a Harness Markdown (`HARNESS.md`) report abstracted
from another project.
The format requires no fixed English headings, no H1 title, and no line limit:
use natural headings and concise engineering report prose in the user's language,
leaving out parts not in scope.

The aspects below are views of one harness, not rigid boxes.
A mechanism that touches two views is explained once,
where it reads most naturally, and referred to from the other.

## Introduction and scope

Open in the user's language without a rigid overview heading.
Cover four things:
who the harness serves (which people, which agents);
what it is meant to achieve, as outcomes;
what it visibly leaves unmanaged;
what always stays with a human (who merges, who releases).
State clearly that the document is the design of the named project's harness,
read from outside and separated from its implementation,
and which aspects or single topic it covers (noting for partial/composable
reports that everything else is left out and undecided).

## Premises (project conditions)

The conditions the design was made under:
what a wrong change costs, how long the project is maintained,
who relies on its conventions, how unattended agents are,
the hosting platform, the clients and the weakest model;
then the facts the design must fit, such as the stack and the task runner.
Each condition has its evidence or "not observable".
A reader decides from these premises whether the design fits their project,
so every condition a decision depends on has to be here;
in a composable component, omit conditions that no decision in the file depends on.
Premises hold conditions, not decisions.

## Cross-cutting aspects for whole-harness reports

Omit in a composable topic component unless the chosen topic requires one:

- **Invariants:** rules every task follows whatever it is about, and how each is
  upheld (entrypoint, deterministic check, or permission denial).
- **Code shape (style):** module boundaries, constraints in types/schemas/assertions,
  single entry for commands, test granularity, dependency stance, with tools
  named as examples rather than listing formatting rules.
- **Layout:** paths the design relies on (entrypoint, knowledge directory,
  project skills, hooks/checks, permissions, CI, specs), using the source
  project's paths as examples rather than a full repo listing.

## The seven layers

| Aspect | What it covers |
| --- | --- |
| Environment | Where agents run and what they can reach (sandbox/host, tools, CLIs, scripts, registered servers, reachable systems/credentials, deliberate exclusions). Tool existence/reach belongs here. |
| Knowledge | What an agent reads to work and when (always-loaded entrypoint, routed knowledge, project skills, client/subdir entrypoints, source-of-truth ownership). |
| Feedback | What an agent runs and observes to check its own change (test command, scoping, starting/driving the system, success signals, loop speed). |
| Gates | What blocks defects whether or not the agent looked (commit/merge/release checks, deterministic checks, failure guidance, deliberate non-gates). |
| Authority | What agents may do alone, with go-ahead, or human-only (per-client permissions, pushing/publishing/deleting/remote settings, platform branch/merge/label/release lifecycle). Unmentioned actions are not written as allowed. |
| Completion | How work goals are agreed before starting and what counts as done (spec step, approval, definition of done, review rules). |
| Entropy | How drift between harness, docs, and code is found and repaired (self-checks, bidirectional sync rules, periodic clean-up). |

## Open questions and source attribution

- **Open questions:** what a reader who wants to adopt the design cannot learn
  from the file and would need (unexplained key decisions, unobservable
  conditions that shift choices), stating what depends on each. Leave the
  source project's defects out of the document (list them in closing).
- **Source attribution:** the source project's address and the full commit
  read, plus any outside documents the source project itself cites as its
  practice (marked "cited by the source project, not read" unless read).
  Material agents read while working belongs under Knowledge.
