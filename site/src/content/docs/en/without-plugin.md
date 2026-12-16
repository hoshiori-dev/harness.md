---

title: Using Harness Markdown without the plugin
description: How to use a Harness Markdown document from the hub as a reference with any coding agent and nothing installed.
order: 4
---

Writing a Harness Markdown document requires the specification; understanding one does not.
So an entry from the [hub](https://hoshiori-dev.github.io/harness.hub/)
works with any coding agent, with nothing installed.

## Give the agent the entry, then state the goal

1. Pick an entry in the [hub](https://hoshiori-dev.github.io/harness.hub/)
   and copy the address of its `SKILL.md`
   (or take `skills/<name>/SKILL.md` from
   [hoshiori-dev/harness.hub](https://github.com/hoshiori-dev/harness.hub)),
   or download that file to any place you like.
2. Tell your coding agent what the project is for
   and give it the address or the path.
3. Ask it to use the entry as a reference for your project's harness.

A request like this is enough:

```text
This project is a command-line tool that syncs photo libraries between
two disks. Read the Harness Markdown document at <address> as a reference
and design an agent harness for this project with me. Its premises were
written for another kind of project: tell me where they do not fit this
one, and show me a plan before you create any file.
```

The last sentence matters. A hub entry carries its author's premises:
the cost of a wrong change, how long the project will live,
how unattended the agents are. Yours will differ somewhere,
and the decisions whose reasons depended on those premises need a second look.

The entry does not have to be in your repository,
and you can give the agent more than one.

An entry is a directory. Its `SKILL.md` is the design,
and it may link to other files beside it, scripts included.
Those show how a mechanism can be built:
have the agent write your project's own version, not run them.

## Afterwards: you do not need the entry

Once the harness is built it works without the entry.
Live harness intent stays in `AGENTS.md` and
`.agents/knowledge/harness-decisions.md` (when the project has knowledge files);
facts, such as what a command does or whether a path exists, come from the code.
A project needs no Harness Markdown document of its own.

If you want your project's design written down
to share or keep as a reference, have the agent write a Harness Markdown document
that describes your harness as it now is,
not the entry you started from.

## What you give up

Without the plugin the agent works from the entry and its own judgement.
You lose the validator, the skills that know how to design, build,
and check each layer, and the reread of the new files in a clean context
after a build. For a small project that trade is often fine.
If you want to check the format by hand,
the last section of the [specification](../../spec/) lists everything
a validator reports.
