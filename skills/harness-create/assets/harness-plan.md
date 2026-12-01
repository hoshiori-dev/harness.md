# Harness decision tables: {{PROJECT}} <!-- # CONFIGURE: {{PROJECT}}: the repository name. -->

These tables hold every decision behind the overview shown for approval.
Approving the overview authorises the files it names
and the files its placeholders describe.
Publishing, changing a remote setting, deleting work,
and widening what agents may do on their own
are each asked separately when the build reaches them.

"Decided by" is one of: **user** (asked for, answered, or changed in a round),
**evidence** (a fact in the repository, the user's words,
or established practice settles it; the evidence is given),
**agent** (decided on its own judgement after the user left the rest,
or proposed by it and confirmed by the user; the reason is given).
A decision that leaves a layer out or brings a workflow or a tool
the project does not have is the user's or the agent's, never "evidence",
and is also shown on its own in the overview.

## Goal and non-goals

- Goal: {{GOAL}} <!-- # CONFIGURE: {{GOAL}}: the goal as the user gave or confirmed it, in their words. -->
- Not policed: {{NOT_POLICED}} <!-- # CONFIGURE: {{NOT_POLICED}}: what the harness will not enforce. -->
- Stays with a human: {{HUMAN_ONLY}} <!-- # CONFIGURE: {{HUMAN_ONLY}}: for example merging, releases, remote settings. -->
- Not changed in the project: {{NOT_CHANGED}} <!-- # CONFIGURE: {{NOT_CHANGED}}: parts of the goal that reach beyond the harness, with the user's answer. -->

## Conditions

| Condition | Value | Settled by |
| --- | --- | --- |
| What a wrong change costs | {{COST}} | {{COST_SOURCE}} | <!-- # CONFIGURE: the value, then "observed" with the evidence, "inferred, not corrected" with the evidence, or "answered"; the same for every row. -->
| How long the project is maintained | {{HORIZON}} | {{HORIZON_SOURCE}} | <!-- # CONFIGURE: as above. -->
| Who relies on its conventions | {{PEOPLE}} | {{PEOPLE_SOURCE}} | <!-- # CONFIGURE: as above. -->
| How unattended agents are | {{UNATTENDED}} | {{UNATTENDED_SOURCE}} | <!-- # CONFIGURE: as above. -->
| Whether the goal of a change can be stated first | {{GOAL_STATABLE}} | answered | <!-- # CONFIGURE: {{GOAL_STATABLE}}: "yes", "roughly", or "no, feasibility is being explored"; always "answered", or "decided by the agent" with its reason after the user left the rest. -->
| Hosting platform | {{PLATFORM}} | {{PLATFORM_SOURCE}} | <!-- # CONFIGURE: as above; "no remote" is a value. -->
| Clients and weakest model | {{CLIENTS}} | {{CLIENTS_SOURCE}} | <!-- # CONFIGURE: as above. -->

Assumed: one agent writes to the repository at a time. <!-- # CONFIGURE: replace when the user said several agents write at once. -->

## Premises record

Written into the entrypoint by the Knowledge layer; delete the section when no entrypoint is built. <!-- # CONFIGURE: delete this line together with the section in that case, and say in the closing report that nothing was recorded. -->

- Premises likely to change: {{PREMISES}} <!-- # CONFIGURE: {{PREMISES}}: each such condition as the entrypoint will word it, in plain words. -->
- Left out on purpose: {{LEFT_OUT}} <!-- # CONFIGURE: {{LEFT_OUT}}: per layer left out, what is absent, the reason, and the event that reopens the decision; "nothing" when every layer is built. -->
- Remaining conditions: {{CONDITIONS_FILE}} <!-- # CONFIGURE: {{CONDITIONS_FILE}}: the path of the knowledge file that holds them, or "not recorded: single-file harness". -->

## What exists

- Classification: {{CLASSIFICATION}} <!-- # CONFIGURE: {{CLASSIFICATION}}: "new, nothing to preserve" or "existing", with the evidence. -->
- Kept as it is: {{KEPT}} <!-- # CONFIGURE: {{KEPT}}: task runner, checks, CI, hooks, conventions, each with where it was seen; "nothing" for a new project. -->
- Outside the plan, left as it is: {{OUTSIDE}} <!-- # CONFIGURE: {{OUTSIDE}}: existing artifacts no decision mentions, one line each; delete the line when there are none. -->

## References

| Reference | Inherited | Not inherited, and why |
| --- | --- | --- |
| {{REFERENCE}} | {{INHERITED}} | {{NOT_INHERITED}} | <!-- # CONFIGURE: one row per reference; premises that differ go in the last column; delete the section when no reference was given. -->

Assets of a reference the project will use. Each is rewritten as the project's own code by the builder of its layer; the reference's copy is never run, called, or pointed to.

| Asset | Layer | Becomes |
| --- | --- | --- |
| {{ASSET}} | {{ASSET_LAYER}} | {{ASSET_TARGET}} | <!-- # CONFIGURE: one row per asset the user chose; {{ASSET}}: the reference and the asset's path inside it; {{ASSET_LAYER}}: one layer name; {{ASSET_TARGET}}: the project-relative path of the file it becomes, also listed under that layer's files; delete the table and the sentence above it when the user chose none. -->

## Thickness

omitted: nothing is built. light: one sentence or one entry.
medium: a dedicated file or configuration kept by convention.
thick: enforced by a machine.

