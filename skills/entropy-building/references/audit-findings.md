# Audit Findings

Read in audit mode, before judging the project against its baseline.

Report a finding when:

- a mechanism the baseline calls for is absent,
  is not wired where it should be (recipe, aggregate check, CI, gate),
  or no longer runs (missing);
- a self-check the baseline keeps advisory fails the gate,
  a required job, or a hook (contradictory);
- the layer is too thin for the conditions: no self-check on a harness
  several people and unattended agents depend on (missing);
- the layer is too thick for them: a monthly sweep and a gated self-check
  on a project nobody else relies on (excessive);
- a mechanism exists that the recorded premises or sync decisions
  do not account for
  (**stale**, **low**; disposition: update the recorded decisions
  to record it or remove the mechanism);
- a table row or sync skill names a document, recipe,
  or path that no longer exists (stale);
- two mechanisms own one concern, or a fact is stated in two places
  and nothing keeps the copies in step (duplicated);
- the reclamation's `Last run:` is older than its cadence, or "never"
  (stale; the disposition is to run the sweep);
- a CI step, recipe, hook, or script calls a file inside a skill directory
  or inside a `HARNESS.md` directory, the project's own document included
  (missing: the project's own copy; that copy is the disposition);
- a deposited mechanism is reachable from no entrypoint route (invisible).

Where the agreed thickness or the recorded premises omit the layer
(left out on purpose)
and the observation shows the project nevertheless runs a harness check
or a sync rule, report that one finding: class contradictory,
the mechanism as evidence,
the agreement or the recorded premises as the source of truth.

The source of truth is the code or the task runner for a fact,
and the recorded premises and sync decisions, or failing them the conditions,
for intent.
Where a mechanism and the recorded decisions disagree on intent,
propose fixing the mechanism, or updating the recorded decisions
by the user's explicit decision;
put updating the record first only when the code shows
its recorded intent can no longer be built.
