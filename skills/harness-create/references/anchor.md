# Writing the Anchor Document

Read in step 5 when the user explicitly asked for an anchor document,
or confirmed an existing document the entrypoint does not name,
and again before the skeleton checkpoint
when the plan changes the anchor or its entrypoint line.

A `HARNESS.md` is a directory named after the document's `name`,
with `SKILL.md` as its main file.
It is not an entrypoint, nothing routes an ordinary task to it,
and its body is opened only to design, check, or change a harness.

## In the plan

For a confirmed existing anchor the entrypoint does not name, keep its
location and plan the entrypoint line from item 4. Check the entrypoint's
budget before adding it. If it does not fit, leave the line and its
dependent verification pending.

For a new anchor, settle these in order before the plan is shown:

1. **The name.** Propose one (lowercase letters, digits, single hyphens)
   and ask. The directory takes this name, so it comes first.
2. **The location.** The directory is `<location>/<name>/`.
   Propose the project's knowledge folder, the one that exists
   or the one the Knowledge decisions create.
   With neither, ask the user to name the location.
   Never propose a skills directory.
   When the user names another directory, plan that one.
3. **A skills directory the user names.** Say once what it costs:
   the client lists the document's description in every session,
   and an ordinary skill check reports its findings on the document.
   Then plan the location the user chose and do not raise the cost again.
   For any other location, state no such cost.
4. **The entrypoint line.** One line that gives the path of the document's
   `SKILL.md` and says to open it only when the harness itself
   is designed, checked, or changed. It names nothing of this plugin.

The plan lists `<location>/<name>/SKILL.md`, every other file the document
is to have, and the entrypoint line word for word.
When a marked document already sits at that path,
ask whether to replace it before proposing any write there.
Nothing of the document and no entrypoint line is written
before the user approved the plan.

## After the last layer

Write a new anchor only if its planned line fits the entrypoint's budget.
Otherwise record both as pending.
Use the format skill to write or update and validate the anchor,
recording only realised, authorised decisions.
Write to `<location>/<name>/SKILL.md` as planned,
then add the planned line to the entrypoint yourself;
checkpoint the two together.

## When an existing anchor needs its first entrypoint line

The Knowledge builder adds the planned line when it builds the
entrypoint. If Knowledge will leave the entrypoint alone, add the line
before the skeleton checkpoint and checkpoint it with the skeleton.
If an existing check needs the line before Knowledge runs, add it to
the existing entrypoint at that same checkpoint and tell Knowledge
to keep it.

## When the Entropy self-check requires a new anchor

The self-check would fail on a file that does not exist yet,
and would not be configured for it. So:

1. Build Entropy last.
   Hand its builder the path of the anchor's `SKILL.md`
   as a file that follows the layer,
   so it configures the self-check for that path
   and reports the missing file as expected.
   For a marked document the user confirmed as the anchor,
   say that it exists.
2. Hold the Entropy checkpoint.
3. Write the anchor, then add its entrypoint line.
4. Run the self-check recipe again.
   Check that its settings name the anchor's path.
5. Once it passes, checkpoint Entropy, the anchor, and the line together.

If the anchor cannot be written,
have the Entropy builder rebuild the layer
as for a project without an anchor document,
its self-check settings and every deposited mention,
before the layer is committed.
