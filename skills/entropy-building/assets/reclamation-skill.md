---
name: harness-reclamation  # CONFIGURE: the skill name the user confirms.
description: >-  # CONFIGURE: the confirmed anchor event, cadence, and neighbouring tasks to exclude.
  Sweeps the agent harness for entropy: stale paths, dead commands,
  contradicted or duplicated rules, unreachable content, triggers that
  cannot fire, and constraints thicker than the project still needs. Use when
  running the monthly release before tagging, or when asked to audit, reclaim, or
  clean up the harness. Not for single-concern document sync, authoring
  project skills, or editing application code.
---

# Harness Reclamation

Runs at every monthly release, before tagging. Last run: never. <!-- # CONFIGURE: the agreed anchor event and cadence; the absolute date of the first sweep (YYYY-MM-DD), "never" only while the user defers it. -->

## Sweep

Walk the entrypoint, every knowledge file, every project skill, and the open
`type:harness-drift` issues: <!-- # CONFIGURE: the confirmed drift label, or `.agents/drift.md` without an issue tracker; while the label is pending write "the open drift issues". -->

1. Run every documented command and open every path and link; fix or
   report what fails.
2. Find rules the code now contradicts.
3. Find the same rule stated in two places; keep one owner.
   The premises the entrypoint states stay where they are repeated.
4. Find content no pointer from the entrypoint reaches.
5. Find triggers whose subject moved or vanished.
6. Find over-thick constraints: what the constraint blocks no longer occurs.
7. Read the design document, `.agents/knowledge/harness-design/SKILL.md` and the files it relies on, section by section against the harness, and run no file it carries: <!-- # CONFIGURE: the confirmed path of the `SKILL.md` of the project's anchor document; delete the whole of item 7 when the project has no anchor document. -->
   a harness file that departs from a section's intent is fixed, or the
   design document is changed first; a sentence of the design document the
   code shows to be false as a fact is corrected; its Context section is
   rewritten when the project's situation changed.
8. The premises: answer each question below from what the repository and the team show today. <!-- # CONFIGURE: keep item 8 only when the entrypoint records the premises the harness was designed for; one question per recorded premise and per part left out on purpose, in the entrypoint's words; delete the whole item otherwise; renumber the items when one was deleted. -->
   - Does "{{PREMISE}}" still hold? <!-- # CONFIGURE: one line per recorded premise and per left-out part. -->

   One that no longer holds is reported to the user with the proposal to decide
   that part of the harness again; the sweep redesigns nothing itself.
   This item ends in that report and takes none of the dispositions below.

## Dispositions

Every finding gets one: update, reconnect, merge, thin, or delete,
with its evidence. Thin only after the user approves the finding
and its evidence; delete only on current,
unambiguous evidence (a path that does not exist,
a command that fails) or the user's approval; otherwise report.
A change to what the design document intends is the user's decision. <!-- # CONFIGURE: delete this sentence when the project has no anchor document. -->
A run prompted by repeated agent failures reports the pattern
and a recommendation and edits nothing on that basis alone.

## Close

Set `Last run:` above to today's absolute date
and close the drift issues the run resolved.

Done when: every finding has an applied or reported disposition
with its evidence and `Last run:` holds today's date.
