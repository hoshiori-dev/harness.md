# The Overview

Read before writing anything for approval,
and again when a placeholder or a plan amendment comes up during the build.
The plan is the overview together with the decision tables it links.
The user approves the overview, so everything that changes how they work
is in it, and it is short enough to read in full.
The overview alone carries the approval: a file the tables name
and the overview neither names nor covers by a placeholder is not approved.

## Where it is shown

- In the conversation. Where the client has a plan mode
  and the work runs in it,
  the plan the client shows for approval is the overview;
  write no second summary before it.
- In the language the user writes in, whatever language the built files use.
  Paths, commands, and file names stay as they will be written.
- Nothing of it is written into the project:
  `git status` there is the same before and after it is shown.

## The six parts

Organise by what changes for the user, never by layer, in this order.
A part with nothing to say stays as one line that says so.

1. **Premises.** The goal and non-goals,
   and the conditions the design rests on, a phrase each,
   saying of each one the agent inferred or judged that it was not told.
   Then, when the project gets a premises record, the lines it will carry
   (the conditions likely to change; each layer left out, with its reason
   and the event that reopens it), and that they are committed
   with the entrypoint, for whoever can read the repository.
2. **How work goes from now on.** Each decision shown on its own
   (next section) that brings a workflow or a tool: one line or two on
   what the user or an agent does differently, who decided it, and why.
   Then one sentence naming what is kept as it is.
3. **What is not built.** Each layer left out as a whole, in plain words
   (what is absent, never a thickness word or a layer name alone),
   the reason, who decided it, and when to decide again.
   A part left out of a layer that is built belongs to the decision tables.
4. **What the repository gains.** The grouped tree below.
5. **What you handle separately.** First, under a line of their own
   that tells the user the build runs them once this overview is approved,
   each command that installs or downloads, exact,
   with where its package comes from.
   Then each step that is asked again when the build reaches it (a publication,
   a remote setting, a deletion, a wider permission for agents);
   each setting only a person applies, with its exact value.
6. **Detailed material.** The complete path of the decision tables
   and of each draft, and the drafts available on request.

Important information on another topic gets a short heading of its own:
the order of a migration, a part of the repository treated separately,
a reference whose premises differ from the project's.

## Decisions shown on their own

A decision is shown on its own, wherever decisions are shown
for confirmation or approval, when it does one of three things:

- it **leaves a layer out**;
- it **brings a workflow** the project does not have: something the user
  now takes part in, waits for, or has to keep running
  (a specification agreed before code, a hook that can reject a commit,
  a required review or check, a periodic routine).
  A step an agent takes by itself inside a task
  (running a check after an edit, cleaning up a branch) is not one;
- it **brings a tool** the project does not have: a program, a service,
  or a framework that is installed, configured, or learned.

The builders mark these in what they return.
Apply the same test yourself to every decision that carries no mark.
Keeping what the project already uses is none of the three:
it belongs to the one sentence on what is kept.

Each such decision says who decided it:
**you** (the user asked for it, or chose it among options they were asked)
or **the agent** (it proposed or decided it, also when the user then
confirmed the proposal), with one sentence of reason
that names the fact, the practice, or the judgement it rests on.
It never appears only in the decision tables,
and it is never dropped to make the overview fit.
A risk kept for the user is not one of the three,
and it gets a short heading of its own in the overview all the same:
an exposure the user was not shown that stays,
a guard the conditions call for that is not built,
or an action that leaves the machine or cannot be undone
and that agents may from now on take without asking
(a standing go-ahead to push a task branch), each such action named.
After the user left the rest to the agent this holds for every such
decision the agent took; none stays only in the tables.

Decisions of one kind may share a line, each still named
(the formatter, the linter, and the test runner as one line of new tools;
the commit hook and what it runs as one new workflow).

## The tree

Group the files by when each takes effect, and draw a tree inside each group,
in a code block, with the tree characters of the shape below;
a group is never a plain list of bullets.
Use the groups that apply, with headings in the user's language:

- read at every start (the entrypoint, a file it imports);
- read on demand (knowledge files, project skills);
- runs by itself (commit hooks, CI jobs, an agent-turn hook);
- run on request (task-runner recipes, scripts);
- grants or limits what agents may do (permission files, sandbox settings);
- opened only to change the harness (an anchor document);
- skeleton an empty project needs for the commands to run.

Each entry is one line: the path, then `new`, `changed`, or `deleted`,
then a phrase on what it is.

