# Evidence and Self-Check Steps

Read when the agreed decisions include a self-check step,
when a rule is handed over that no tool can decide (business-logic consistency,
a privacy review, a design rule with no linter),
or when deciding what evidence a finished task carries.

Everything here is advisory: it gives a check a fixed place and a fixed form,
but compliance is not total. Keep every check a tool can decide in a tool.

## Evidence

"All tests pass" on its own says very little.
A finished task reports the command that was run and the tail of its output,
or the path of the screenshot, so a reader can judge without rerunning.
For a session nobody watched it is the only record.
The agreed decisions say where the evidence goes:
the final message by default,
the pull or merge request text when agents run unattended or a wrong change
is costly.

## A self-check step

A rule no tool can decide becomes a named step with a fixed position,
usually "before opening a pull request" in the knowledge file,
routed from the agent entrypoint.
Write it as a short numbered list of concrete questions about the change,
never as advice:

```markdown
### Self-check: personal data (before every pull request)

1. List every new field, log line, and API response that carries personal
   data (name, email, address, identifier, location).
2. For each, name where it is stored and who can read it.
3. Confirm none is written to logs, analytics, or error reports.
4. Put the list and the answers in the pull request description.
```

When a project skill drives the pull-request procedure,
the step also belongs in its finishing step;
describe that change in the hand back for whoever maintains project skills.

## Not a review

A self-check is the working agent answering questions about its own change.
A reader that did not write the change (a reviewer in a clean context,
review rounds, what a review is judged on) is not built here:
return it in the hand back for the layer that owns Completion,
in the words it was handed over in.
When a self-check step and a review were agreed together,
build the step and return the review.

## Placement

The knowledge file says when each self-check step runs
(before a pull or merge request, by default)
and that its answers are part of the evidence.
It does not block a commit or a merge.
