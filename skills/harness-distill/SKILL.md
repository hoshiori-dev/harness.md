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

<!-- shared:composable-component -->
A composable component is atomic:
one `HARNESS.md` per chosen topic (unless the user asked to combine named topics),
built to combine with other `HARNESS.md` references without colliding.
Include only decisions serving the chosen topic(s);
omit general harness best practices,
unrelated settings,
adjacent rules outside the topic(s),
and unrequested global sections (`Invariants`, `Style`, `File Structure`).
Keep `Context` to premises those decisions rest on;
state any reliance on another part of a harness as a neutral assumption,
never prescribing how that part works;
and state in both `description` and the introduction which topic(s) the document covers,
and that every other part of a harness is left out and undecided.
<!-- /shared:composable-component -->

Read [references/composable.md](references/composable.md) when the user wants composable topic components or wants to survey topics before choosing.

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
- **Where each document goes.** Write `<location>/<name>/SKILL.md`
  (settle `name` before location):
  for the project's design, the project's knowledge folder (with none, ask);
  for any other document, a portable design included,
  a temporary place outside the project
  (the client's own if offered, else the system's).
  Never propose a skills directory; if the user names one,
  say once that the client lists its description in every session
  and an ordinary skill check reports findings on it, then follow the choice.
  Write inside the project only after the user's go-ahead on the file list,
  and report every full path written.
- **The project's design is the marked document its entrypoint names.**
  Recognise a `HARNESS.md` by its two markers,
  reading only each `SKILL.md`'s frontmatter to find candidates.
  An unmarked `HARNESS.md` file is ordinary Markdown:
  ask nothing about it, never replace or convert it.
- **One entrypoint line, and nothing else changes.**
  Only for a document kept as the project's design:
  the plan lists the one line to add to the entrypoint
  (naming the document's `SKILL.md` as opened only to design, check, or change the harness),
  and you add it after approval.
  Change no other file in the project; commit nothing unless asked.
- **One `SKILL.md`; assets only by plan.**
  Write one `SKILL.md` unless the user asks to split sections into linked files.
  Write an asset only when the approved plan names it;
  otherwise name such a script only as an example.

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

- **Extraction scope.** When unstated, ask what the user needs
  across three paths rather than committing to whole-harness extraction unasked:
  1. **Whole harness** (offered first when no topic hint was given:
     keeps cross-layer dependencies in one record);
  2. **Named composable topic(s)** (atomic components for named topics;
     map each topic to the layer(s) it touches while keeping the topic as boundary);
  3. **Survey the project first, then pick composable topic(s)**
     (run step 2's read-only inventory first,
     read [references/composable.md](references/composable.md) when listing candidate topics,
     then settle the chosen topic(s), names, and locations).
- **Documents.** One document (recommended for the whole harness),
  or **one atomic document per topic** (recommended for composable components;
  combine only on explicit request),
  each with its coverage and `name` (`[a-z0-9-]`, max 64 chars).
- **Kind.** As-is description (recommended for whole harness)
  or portable design (recommended for composable components,
  or when asked for something reusable/shareable).
- **Kept as the project's design.** Yes or no (recommended: no).
  If yes for a partial or portable document, say once that intent for omitted parts
  will stay unwritten, and follow the answer.
- **Assets.** None (recommended), or ones named by the user;
  read [references/assets.md](references/assets.md) before putting any asset in the plan.
- **Where.** Settle each location after its `name`; a user-named path replaces the proposal.

Ask in the same rounds the conditions the repository cannot show:
what a wrong change costs, how long the project will be maintained,
and how unattended agents are.
"Not known" is an answer; the document then says the condition is not recorded.
For composable components, ask only the conditions a chosen topic depends on;
skip these three when every document is an as-is description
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

Done when: either survey-first mode handed off to step 2's inventory first,
or the last round showed every document's name, coverage, kind, assets, and location
(plus the entrypoint line if kept as the project's design),
the user chose to go on or left the rest to you, and nothing was written.

### 2. Inventory the harness

Read [references/where-to-look.md](references/where-to-look.md) before opening the first artifact, and walk every location it lists.
In survey-first mode, walk all locations,
then return to step 1 to list candidate topics and settle the plan before step 3;
for a partial or named-topic scope, walk the locations of the covered topics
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
- When only a part of a layer or a composable topic is covered,
  keep only the sentences serving that topic,
  drop adjacent rules from the same layer,
  and write no "nothing found" text for layers or mechanisms outside the topic.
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
- **A partial or composable document** follows [references/composable.md](references/composable.md) when building composable components,
  states its covered topic(s) and exclusions in `description` and introduction,
  keeps `Context` to premises the topic depends on,
  and states cross-layer reliance as neutral assumptions.
- **Sections.** Add recommended sections that have content, in order.
  A whole description has Context, the seven layers, and Open Questions
  (each step 2 contradiction with both locations and no chosen winner);
  a composable component omits unrequested global sections
  (`Invariants`, `Style`, `File Structure`) and injects no general best practices.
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

Done when: the user chose the as-is description,
or every portable draft passes the checks at the end of that reference.

### 6. Review and validate

Read each draft as a reader who has only that document. Check that:

- every decision carries a stated reason with its location,
  an inference mark with its evidence, or "reason not recorded"
  (an as-is description), or a reason and a premise (a portable design);
- nothing was corrected on the way: each defect from step 2 within the document's scope
  is in the document (as-is) or in the closing message's list (portable);
- no credential value appears: search the draft for each one seen;
- none of the words omitted, light, medium, or thick
  grades a layer without a definition beside it;
- nothing names this plugin, a skill, or an agent;
- when checking a composable component, run the atomicity review in [references/composable.md](references/composable.md) so no unrelated rule,
  general best practice, unrequested section, or unused condition remains.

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

1. For a document kept as the project's design when the entrypoint already names one:
   show how it differs and ask whether to replace it,
   write as a reference without an entrypoint line (settle location again), or stop.
   Replace updates that single entrypoint line (no second line added) and leaves the old directory as a reference.
2. When a directory of that `name` already exists at the target location,
   show the diff and ask whether to replace it, use another `name` (checked the same way), or stop.
3. For any write inside the project, list every file by path (new or replacing)
   and the entrypoint line (plus the full draft if kept as the project's design),
   and wait for go-ahead (having left the rest to you does not give it).
4. Write each directory at its confirmed location, validate on disk until error-free,
   and add the listed entrypoint line.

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
