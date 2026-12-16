# Audit Findings

Read when classifying an audit finding of the Completion layer
or choosing its disposition.

## What to report

Report a finding when:

- the source of truth names a tool, a spec lifetime, an approval owner,
  or a way of recording approval that is absent: **missing**, **medium**
  (**high** when an approval gate for unattended or costly work is absent);
- the contract, the tool's files, or recent pull or merge requests
  contradict the source of truth, or a marker block disagrees with the contract:
  **contradictory**, **medium** (**high** when an approval gate is bypassed);
- the contract is absent when the recorded premises or conditions-based
  baseline calls for one: **missing**, **medium**;
  an existing contract is unreachable from the entrypoint: **invisible**, **medium**;
  states something the recorded decisions or conditions do not account for:
  **stale**, **low** (propose updating the recorded decisions or removing the clause);
- a check command the source of truth or the contract names does not exist:
  **stale**, **medium** (or fails: **contradictory**, **medium**);
- a document outside the specs restates requirements or acceptance:
  **duplicated**, **medium** (the spec is the source of truth;
  disposition: replace the copy with a pointer to the spec);
- a spec contradicts the code or another spec
  (read [spec-drift.md](spec-drift.md) when reporting one):
  **contradictory**, **medium**;
- the handoff location is not gitignored (**missing**, **medium**),
  or handoff notes are committed (**contradictory**, **medium**);
- the layer is too thick or too thin for the conditions:
  recorded approval for one person who reviews in conversation (**excessive**, **low**),
  or conversational approval where agents work unattended (**missing**, **high**).

Review (read [review.md](review.md) when reporting one of these).
Report none of them when no agent reviews code
and no file tells one to: a missing basis is then no finding.

- agents are told to review changes and no file says
  what a review is judged on: **missing**, **high**
  (cite the line that orders the review; disposition: a review basis).
  A read-only reviewer and its instructions already in the project
  are named in the finding as kept; never propose deleting them;
- a review repeats until the reviewer reports nothing,
  or passes only with no findings: **contradictory**, **medium**
  (a reviewer asked for problems always reports some, so the loop
  has no end; disposition: a rule that ends the review
  by what the last round's fixes changed, and a limit on rounds);
- rounds with no limit, or no rule for when another round is needed:
  **missing**, **medium**;
- a review that may start before its pre-review checks are green:
  **contradictory**, **medium** (cite both steps;
  disposition: the review starts on green checks);
- a reviewer that can change files: **contradictory**, **high**;
- a basis with a row for a component the project lacks,
  or naming a party who cannot supply input here: **stale**, **medium**;
- a reviewer whose standing instructions and per-run brief together
  omit the applicable rows: **invisible**, **medium** (fix the handoff).

## Form and disposition

Each finding takes the form of the finding classes rule above,
with the evidence as `path:line` and one proposed disposition:
fix the artifact, or update the recorded premises or decisions.
Which side of a spec-versus-code contradiction is right is the user's call:
class **contradictory**, both readings stated, no source of truth named,
and the ruling left to the user as the disposition.
