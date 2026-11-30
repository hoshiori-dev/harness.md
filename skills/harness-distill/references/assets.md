# Carrying an Asset with a Document

Read when the user wants an asset carried with a document:
before the asset goes into the plan, and again before writing it.
An asset is any file of the document's directory that is not prose:
a script, a template, a configuration sample.
A reader in another project adapts it into their own code;
nobody runs it from the document's directory.

## Before it goes into the plan

Name each asset in the plan with the project file it is generalised from
and the path it gets inside the document's directory.
Propose an asset only when the user asked for it, and only when it is:

- **about the document's topic**: it carries out a decision
  the document states;
- **independent of this project's content**: it works, or reads as a
  starting shape, without this project's names, paths, and data;
- **stable**: it does not have to change whenever the project's code does.

When a file the user named fails one of the three, say which one,
and offer to describe it in the text as an example of the decision instead.
An asset the approved plan does not name is not written,
in whole or in part.

## Writing it

1. Read the project's file. Do not run it, and do not change it.
2. Write a generalised copy; never copy the file as it is.
   Replace project, product, organisation, person, and host names
   with neutral ones, and paths under a directory named after the product
   with neutral example paths.
   Leave out branches that only serve this project.
3. Copy no credential, token, or private address.
   Where the original holds one, the copy reads the value
   from a named setting, and `SKILL.md` says that the value is supplied
   by whoever adapts the asset.
4. Where project information cannot be avoided
   (a path, a command, or a list that differs by project),
   mark the place in the asset,
   and say in `SKILL.md` what a reader replaces there and how.
5. Link the asset from `SKILL.md` with a relative link,
   in the section whose decision it carries out,
   and say there that it is a copy to adapt, not to run in place.
   A file no link reaches draws a validator warning.

An asset of a portable design follows the portable procedure as well:
every name on the generalised list is gone from it.
An asset of an as-is description is generalised in the same way;
the text beside it still names the project's own file as found.

## Checks

- The original in the project is unchanged.
- No project, person, or host name and no credential value is in the asset.
- Every place a reader has to change is named in `SKILL.md`.
- Each asset is linked from `SKILL.md`, and the plan names it.
