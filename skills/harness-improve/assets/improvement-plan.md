# Harness improvement decision tables: {{PROJECT}} <!-- # CONFIGURE: {{PROJECT}}: the repository name. -->

These tables hold every change and decision behind the overview shown for approval.
Approving the overview authorises the files it names
and the files its placeholders describe.

Goal: {{GOAL}} <!-- # CONFIGURE: {{GOAL}}: the goal as the user confirmed it, in their words. -->
Non-goals: {{NON_GOALS}} <!-- # CONFIGURE: {{NON_GOALS}}: what this work leaves alone. -->
Repair or rebuild: {{MODE}} <!-- # CONFIGURE: {{MODE}}: "repair" or "rebuild", and who decided. -->

## Kinds of work

| Kind | Changes | Preserves |
| --- | --- | --- |
| {{KIND}} | {{CHANGES}} | {{PRESERVES}} | <!-- # CONFIGURE: one row per agreed kind: repair, hardening, thinning, carrier migration, platform migration, re-layering. -->

## Decisions

| # | Decision | Mark | Settled by |
| --- | --- | --- | --- |
| D{{N}} | {{DECISION}} | {{MARK}} | {{BY}} | <!-- # CONFIGURE: one row per decision behind the work; {{MARK}}: "left out", "new workflow", "new tool", or "-"; a marked decision is also shown on its own in the overview; {{BY}}: "the user", "evidence: <the fact, the user's words, or the practice>", or "the agent: <reason>"; a marked decision is the user's or the agent's. -->

## Thickness

Omitted (nothing is built), light (one sentence or one entry),
medium (a dedicated file or configuration kept by convention),
thick (enforced by a machine).

| Layer | Before (observed) | After | What it is here | Because | Confirmed |
| --- | --- | --- | --- | --- | --- |
| Environment | {{BEFORE}} | {{AFTER}} | {{HERE}} | {{CONDITION}} | {{CONFIRMED}} | <!-- # CONFIGURE: {{AFTER}}: a thickness, or "unchanged"; {{HERE}}: the files and tools by name after the work, or "-" when unchanged; {{CONDITION}}: the condition that justifies a move, or "-"; {{CONFIRMED}}: "yes" for a changed or touched layer, "-" for an untouched one. -->
| Knowledge | {{BEFORE}} | {{AFTER}} | {{HERE}} | {{CONDITION}} | {{CONFIRMED}} | <!-- # CONFIGURE: as above. -->
| Feedback | {{BEFORE}} | {{AFTER}} | {{HERE}} | {{CONDITION}} | {{CONFIRMED}} | <!-- # CONFIGURE: as above. -->
| Gates | {{BEFORE}} | {{AFTER}} | {{HERE}} | {{CONDITION}} | {{CONFIRMED}} | <!-- # CONFIGURE: as above. -->
| Authority | {{BEFORE}} | {{AFTER}} | {{HERE}} | {{CONDITION}} | {{CONFIRMED}} | <!-- # CONFIGURE: as above. -->
| Completion | {{BEFORE}} | {{AFTER}} | {{HERE}} | {{CONDITION}} | {{CONFIRMED}} | <!-- # CONFIGURE: as above. -->
| Entropy | {{BEFORE}} | {{AFTER}} | {{HERE}} | {{CONDITION}} | {{CONFIRMED}} | <!-- # CONFIGURE: as above. -->

## Items

Drift items come first; every later item that touches the same files
lists them under Depends on.

| # | Layer | File | Action | Finding | Disposition | Verification | Depends on |
| --- | --- | --- | --- | --- | --- | --- | --- |
| {{N}} | {{LAYER}} | {{PATH}} | {{ACTION}} | {{FINDING}} | {{DISPOSITION}} | {{VERIFICATION}} | {{DEPENDS}} | <!-- # CONFIGURE: one row per file; {{PATH}}: exact for every file changed or deleted and for every added file of a kind the overview reference lists under "What is always named exactly"; other added files may be one placeholder row giving the directory, the kind of file, and the decision served; {{ACTION}}: add, change, or delete; {{FINDING}}: the finding's number and class; {{VERIFICATION}}: the command, or "read-back"; {{DEPENDS}}: item numbers, or "-". -->

