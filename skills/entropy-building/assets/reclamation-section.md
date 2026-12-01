## Harness Reclamation

Run at every monthly release, before tagging. Last run: never. <!-- # CONFIGURE: the agreed anchor event and cadence; the absolute date of the first sweep (YYYY-MM-DD), "never" only while the user defers it. -->

Walk the entrypoint, every knowledge file, every project skill, and the open
`type:harness-drift` issues, and hunt: <!-- # CONFIGURE: the drift label, or `.agents/drift.md` without an issue tracker. -->

1. Stale or dead content: run every documented command, open every path and
   link; do not trust them.
2. Rules the code now contradicts.
3. The same rule stated in two places; keep one owner, point the others.
   The premises the entrypoint states stay where they are repeated.
4. Content no pointer from the entrypoint reaches.
5. Triggers that can no longer fire: a skill or row whose subject moved or
   vanished.
6. Over-thick constraints. The thinning signal is "what this constraint
   blocks no longer occurs": a lint rule for a long-fixed bug that has
   blocked nothing since, a skill for a finished migration, a route to a
   retired module.
7. Design drift: read the design document, `.agents/knowledge/harness-design/SKILL.md` and the files it relies on, section by section against the harness. <!-- # CONFIGURE: the confirmed path of the `SKILL.md` of the project's anchor document; delete the whole of item 7 when the project has no anchor document. -->
   Where a harness file departs from what a section intends, fix the file,
   or change the design document first and then the file. Where the code
   shows a sentence of the design document is no longer true as a fact
   (a command, a path), correct the sentence. Run no file the design
   document carries. Rewrite its Context section when the
   project's situation changed (team size, how unattended agents are, the
   hosting platform), then reconsider every section that leaned on the old
   one.
8. The premises: answer each question below from what the repository and the team show today. <!-- # CONFIGURE: keep item 8 only when the entrypoint records the premises the harness was designed for; one question per recorded premise and per part left out on purpose, in the entrypoint's words; delete the whole item otherwise; renumber the items when one was deleted. -->
   - Does "{{PREMISE}}" still hold? <!-- # CONFIGURE: one line per recorded premise and per left-out part. -->

   One that no longer holds is reported to the user with the proposal to decide
   that part of the harness again; the sweep redesigns nothing itself.
   This item ends in that report and takes none of the dispositions below.

Give every finding one disposition:
update, reconnect, merge, thin, or delete, with its evidence.
Thin only after the user approves the finding and its evidence;
delete only on current, unambiguous evidence (a path that does not exist,
a command that fails) or the user's approval; otherwise report it.
A change to what the design document intends is the user's decision, never the sweep's. <!-- # CONFIGURE: delete this sentence when the project has no anchor document. -->
When repeated agent failures on one instruction prompted the run,
report the pattern and a recommendation and edit nothing on that basis alone.

Close the run by updating `Last run:`
to today's absolute date and closing the drift issues it resolved.