```text
<group heading>
├─ <path>                 new      <what it is>
├─ <directory>/
│  ├─ <path>              changed  <what changes>
│  └─ (<about how many> <kind of file>, one per <agreed decision>)
└─ <path>                 deleted  <where its content went>
```

Never give the files as one undivided list of paths.

## What is always named exactly

These appear by exact path, or as the exact command,
and never behind a placeholder. Settle a name that is still open
before the overview is shown; the content may wait for the build.

- A file that executes: a script, a hook, a CI step, a task-runner recipe.
- A file that makes something run or install without being one of those:
  a package manifest with dependencies or lifecycle scripts,
  a container definition, a file a shell or a tool loads at start,
  the registration of a tool or a server.
- A file that grants or limits permission, a policy file included:
  any file that tells agents what they may do without asking.
- The entrypoint, and any other file every session loads at its start.
- A project skill.
- An existing file that is changed or deleted.
- A command that installs or downloads.
- The file of a decision shown on its own
  (the instruction file of a new workflow, the configuration of a new tool).
- The project file a chosen reference asset becomes.
- The files of an anchor document, and the one line added to the
  entrypoint for it, word for word.

## Placeholders

Where a detail is known only during the build,
the tree carries a placeholder entry in brackets under its directory.
A placeholder names three things: the directory, the kind of file,
and the agreed decision the files serve.
A directory shown with nothing under it authorises nothing.
Write no invented file name to make the tree look complete.

A builder asked for its plan returns files by path.
Turn into a placeholder only files to be created whose number or names
depend on what the build finds, or that the length rule below collapses,
and none of the kinds named exactly.

Approving the overview authorises what a placeholder describes.
During the build:

- hand the layer's builder each of its placeholders with the three bounds,
  and say that files inside the bounds are planned files, to be written
  and reported and never treated as deviations, and that no file of the
  kinds named exactly above is written under one;
- a file inside all three bounds is written without a question;
- when a layer's checkpoint is made, list in the conversation
  what each of its placeholders became, path by path, with that checkpoint;
- when the user says a file should not exist or should differ,
  remove or change that file in a new commit, as they say,
  and build the later layers from the corrected state.
  When they ask for the whole layer to be undone, add a commit
  that reverts its checkpoint. Never reset or rewrite history,
  and leave alone every file they did not name
  and every change that is not this build's;
- a file outside a placeholder's directory, kind of file, or decision,
  and any file of the kinds named exactly that the overview does not name,
  is a plan amendment: ask for approval before it is written.

## Length

Count the lines of the overview before showing it.
Aim at 80 or fewer; up to 100 is fine.
To get there, in this order:

1. collapse the tree to upper directories with placeholders,
   keeping every entry that is always named exactly;
2. replace the decisions a fact in the repository settled
   (what is kept as it is) by one sentence
   that points at the decision tables.

Never drop a decision shown on its own.
When the overview is still over 100 lines
(a repository whose parts are decided separately),
end it with one sentence that says why.

## Decision tables and drafts

Write these to one new temporary directory of this run, outside the project,
created private to the user (no access for other accounts):
in the client's own temporary location when it offers one,
in the system's otherwise.
Give each in the overview by its complete path, and say that the user
may delete the directory once the work has closed
(the build and the final review read the tables from it);
delete nothing there yourself.

- **The decision tables.** Rework the tables asset line by line:
  remove every `# CONFIGURE:` comment, `{{NAME}}` marker, and empty section,
  and keep every section that applies, with every decision
  and who decided it. An item of them that is unusual or important
  may also be mentioned in the overview.
- **A draft of the entrypoint**, always when one is built or changed.
- **A draft of the instruction file of each new workflow**
  the overview shows on its own.

A draft is in the user's language. Its first line says so
and names the language the finished file will be written in.
A draft that is long, or that depends on what the build finds,
shows its key parts in full (the rules that always apply)
and a bracketed placeholder for the rest (the routing rows).
Write no other draft unasked: list the other files
as available on request, and write the one the user names.

When nothing can be written there before approval
(the client allows no write in its current mode,
or none outside the project), ask for no wider permission:
say in the overview that the decision tables and the drafts
are available on request, list them,
and show in the conversation the one the user names.
Once approval allows writing, write the decision tables to that directory
before the first project file, and build from them, never from memory;
where it still allows none there, show the tables in the conversation instead.
