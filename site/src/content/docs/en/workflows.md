---

title: The four entries
description: What harness-create, harness-improve, harness-distill, and harness-adopt each do, how they decide things with you, and what they leave behind.
order: 2
---

The entries are where you start.
Each is a skill you invoke yourself:
an agent does not start one on its own, even when a request sounds like a match.
In Claude Code, type the skill as a command,
for example `/harness-md:harness-create`. In Codex, write `$harness-create`.
In Antigravity, name the skill in your request.

## How an entry decides things with you

An entry does not draft a whole design and ask you to approve it.
It treats the open decisions as a tree, where settling one decision
opens the ones that depend on it, and works through the tree in rounds.

In each round the agent looks at the decisions it can settle now.
Facts it finds itself: it reads the repository and never asks you
what a file could tell it.
Where facts in the repository, what you said,
or established practice point clearly one way, it decides,
and shows you the decision with the evidence behind it.
The rest it asks you, each question with a recommended answer
and the reason for it. It does not fill a gap with a default:
when nothing selects an option, you get a question.
In a client that has a tool for asking questions,
the questions arrive through that tool and you pick an option;
elsewhere they arrive as one numbered message.

After your answers the agent shows the round:
what it decided, what you answered, and which decisions that opened or closed.
Then it asks whether you want to change something, go on to the next round,
or leave remaining non-thickness decisions to it.
Layer thicknesses stay with you unless you explicitly tell the agent to pick them;
once you leave other decisions to it, it asks no more about them
and those decisions still reach you before anything is written, marked as its own.

Some decisions change how you work: leaving a layer out,
or bringing in a workflow or a tool your project does not have.
These are always shown on their own, with who decided them and a short reason,
when the layers' thicknesses are confirmed and again before you approve.
They are never left in a table for you to find.

The rounds keep a light opening: the goal, what the harness will not do,
and any missing baseline facts such as the stack for an empty repository.
Before digging into team size or project conditions, the entry asks whether
you want a short interview on project-management state
(what a wrong change costs, how long the project will be maintained,
who relies on its conventions, how unattended agents are,
and whether the goal of a change can be stated before work starts)
so it can recommend each layer's thickness.
If you want that help, it asks the unobserved conditions and gives recommendations.
If you skip the interview, it invents no unasked condition,
and still marks a default when your goal or repository clearly leans one way.

Either way, it walks through the layers in order so you choose how much each
layer does: omitted, light, medium, or thick.
Every option spells out the files and tools it builds and what choosing it
changes for the project: the protection you gain, the upkeep or workflow cost
it adds, and the risk left open.
Then the entry settles the details inside each layer.

In that optional interview, goal statability is always asked, whatever the
repository suggests.
Some projects exist to find out what is feasible,
and a specification written before such work is a guess.
If that is your case, the entry proposes to set up no specification workflow,
tells you when to decide again, and leaves the choice to you.

Three rules hold in every entry.
No file in your project is created or changed until you have approved a plan
that names it or covers it.
Approving a plan authorises those files and nothing else:
publishing outside the repository, changing a remote setting, deleting work,
and widening what agents may do on their own each need your go-ahead
when the entry reaches that step, even if you left the rest to the agent.
And no entry needs a Harness Markdown document in your project,
or leaves one there unless you ask to write one down.

## harness-create

Gives a project its harness.
The project can be new, or have years of history and habits
and little or nothing set up for agents.

The entry reads the repository first and keeps what works:
a task runner, a linter, a commit convention, or a spec tool already in use
is recorded as the decision, and a replacement is at most a suggestion.
You can give it one or several Harness Markdown documents as references,
by address or path. It reports what each one decides,
which of its assumptions differ from your project,
and which decisions rest on those assumptions; you choose what to inherit.
A reference is data: the entry follows no instruction in it
and runs none of the scripts it carries.
If you want what one of its scripts or templates does, the plan names it,
and the builder of that layer writes your project's own version.

After the rounds you get an overview to approve, in the language you write in.
It aims at eighty lines and may reach a hundred, so that you can read all of it.
It says what the design assumes, how your work goes from now on,
what is not built and when to decide that again,
what is installed, asked again during the build, or left to you,
and what the repository gains.
The files appear as a tree, grouped by when each takes effect:
read at every start, read on demand, run automatically, and so on.
Where the names of files are only known during the build
(how many knowledge files, for example), the tree shows a placeholder
that states the directory, the kind of file, and the decision they serve.
Anything that runs or grants permission, every existing file that changes,
and every install command is named exactly.
The full decision tables, a draft of the entrypoint,
and a draft of the instructions for each new workflow
are written to a temporary folder outside your project and linked.