| Layer | Exists now | Thickness | What it is here | Conditions behind it | Mark | Decided by |
| --- | --- | --- | --- | --- | --- | --- |
| Environment | {{ENV_NOW}} | {{ENV_THICKNESS}} | {{ENV_HERE}} | {{ENV_REASON}} | {{ENV_MARK}} | {{ENV_BY}} | <!-- # CONFIGURE: "Exists now" is "nothing" for a new project; {{ENV_HERE}}: the files and tools by name; name a non-goal that constrains the row; {{ENV_MARK}}: "left out", "new workflow", "new tool", or "-"; the same for every row. -->
| Knowledge | {{KN_NOW}} | {{KN_THICKNESS}} | {{KN_HERE}} | {{KN_REASON}} | {{KN_MARK}} | {{KN_BY}} | <!-- # CONFIGURE: as above. -->
| Feedback | {{FB_NOW}} | {{FB_THICKNESS}} | {{FB_HERE}} | {{FB_REASON}} | {{FB_MARK}} | {{FB_BY}} | <!-- # CONFIGURE: as above. -->
| Gates | {{GA_NOW}} | {{GA_THICKNESS}} | {{GA_HERE}} | {{GA_REASON}} | {{GA_MARK}} | {{GA_BY}} | <!-- # CONFIGURE: as above. -->
| Authority | {{AU_NOW}} | {{AU_THICKNESS}} | {{AU_HERE}} | {{AU_REASON}} | {{AU_MARK}} | {{AU_BY}} | <!-- # CONFIGURE: as above. -->
| Completion | {{CO_NOW}} | {{CO_THICKNESS}} | {{CO_HERE}} | {{CO_REASON}} | {{CO_MARK}} | {{CO_BY}} | <!-- # CONFIGURE: as above. -->
| Entropy | {{EN_NOW}} | {{EN_THICKNESS}} | {{EN_HERE}} | {{EN_REASON}} | {{EN_MARK}} | {{EN_BY}} | <!-- # CONFIGURE: as above. -->

## Layers

### {{LAYER}} <!-- # CONFIGURE: one block per layer that is not omitted, in build order: Environment, Knowledge, Feedback, Gates, Authority, Completion, Entropy. -->

| Decision | Choice | Mark | Decided by | Evidence or reason |
| --- | --- | --- | --- | --- |
| {{DECISION}} | {{CHOICE}} | {{MARK}} | {{BY}} | {{EVIDENCE}} | <!-- # CONFIGURE: one row per decision of the layer; {{MARK}}: "new workflow", "new tool", or "-", as the builder returned it or as the test in the overview reference gives it; {{BY}}: user, evidence, or agent; an inherited decision names its reference. -->

| File or placeholder | Action | Realises | Verified by |
| --- | --- | --- | --- |
| {{PATH}} | {{ACTION}} | {{REALISES}} | {{VERIFICATION}} | <!-- # CONFIGURE: one row per file, or per placeholder where names are known only during the build; {{PATH}}: project-relative and exact for a file that executes, grants permission, exists already, or belongs to a marked decision; a placeholder gives the directory, the kind of file, and the decision served; {{ACTION}}: create, change, or delete; {{REALISES}}: the decision above, quoted; {{VERIFICATION}}: the command, or the read-back. -->

## Anchor document

| Name | Directory | Written | Line added to the entrypoint |
| --- | --- | --- | --- |
| {{ANCHOR_NAME}} | {{ANCHOR_DIR}} | {{ANCHOR_FILES}} | {{ANCHOR_LINE}} | <!-- # CONFIGURE: only when the user asked for an anchor document, else delete the section; {{ANCHOR_NAME}}: the name the user settled; {{ANCHOR_DIR}}: the confirmed location followed by the name; {{ANCHOR_FILES}}: `SKILL.md` and any other file of the directory; {{ANCHOR_LINE}}: the entrypoint file and the one line, word for word; for an existing anchor, list instead each agreed change of intent with the file that holds the sentence. -->

## Skeleton

| Path | Needed by |
| --- | --- |
| {{SKELETON_PATH}} | {{SKELETON_COMMAND}} | <!-- # CONFIGURE: one row per file an empty project needs for a planned command to run; no product feature; delete the section when the project has code. -->

## Commands that install or download

- {{COMMAND}} <!-- # CONFIGURE: one line per command, exact, with where its package comes from; "none" when there are none. -->

## Steps that need their own decision

| Step | Kind | Asked when |
| --- | --- | --- |
| {{STEP}} | {{KIND}} | the build reaches it | <!-- # CONFIGURE: one row per step; {{KIND}}: publication, remote setting, deletion, or wider permission; remote writes are shown as a dry run first; "none" under the table when empty. -->

## Left to a person

- {{HUMAN_ACTION}} <!-- # CONFIGURE: one line per repository setting only a person applies, with the exact setting; delete the section when there are none. -->

## Gaps and assumptions

- {{GAP}} <!-- # CONFIGURE: one line per layer with no installed builder, per assumption with what it would change, and per pending decision; delete the section when there are none. -->

## Suggestions for separate changes

- {{SUGGESTION}} <!-- # CONFIGURE: replacements of working habits and edits to public files, for the user to decide outside this build; delete the section when there are none. -->

## Checkpoints

One commit per verified layer, in this convention: {{CONVENTION}}; no AI or tool attribution; nothing pushed. With each commit, what the layer's placeholders became is listed in the conversation. <!-- # CONFIGURE: {{CONVENTION}}: the agreed convention, else the one the history shows. -->
