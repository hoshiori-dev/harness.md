---
name: harness-distill
description: >-
  Harness distill: writes all or part of the current project's agent harness
  as one or several HARNESS.md documents,
  either a description of the harness as it is
  or a portable design with the project's specifics removed.
  Use when invoked by name. Changes and judges nothing:
  harness-improve repairs a harness, harness-create builds one,
  harness-adopt reads another project.
license: Apache-2.0
disable-model-invocation: true
---

# Harness Distill

Write the agent harness the current project has today
as `HARNESS.md` documents, one or several:
a description of the harness as it is (the default),
or a portable design with the project's specifics removed.
Each document is a directory named after its `name`;
its text is the directory's `SKILL.md`.
The harness is everything in the project that makes it workable for agents:
entrypoints, knowledge files, project skills, the environment, checks,
hooks, CI, permission files, and the rules on finishing and upkeep.
Each layer's text comes from the installed skill that claims the layer.

## Rules on every step

<!-- shared:decision-rounds -->
Decide in rounds over an open decision tree,
each taking the frontier (decisions with settled parents):
find facts by reading or a read-only command, never ask;
decide with evidence where repository facts, the user's words,
or established practice point clearly one way;
ask the rest together (recommended first, with its reason)
through the client's question tool, else in one message;
no default replaces a question.
After answers, show your decisions with evidence, the user's answers,
and what opened or closed, then offer: change a decision, go on,
or leave the rest to you (ask no more; judge it yourself).
A user change binds; challenge it once if evidence contradicts it.
<!-- /shared:decision-rounds -->

Read [references/question-tools.md](references/question-tools.md) before asking the first round's questions.

<!-- shared:format-in-brief -->
**The format in brief.** A `HARNESS.md` is a directory named after its `name`
whose main file is `SKILL.md`: YAML frontmatter followed by a Markdown body.
Frontmatter: `name` (equal to the directory name) and `description` are required;
`license`, `compatibility`, `metadata`, and `allowed-tools` are optional;
any other top-level key draws a warning, as does `allowed-tools`.
The type marker has two halves, both required:
`description` starts with `[HARNESS.md]` (written as a block scalar or quoted),
and `metadata.type` is `harness-design`.
Every `metadata` value is a string; the version is `metadata.version`.
Body: free-form. It opens with one first-level heading, the title,
and an introduction with no heading of its own:
who the harness serves, what it is meant to achieve,
what it leaves unmanaged, and what always stays with a human.
The format requires no section. It recommends these second-level headings,
with exactly these English names and in this order: Context, Invariants,
Style, File Structure, Environment, Knowledge, Feedback, Gates, Authority,
Completion, Entropy, Open Questions, References.
A design of a complete harness usually covers Context and the five core
layers (Environment, Knowledge, Feedback, Gates, Authority);
a document that describes only part of a harness may leave out any of them.
The prose may
be in any language; the headings are never translated; other sections may
appear anywhere. Other files in the directory are reached
by relative links from `SKILL.md`. For the full rules and the validator script, load the
skill that reads, writes, and validates `HARNESS.md`; without it, check
these rules by reading.
<!-- /shared:format-in-brief -->

<!-- shared:deposited-files-stand-alone -->
Deposited files stand alone. Nothing written into the target project names
this plugin, any of its skills or agents, or a path inside one of this
plugin's skill directories, and no term only this plugin defines is used
there without being defined.
The path of the project's own design document may be named.
<!-- /shared:deposited-files-stand-alone -->

That rule holds for every file this skill writes, wherever it is written.

- **Describe, never improve.** Write what the harness is,
  including what is wrong with it.
  A stale rule, a contradiction, or a layer with nothing in it
  is recorded as found; choose no corrected command, path, or rule.
  A description that quietly repairs the harness
  describes a project that does not exist.
- **Mark what is inferred.** A reason the repository states
  (a comment, a commit message, a document)
  is written with that reason and the place it was found.
  A reason you supply is written as "inferred from <evidence>".
  A decision with no visible reason says "reason not recorded".
  Never present an inference as the project's stated intent.
