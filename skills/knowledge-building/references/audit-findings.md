# Audit Findings

Read when classifying an audit finding of the Knowledge layer
or choosing its disposition.

## Class and severity

- an invariant or Always rule the source calls for
  that the entrypoint lacks: **missing**, **high**;
- a `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` that shadows `AGENTS.md` without importing `@AGENTS.md`
  (Claude Code skips `AGENTS.md` unless configured otherwise), or a host entry file for a client without native `AGENTS.md` loading that lacks a bridge: **invisible**, **high**
  (for gitignored personal `CLAUDE.local.md`, propose prepending `@AGENTS.md` cleanly rather than moving personal local overrides into `AGENTS.md` or deleting it);
  a tracked host entry file stating rules that differ from `AGENTS.md`:
  **contradictory**, **high**;
  shared rules duplicated across `AGENTS.md` and another tracked host entry file (`GEMINI.md`, `CLAUDE.md`, etc.),
  or a redundant tracked host entry file holding no client-only delta on a client that loads `AGENTS.md` natively:
  **duplicated**, **medium**;
- a knowledge file no route reaches: **invisible**, **medium**;
- a marked directory in the knowledge folder
  whose `SKILL.md` the entrypoint does not name: **invisible**, **medium**,
  one finding for the directory, with the path of its `SKILL.md` as evidence;
  where the entrypoint names another marked document,
  list this one as a reference and ask nothing about it;
- a row whose file is missing; a command or path in the entrypoint
  that the task runner or tree does not have: **stale**, **medium**,
  with the task runner or the tree as source of truth;
- one fact stated in two files;
  content that restates what the code shows: **duplicated**, **medium**;
- a subdirectory entry file carrying safety, commit, or publishing rules
  (it may never load): **invisible**, **medium**;
- an entrypoint over budget; an Always rule that only some tasks need;
  a row pointing to a design document's directory or a file inside it:
  **excessive**, **medium**;
- a knowledge file that differs from the anchor document only in wording,
  or a knowledge file's opening line that does not match its routing row word for word:
  **stale**, **low**.

A marked directory in the knowledge folder is one unit:
report no file inside it as invisible, unrouted, or carrying frontmatter,
and compare nothing inside it with the rules for knowledge files.

## Disposition

Evidence is `path:line`. Propose one disposition per finding:
fix the artifact when the source of truth still states what the project wants;
amend the anchor document when the project's practice
is the better answer or the document never decided;
for an invisible file, routing, merging, or removing it,
whichever the four questions support, as a decision for the user.
