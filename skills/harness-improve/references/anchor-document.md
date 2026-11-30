# When the Project Has an Anchor Document

Read when the project's entrypoint names a marked `HARNESS.md`,
or the user confirmed a marked document as the anchor document,
before the analysis and again before writing to it;
and when the user asks for one during the work (section 6).
Then, and only then, the document holds the project's design intent.
Without one, analyse the harness against its own consistency, the code,
and the project's conditions; skip this file,
and never propose creating a `HARNESS.md`.

The document is a directory: its `SKILL.md` and the files its links reach
below that directory. "The document" below means all of them.
Run nothing the directory carries; a script in it is a reference copy.

A marked document the user confirmed that no entrypoint names is one finding
in the group "anchor document": invisible, medium,
disposed by the Knowledge builder adding the entrypoint's line for it.
That makes Knowledge a touched layer.

## 1. Validate

With the skill that reads, writes, and validates `HARNESS.md` installed,
load it, run the validator it ships on the directory, and quote the output.
Otherwise check the directory by reading and record the check as manual.

Errors, each a finding in the group "anchor document":

- the directory has no `SKILL.md`, or the file is not UTF-8;
- `SKILL.md` does not start with YAML frontmatter that parses
  (a `description` written `[HARNESS.md] …` without quotes does not parse:
  it is written as a block scalar, `description: >-`);
- `name` or `description` is missing, a key is repeated,
  or a key has the wrong type;
- `name` is not lowercase letters, digits, and single hyphens,
  is longer than 64 characters, or differs from the directory's name;
- `description` is longer than 1024 characters,
  or `compatibility` is empty or longer than 500;
- a marker half is missing: `description` does not start with
  `[HARNESS.md]`, or `metadata.type` is not `harness-design`;
- `metadata` is not a mapping, or a value in it is not a string
  (`version: 1.0` under `metadata` is a number: quote it).

Warnings, listed as warnings below the group's findings:

- a top-level key other than `name`, `description`, `license`,
  `compatibility`, `metadata`, `allowed-tools`;
  for a top-level `version`, say that it belongs at `metadata.version`;
- `allowed-tools` is present;
- a relative link to a file inside the directory that does not exist,
  or a file in the directory that no link reaches
  (names starting with a dot are not checked);
- no first-level heading in `SKILL.md`, or more than one;
  a recommended section repeated or out of order.

## 2. Does its context describe this project?

Compare what the document says about the project (platform, stack, people,
how agents run) with the remote, the manifests, and the history.
A context that names a platform or a team the repository does not show
is a finding of severity high, because every decision in the document
rests on it. Report that finding in the report whatever the answer turns
out to be; the question does not hold it back.
Ask whether the document is the project's anchor document
or a reference someone placed there, and treat it as a reference
until answered.

## 3. What each builder receives

For each layer, the document's text about that layer: its section,
in whichever file of the directory holds it,
or, when it has none, the sentences about the layer's subject
in the introduction or under another heading.
The format requires no section, so a layer without one is not undecided.
A layer the document says nothing about is analysed
against the project's conditions like a project without the document.

Three sections belong to no single layer. Check them yourself:

| Section | Check |
| --- | --- |
| Invariants | each one is stated in the entrypoint, enforced by a check, or denied in the permission files |
| Style | each enforceable part is in a tool's configuration; the rest is where an agent reads it |
| File Structure | each path it requires exists |

## 4. Drift in both directions

Every disagreement between the document and an artifact is one finding
that names both locations and says which side to change.

| Disagreement | Class | Proposed side |
| --- | --- | --- |
| The document names a fact the code states differently (a command, a path) | stale | amend the document to the code |
| The document states an intent and an artifact does something else | contradictory | fix the artifact, or amend the document; recommend one, the user chooses |
| The document calls for something and nothing exists | missing | build it, or amend the document |
| A working artifact is not named in the anchor document | stale | amend the anchor document to record it, or remove the artifact |
| A context sentence is no longer true | stale | amend the document; every decision resting on the sentence is in question |

Never decide by which side looks newer.
The document is not an entrypoint, nothing routes an ordinary task to it,
and its body is opened only to design, check, or change a harness.
A built file that sends agents to it on ordinary tasks
is a finding; one line that names it for checking or changing the harness
is not.

## 5. Writing intent back

Write each realised change of intent to the document
in the same checkpoint commit as the layer it concerns.
Keep deferred changes of intent in the pending decisions list.

- Change the sentence in the file of the directory that holds it,
  `SKILL.md` or a file it links to, and name that file in the plan.
- Change only the sentences the agreed decision touches;
  leave the rest exactly as written.
- Read every section that names what changed:
  a tool removed from Environment that Authority still mentions
  is a new stale sentence.
- A corrected fact is listed in the plan as "corrected to the code".
  A changed intent is listed with the old text, the new text,
  and the finding behind it.
- The four thickness words go into the document only with their definition
  beside them.
- Validate the whole directory again after the last write.

Each file of the document is in the plan like any other file:
nothing in it changes before the plan is approved.

## 6. When the user asks for one

Only on the user's explicit request, made while the work is settled.
Settle these in order, before the plan is shown:

1. **The name.** Propose one (lowercase letters, digits, single hyphens)
   and ask. The directory takes this name, so it comes first.
2. **The location.** The directory is `<location>/<name>/`.
   Propose the project's knowledge folder where one exists;
   otherwise ask the user to name the location.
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
Nothing of the document and no entrypoint line is written
before the user approved the plan.
After the last layer, write the document with the format skill,
recording only decisions that are realised and agreed, validate it,
add the planned line to the entrypoint yourself,
and commit the two as one checkpoint.
Hand the path of its `SKILL.md` to the Entropy builder
with the required paths when that layer is touched.
