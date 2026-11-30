# The Anchor Document

Read when the project adopted an anchor document,
and when configuring `DESIGN_DOC` or `DESIGN_VALIDATOR`.

A project has an anchor document
when its entrypoint names a `HARNESS.md`
(a directory whose `SKILL.md` carries the type marker),
or under the handover rule below.
The document is then the long-lived statement
of what the harness is meant to be.
It is not an entrypoint, nothing routes an ordinary task to it,
and its body is opened only to design, check, or change a harness:
the entrypoint names its `SKILL.md` in one line that says so.

Everything below applies only to such a project,
and to one whose handover names a document as the anchor document
the user asked for or confirmed.
That handover decides: the document counts as adopted in every mode,
wherever its directory sits (the repository root included),
also when the entry writes the document
or its entrypoint line only after this layer.
Configure the layer for the path of its directory.
Any other marked document, wherever it sits,
is a reference: nothing is configured, deposited, or audited for it.
Whether a marked document nobody named is the project's design
is asked, or returned as open, by the rule on the anchor document;
it is none of this layer's decisions,
and until it is answered the project has no anchor document.
Never create a `HARNESS.md` or recommend creating one.

## The document is a directory

The unit is the whole directory: its `SKILL.md`,
the files that `SKILL.md` relies on, and any asset it carries.

- **Paths.** The self-check's settings and the required-path list
  take the directory; prose written into the project
  (the sync section, the reclamation routine)
  names the confirmed path of its `SKILL.md`,
  the file an agent opens.
  Take both from the handover or the entrypoint, never from a default:
  the format prescribes no location.
- **One unit in the knowledge folder.**
  Where the directory lies inside a knowledge directory,
  the self-check asks only that the entrypoint names its `SKILL.md`.
  No file inside is a knowledge file:
  none needs a route, and none is checked for links, paths, or recipes.
  What is inside belongs to the format validator.
  A marked directory there that the entrypoint does not name
  comes back as one `knowledge-reachable` finding for the unit:
  hand it back as printed; the line in the entrypoint is not this layer's.
- **Nothing inside is run.**
  A script the document carries is a reference copy,
  in the project's own anchor document as in a reference.
  No recipe, hook, CI job, or setting this layer deposits calls it in place.
  Take such an asset only when the approved plan names it for this layer:
  write an adapted copy among the project's management scripts,
  with the project's settings, and wire the recipe and the CI job to that copy.
  An asset the plan does not name is not used, in whole or in part,
  and not run: build from the agreed decisions and name the asset
  in the hand back as left out.

## Keeping it in step

Two different things can drift, and they are ruled differently:

| Disagreement | Who wins | Fix |
|---|---|---|
| Intent: the document says the harness should do X, a harness file does Y | the anchor document | fix the harness file; or change the document first, with the user's decision, then the file |
| Fact: the document names a command or path, the code has another | the code | correct the sentence in the document |

Three mechanisms keep the pair in step, each only where the agreed
decisions say the document is kept in step:

1. **Required paths.**
   `REQUIRED_PATHS` holds the list the handover carries, as in every project.
   With an anchor document that list covers the paths
   its File Structure section requires, listed by whoever hands over.
   Never derive paths by parsing that section's prose,
   in the script or by hand at check time:
   prose is free-form and a guessed path fails for no reason.
   When the handover carries no list, configure none and report the gap;
   in a run without an entry, list the paths with the user
   before they accept the decisions.
   The required-path row in the sync table covers the full list.
   For a path its File Structure section covers,
   update that section first, then the list.
2. **The document itself.** Set `DESIGN_DOC` to the document's directory,
   never to its `SKILL.md` or another file;
   the check then reports a missing directory,
   or one that holds no `SKILL.md`, as a finding.
   Set `DESIGN_VALIDATOR` only when the project holds its own copy of a format
   validator among its management scripts;
   the check runs it once with the directory's path appended
   and reports a non-zero exit.
   The check refuses (exit 2) a validator that lies inside a skill directory
   or inside the design document's directory:
   a skill directory is installed and replaced from outside the repository,
   and a file a design document carries is a reference copy,
   so a project check may depend on neither.
   With no validator in the project,
   leave it `None` and say in the hand back that the format
   is not checked mechanically.
3. **Reclamation.** The routine re-reads the document section by section
   against the harness (the seventh hunt item of the section and skill shapes)
   and rewrites its Context section when the project's situation changed.

Keep every file of the document out of `EXTRA_DOCS`.
It names paths that are required but may not exist yet and paths it rules out,
so the link and path checks would report design intent as stale references.

## Without an anchor document

Set `DESIGN_DOC = None` and `DESIGN_VALIDATOR = None`;
`REQUIRED_PATHS` still takes the handed-over list.
In the deposited shapes, every mention of the design document
belongs to a paragraph, list item, or sentence
whose `# CONFIGURE:` comment says to delete it without an anchor document:
the intent paragraph of the keep-in-sync shape,
and the seventh hunt item and the sentence on changing intent
in both reclamation shapes. Delete each, whole.
With an anchor document, replace the example path in each
with the confirmed path of the document's `SKILL.md`.
The harness is then kept true to the code only.

## The document is adopted or dropped later

A project that adopts an anchor document later
needs the three mechanisms added;
a project that drops it needs them removed in the same change
that deletes the document or its line in the entrypoint,
or the self-check reports `design-doc` on every run.
Both are decisions for the user before any file changes.
