# Agent Review

Read when the question is about agents reviewing changes:
why a reviewer keeps reporting problems, how much review a project needs,
which findings to fix, or when a review is over.

## Why a reviewer always finds something

An agent asked to review is under pressure to produce a result,
and the result of a review is a list.
It therefore reports problems whether or not there are any,
in a two-line fix as readily as in a large change,
and it includes problems nobody can reach through any real use of the project.
It is the same model as the author on the same task:
a second look, not a smarter one.

Fixing every finding does not end this.
Each fix adds code or text, the next reviewer reads the larger change,
and returns as many findings again.

## What a review is judged on

A review needs a stated basis: for each component of the project,
its typical use and who can supply it input.
From those two follow the question a security review asks
and the question an implementation review asks.
A finding then has to state who, through which channel, causes which harm,
or which ordinary input or reader is mishandled into which behaviour.
One that cannot is outside the model, and is listed and not fixed.
The basis is what tells a reachable problem from an unreachable one;
a reviewer briefed without it invents a wider model than the project has.

The basis comes from the project.
A private repository without outside contributors has no outside input
through its contribution channels. Its deployed services may have outside
callers. Judge templates handed to unknown projects for the least protected
project that could receive them.

## When a review is over

A review can pass after a complete round with no findings.
When there are findings, confirm them and fix the ones worth fixing.
A fix to logic calls for another round on the whole change.
When the round is complete and no finding worth fixing is left open,
it passes if nothing was fixed or the fixes were limited to wording and layout.
A limit on rounds ends the rest without a pass,
and a person decides what happens to that change.

## Which findings to fix

A fix is made only when it costs less than the harm.
Two things make a small fix cost more than it looks:

- every fix to logic costs another round,
  and can itself add a defect that the next round has to find;
- low findings are the cheapest to produce and the most numerous.

So six low findings are not six fixes: each is weighed,
and most are recorded with the reason they stay.
The opposite signal also counts: a finding that different reviewers
keep raising, round after round, deserves a second look,
because the reason for leaving it was probably weak.
Both are judgement. Neither works as a rule
("fix nothing low", "fix anything raised twice").

## How much review

It follows how unattended agents are, and whether any agent reviews code:

| The project | Review it needs |
|---|---|
| A person reads every change and no agent is asked to review | None of this. A basis guides an agent reviewer; with none, nothing is built. It changes the day an agent is asked to review, or agents start finishing work alone. |
| A person is in every session and sometimes asks an agent to review | A review basis, so that the review asked for is judged on the project's real use |
| An agent works a task through alone and a person looks at the result | The basis, and one read-only reviewer in a clean context for one round before the result goes to the person |
| Agents open and finish changes with no person watching each one | The basis and a full procedure: review after green checks, separate implementation and security reviewers, rounds with the end rule above, a limit on rounds, a record kept with the change |

After a person has reviewed a change, a further agent review runs
when that person asks: from then on they control when a review runs.

Review is part of deciding that a change is done,
so the Completion layer owns it;
the commands an agent runs on its own work stay with Feedback.