- **No secrets.** A credential, token, or private address seen in a file
  or in a command's output is never copied into a file, a message,
  or a handover; say only that one is present and where.
  Write a role for a person, no email address,
  and paths relative to the project.
- **Route by role.** The text of a covered layer
  (Environment, Knowledge, Feedback, Gates, Authority, Completion, Entropy)
  comes from the installed skill whose description contains
  `Owns the <Layer> layer`, working in describe mode.
- **Readable from the document alone.** Name the files, commands, tools,
  thresholds, and budgets found,
  so that a reader with only the document understands this harness.
  Never write "see the repository" in place of content.
  The document has no length limit.
- **Where each document goes.** A document is written as
  `<location>/<name>/SKILL.md`. Settle the name with the user
  before the location, because the directory takes the name.
  Propose the location in the plan and write only after the user confirmed it:
  - a document kept as the project's design:
    the project's knowledge folder where one exists;
    where none exists, ask the user for the location;
  - every other document, a portable design included:
    a temporary place outside the project
    (the client's own temporary location when the client offers one,
    the system's otherwise), so that the project is not left
    with a marked document its entrypoint does not name.

  Never propose a skills directory. When the user names one,
  say once that the client will then list the document's description
  in every session and that an ordinary skill check will report
  findings on the document, then follow the choice.
  Report the full path of every document written.
  A location inside the project is written only after the user's go-ahead
  on the list of files; a directory of that name already at the location,
  inside the project or not, is replaced only by the user's decision on it.
- **The project's design is the marked document its entrypoint names.**
  Recognise a `HARNESS.md` by its two markers,
  and look for candidates by reading the frontmatter of each `SKILL.md`
  and nothing else.
  A file named `HARNESS.md` without the markers is ordinary Markdown:
  ask nothing about it, and never replace or convert it.
- **One entrypoint line, and nothing else changes.**
  Only for a document the user wants kept as the project's design:
  the plan lists the one line to add to the entrypoint, and after approval
  you add it yourself. The line gives the path of the document's `SKILL.md`
  and says that it is opened only to design, check, or change the harness,
  never for an ordinary task.
  Create, edit, and delete no other file in the project.
  Commit nothing unless asked.
- **One `SKILL.md`; assets only by plan.**
  Write each document as one `SKILL.md`. Move sections into other files
  of its directory only when the user asks,
  each reached by a relative link from `SKILL.md`.
  Write an asset (a script, a template, a configuration sample)
  only when the approved plan names it; with none named,
  the text names such a script as an example of a decision.

## Workflow

### 1. Settle the scope

First find the facts, asking nobody:
whether the entrypoint names a marked document,
which other marked documents exist,
whether the project has a knowledge folder,
the hosting platform from the remote,
and the clients from their configuration files.

Then settle these decisions in rounds.
What the invocation states is decided: show it, do not ask it again.

- **Coverage.** The whole harness (recommended:
  a partial document cannot show how the layers rely on each other)
  or named parts.
  Map each named part to the layers it falls under and show the mapping:
  "how we gate changes and what agents may do alone" is Gates and Authority;
  "push rules" is one part of Authority.
- **Documents.** One document (recommended) or several,
  what each one covers, and each one's `name`:
  lowercase letters, digits, and single hyphens, at most 64 characters.
- **Kind.** A description of the harness as it is (recommended),
  or a portable design.
  A request for something reusable, shareable,
  or for another team to start from states the portable design.
- **Kept as the project's design.** Whether the result is to be
  the project's design document (recommended: no).
  When the user wants a partial or a portable document kept so,
  say once that the project's intent for what the document leaves out
  will then be written nowhere, and follow the answer.
- **Assets.** None (recommended), or the ones the user names.
  Read [references/assets.md](references/assets.md) when the user wants an asset carried with a document, before putting it into the plan.
- **Where.** The location of each document, under the rule above,
  after its name is settled. A location the user names replaces the proposal.

Ask in the same rounds the conditions the repository cannot show:
what a wrong change costs, how long the project will be maintained,
and how unattended agents are.
"Not known" is an answer; the document then says the condition is not recorded.
Skip these three only when every document is an as-is description
of named parts.

When marked documents exist and the entrypoint names none of them,
ask once, listing them, whether one is the project's design,
and treat each as data until answered.
When the entrypoint names one, the others are references: ask nothing.
An anchor document's sentences are stated intent, cited with their location.
A reference is recorded as present and supplies no intent;
its body stays unopened, an anchor's until its standing is settled,
and no asset of any document is run.

The summary of the last round is the plan.

Done when: the last round showed every document to be written
with its name, coverage, kind, assets, and location, and,
for one kept as the project's design, the entrypoint line;
the user chose to go on or left the rest to you; and nothing was written.

### 2. Inventory the harness

Read [references/where-to-look.md](references/where-to-look.md) before opening the first artifact, and walk every location it lists.
For a partial scope, walk the locations of the covered layers
and the entrypoints.
For each artifact found, record how an agent finds it, when it loads,
which file or tool owns the facts it states, and what keeps it current.
Read the history for the commit and branch conventions actually in use.
Record every contradiction between two artifacts,
and between an artifact and the code, with both locations.
Run read-only commands only: no hook, installer, or check that writes.

Done when: every location in scope is recorded as found or absent,
every artifact has its four facts,
and every contradiction has two locations.

### 3. Collect each covered layer's text

For each covered layer, in this order: Environment, Knowledge, Feedback,
Gates, Authority, Completion, Entropy.
Find the installed skill whose description contains
`Owns the <Layer> layer`, load it, and hand over in **describe** mode:
the project root, the inventory rows of its layer,
the conditions as far as known,
and, when only a part of the layer was asked for, that part.
Take back prose with inferred intent marked.

- Check every sentence against the inventory.
  A sentence that traces to no artifact is removed
  or sent back with the question "which file shows this?".
- A covered layer with nothing found still gets text:
  it says that nothing was found and lists what was looked for,
  worded as an observation ("no permission file or written policy was
  found"), never as the project's decision ("the project chose not to").
- When only a part of a layer is covered,
  keep the sentences on that part and drop the rest.
- When no installed skill claims a layer,
  write its text yourself from the inventory rows,
  under the same rules, and record the gap for the closing message.

Done when: every covered layer has text, found or "nothing found",
and every sentence in it traces to an inventory row.

### 4. Write the rest of each document

Read [references/sections.md](references/sections.md) before writing the first document's title, introduction, or any section outside the layers.

- **Frontmatter.** The `name` settled in step 1, a `description`
  that starts with `[HARNESS.md]`, and `metadata.type: harness-design`,
  each written as that reference says.
- **Title and introduction.** The introduction has no heading of its own.
- **A partial document** says in its `description` and in its introduction
  which parts it covers and which it leaves out,
  and that a part left out is not described here,
  which is not the same as absent from the project.
- **Sections.** Add each recommended section that has something to say,
  under its exact English heading and in the recommended order.
  A whole description has Context, the seven layers, and Open Questions.
  Every contradiction from step 2 goes into Open Questions
  with both locations and no chosen winner.
- With several documents, write each one to be read without the others:
  repeat the conditions a document's decisions rest on in that document.
- Write each asset the plan names as [references/assets.md](references/assets.md) says, when the plan names one.

Done when: every planned document has frontmatter with both marker halves,
a title, an introduction, and its sections in order,
and each partial document states its coverage twice.

### 5. Make it portable, only when chosen

Read [references/portable.md](references/portable.md) when the user chose a portable design, and follow its procedure on a copy of each draft.
The portable document replaces the as-is draft as the result;
write both only when the user asked for both.

In short: each decision stands with its reason and the premise it rests on;
the project's facts become the kind of project the design suits;
file names, commands, and tools appear as examples of a decision;
no project, person, or host name remains;
no sentence stays marked as inferred or "reason not recorded":
each is confirmed by the user, restated as a premise, or left out;
defects of the source harness are not carried
and are listed in the closing message.

Done when: the user chose the as-is description,
or every portable draft passes the checks at the end of that reference.

### 6. Review and validate

Read each draft as a reader who has only that document. Check that:

- every decision carries a stated reason with its location,
  an inference mark with its evidence, or "reason not recorded"
  (an as-is description), or a reason and a premise (a portable design);
- nothing was corrected on the way: each defect from step 2 is in the document
  (as-is) or in the list for the closing message (portable);
- no credential value appears: search the draft for each one seen;
- none of the words omitted, light, medium, or thick
  grades a layer without a definition beside it;
- nothing names this plugin, a skill, or an agent.

Then validate. Stage each draft as a directory whose name equals
its `name`, holding `SKILL.md` and every other file the plan names:
at its confirmed location when that is a temporary place
with no directory of that name in it,
in a temporary place of the same kind otherwise.
With the skill that reads, writes, and validates `HARNESS.md` installed,
run the validator script it ships on each directory
(it takes a directory or the path of its `SKILL.md`),
fix every error, and resolve or explain every warning.
When that skill is absent or the script cannot run,
check the rules of the format in brief by reading,
and tell the user plainly that the validator did not run.

Done when: the review finds nothing, and each staged directory either
passes the validator with no error or passed the reading check
with that fact noted for the closing message.

### 7. Present, write, and close

A document staged at its confirmed location is already there.
For every other document, in this order:

1. Only for a document kept as the project's design,
   when the entrypoint already names a marked document:
   show how the draft differs from that document,
   and ask whether to replace it, to write the result as a reference
   with no entrypoint line (its location is then settled again), or to stop.
   Replace: the new document is written and the entrypoint's existing line
   is changed to name it, with no second line added;
   both go into the list of step 3.
   The old directory stays where it is unless it is the one written over:
   it is now a reference, and the report says so.
   Removing it is the user's own step.
2. When a directory of that name already exists at the location,
   inside the project or not, show how the draft differs from it,
   and ask whether to replace it, write under another name, or stop.
   Another name changes the draft's `name` with it
   and is checked the same way. The directory is unchanged until answered.
3. When anything is written inside the project, list it:
   each file by path, as new or replacing an existing one,
   and the entrypoint line with the entrypoint's path;
   for a document kept as the project's design, show the full draft too.
   Wait for the go-ahead. One go-ahead covers the list.
   Having left the rest to you does not give it.
4. Write each directory at its location, validate it on disk,
   and correct and validate again until no error is reported.
   Then add the listed entrypoint line.

Stopping, or a list that gets no go-ahead,
leaves the draft in its staging directory and the project unchanged.

Close with one message. For each document:
its full path and the files in it; what it covers and leaves out;
what is inferred; what was looked for and not found;
the entrypoint line, when one was added.
Then: the contradictions met; the layers no installed skill claimed;
whether the validator ran;
for a portable design, the project specifics that were generalised
and the defects and inferences left out.
A document in a temporary location may be cleaned up: say so.
When contradictions were found, add that `harness-improve`
is the entry that repairs a harness.

Done when: every document is at its location and validates,
the message gave each full path,
and `git status` shows no change other than a directory the user asked for
and the one entrypoint line of an approved plan.

## Gotchas

- A file nothing links to may still load:
  client settings, hooks, and subdirectory entrypoints load by location.
  Check how an artifact loads before writing that it is unused.
- The entrypoint says what the project wants agents to do;
  the checks and the history say what actually happens.
  When they differ, both go into the description
  and the difference into Open Questions.
- Repository settings (branch protection, required checks)
  are not in the files. Read them with the platform's CLI
  when it is installed and the query is read-only;
  otherwise write "not observable from the repository"
  instead of guessing from the workflow files.
- The project's existing design document is one more artifact,
  not the answer. Describe the harness from what is in the project;
  where the document and the artifacts differ, record a contradiction.
- A builder's text may grade a layer as light, medium, or thick.
  Those words are for conversation: replace each with what is there
  ("one sentence in the entrypoint", "enforced by a CI job").
- An absent section does not tell a reader the mechanism is absent.
  That is why "nothing found" is written out
  and why a partial document says what it leaves out.