## Reference assets

Each is rewritten as the project's own code by the builder of its layer; the reference's copy is never run, called, or pointed to.

| Asset | Layer | Becomes | Item |
| --- | --- | --- | --- |
| {{ASSET}} | {{ASSET_LAYER}} | {{ASSET_TARGET}} | {{ASSET_ITEM}} | <!-- # CONFIGURE: one row per asset the user chose; {{ASSET}}: the reference and the asset's path inside it; {{ASSET_LAYER}}: one layer name; {{ASSET_TARGET}}: the project-relative path of the file it becomes; {{ASSET_ITEM}}: the number of that file's row under Items; delete this section when the user chose none. -->

## Anchor document

| File and sentence | Old text | New text | Finding or decision |
| --- | --- | --- | --- |
| {{SECTION}} | {{OLD}} | {{NEW}} | {{CAUSE}} | <!-- # CONFIGURE: one row per changed sentence; {{SECTION}}: the file of the document's directory that holds the sentence, and its section; mark a fact corrected to the code as "corrected to the code"; delete this section when the project has no anchor document. -->

New anchor document, only when the user asked for one:

| Name | Directory | Written | Line added to the entrypoint |
| --- | --- | --- | --- |
| {{ANCHOR_NAME}} | {{ANCHOR_DIR}} | {{ANCHOR_FILES}} | {{ANCHOR_LINE}} | <!-- # CONFIGURE: {{ANCHOR_NAME}}: the name the user settled; {{ANCHOR_DIR}}: the confirmed location followed by the name; {{ANCHOR_FILES}}: `SKILL.md` and any other file of the directory; {{ANCHOR_LINE}}: the entrypoint file and the one line, word for word; delete this table and the sentence above it when the user asked for none. -->

## Premises record

| Line in the entrypoint | Old text | New text | Cause |
| --- | --- | --- | --- |
| {{RECORD_LINE}} | {{OLD}} | {{NEW}} | {{CAUSE}} | <!-- # CONFIGURE: one row per premise or left-out part the work changes, and one row that adds the record when the entrypoint has none ("-" as old text); {{CAUSE}}: the finding or the decision; write "unchanged" in one row when the record stays as it is; delete the section when the project has no entrypoint. -->

## Kept by the user

| Finding | Kept | Reason given |
| --- | --- | --- |
| {{FINDING}} | {{KEPT}} | {{REASON}} | <!-- # CONFIGURE: one row per finding whose proposed change the user declined; write "none" in one row when there is none. -->

## Steps that need their own decision

Approving the overview does not authorise them; each is asked when reached.

| Item | Action | Dry run |
| --- | --- | --- |
| {{ITEM}} | {{OUTWARD_ACTION}} | {{DRY_RUN}} | <!-- # CONFIGURE: {{OUTWARD_ACTION}}: a deletion, a push, a remote setting, or a wider agent permission; {{DRY_RUN}}: the command that shows it without doing it, or "none"; write "none" in one row when there is no such step. -->

## Checkpoints

One commit per verified layer, in the project's convention
({{CONVENTION}}), with no attribution to an AI or a tool; nothing pushed. <!-- # CONFIGURE: {{CONVENTION}}: the convention the history shows, with one example title. -->
Checks run before each commit: {{CHECKS}} <!-- # CONFIGURE: {{CHECKS}}: the project's check commands. -->

## Commands that install or download

- {{COMMAND}} <!-- # CONFIGURE: one line per command, exact, with where its package comes from; "none" when there are none. -->

## Left to a person

- {{HUMAN_ACTION}} <!-- # CONFIGURE: one line per setting only a person applies, with the exact value; "none" when there are none. -->

## Not part of this work

- {{LEFT_OUT}} <!-- # CONFIGURE: a contradiction the user declined to settle, with every file it touches, all left out of this work; a tool replacement recommended separately; or "nothing". -->