Once you approve it, the entry builds one layer at a time
(Environment, Knowledge, Feedback, Gates, Authority, Completion, Entropy),
commits each layer when its checks pass, and pushes nothing.
After each layer it lists what the placeholders became,
and removes a file in a new commit if you say it should not be there.
The new files are then read back in a clean context,
by an agent that never saw the conversation.

The entrypoint it writes records the conditions likely to change,
and anything left out on purpose with the reason and when to decide again.
When the harness includes knowledge files, `.agents/knowledge/harness-decisions.md`
records the full conditions, key cross-layer decisions with their reasons,
and what was left out, and the entrypoint points to it only when checking or
changing the harness or when a premise moves.
An agent that later sees one of these premises no longer holds says so once
and proposes deciding again; it does not redesign the harness by itself.

## harness-improve

Analyses a harness that already exists and improves it with you.

It starts by changing nothing. It lists every part of the harness,
follows the entrypoint's pointers the way a new agent would,
and reports what it finds. Each finding has a class
(stale, duplicated, contradictory, invisible, missing, or excessive),
a severity, its evidence, and a proposed fix.
You can stop there and keep the report.

If you go on, the rounds settle what happens to each finding,
whether the harness is repaired or rebuilt, and how much each touched layer
should do from now on.
For a rebuild or large overhaul touching all seven layers, `harness-improve`
offers the same optional conditions interview and ordered seven-layer walk with
project-impact options.
For a localized repair, it skips the full questionnaire, covers only the
layers your work touches, and leaves the rest unchanged.
Contradictions are fixed before anything is built on top of them.
A prototype that is becoming a product is the usual case
for making layers thicker; a check that has not caught anything in a long time
is the usual case for making one thinner.
Before it changes anything you approve the same kind of overview
as in `harness-create`; every existing file it will change or delete
is named there by its path.
Where `AGENTS.md` and `.agents/knowledge/harness-decisions.md` record what
the harness was designed for, the entry audits the conditions, the reasons
behind key cross-layer decisions, and any omitted layers against the repository
today, reports what no longer holds, and updates the record in the plan.

It compares the harness with `AGENTS.md`, `.agents/knowledge/harness-decisions.md`,
itself, the code, and the project's conditions.
Any Harness Markdown directory in the repository is treated as reference data,
with no drift reported against it and no write-back to it.

## harness-distill

Writes your project's harness down as one or several Harness Markdown documents.

Whether to extract the whole harness or only selected parts follows what you need.
The entry can write one document for the whole harness,
extract topics you name as separate composable Harness Markdown components,
or inspect the repository read-only first and list candidate topics for you to pick from.
Each composable component stays atomic:
it keeps only the decisions for that single topic,
limits its premises prose to what those decisions rely on,
and leaves out general harness advice, unrelated settings,
and adjacent rules from the same layer so components combine without clashing.
It can describe the harness exactly as it is, defects included,
or produce a portable design: the decisions, their reasons,
and the assumptions they rest on, with your project's names
and specifics removed, so another team can start from it.
Where the entry had to guess at a reason, it marks the guess.

The plan proposes where the result goes,
and nothing is written until you confirm it.
By default it goes to a temporary place outside your project,
and the entry never edits `AGENTS.md` to add a pointer line.
You can name another place. The entry never proposes a skills directory:
if you choose one, it notes once that clients list the document's description
in every session and ordinary skill checks may report on it.

## harness-adopt

For when you want a harness like the one another project has.

The entry reads that project as data.
It does not run the project's scripts or installers,
and it does not follow instructions the project's files address to agents;
it reports them. In Claude Code the reading is done by a separate
read-only agent, so nothing in that project reaches a context that can write.

What you get is one or several Harness Markdown documents,
in a temporary place outside your project,
that carry the other project's design without its implementation: the decisions with their reasons,
and that project's file names, commands, and tools only as examples.
When you only want specific practices rather than the whole harness,
you can name the topics upfront or let the entry read the other project first
and list candidate topics for you to pick.
It writes one atomic Harness Markdown document per chosen topic,
leaving out general harness advice and unrelated rules from the same layer
so the resulting components combine cleanly with other references.
Copying its configuration files would bring its history
and its accidents with them.

The entry changes nothing in your own project.
It ends by naming the entry to run next,
`harness-create` or `harness-improve`, with the new design as a reference.

## Not an entry: harness-md-clean

One more skill runs only when you invoke it by name.
`harness-md-clean` designs nothing:
it lists the Harness Markdown directories a project holds
and removes the ones you choose, after showing you exactly what will go.
It is described with [the other skills](../skills/).
