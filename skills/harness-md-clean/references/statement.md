# The Statement

Read in step 7 before writing the statement.
The statement is the one message the user confirms.
Whatever it does not show is not deleted and not edited,
so leave nothing out and summarise nothing:
"12 files" in place of the twelve names is not a statement.

## Layout

Write these five parts in this order, each under its own label.
A part with nothing in it keeps its label and says "none".

**1. Directories to delete.** One entry per chosen directory,
a directory that holds another before the one it holds:

- its path as in the list, and its `name`;
- "the project's own design: asked separately" when step 3 found it
  named or unclear;
- every file in the directory, by its path inside the directory,
  found by listing the directory and not by following links from
  `SKILL.md`: a file nothing links to is listed like the others;
- "lost for good:" with each untracked, ignored, or changed file
  from the list's last column, or every file where there is no
  repository; "nothing, every file is in the last commit" otherwise;
- "holds:" with the path of each other marked directory inside it.

Keep a read-only record for step 9. For each directory, list its descendants
without following links and record each entry's type, identity, size and
modification and change times. Refresh the recoverability check in step 4
from the same inventory. Leave file contents unopened.
If the inventory finds a submodule, worktree, or nested repository,
leave the enclosing document out of the statement and report the reason.

**2. Links to remove.** Each link's own path and the directory it leads to.
For step 9 record its identity, literal target and its parent's real path.

**3. Edits.** One entry per edit: the file and line,
the text before, the text after (or "removed"),
and any leftover the edit leaves (an empty table, a heading with no text).
Mark an edit in an entrypoint that belongs to the project's own design
as "made only if the second question is answered yes".

**4. Pointers reported and left unchanged.**
Each with file, line, and reason.
For a chosen directory with no link, no edit, and no reported pointer,
write here: "no pointer to `<path>` was found".

**5. What will not happen.** One line:
nothing is staged or committed, nothing outside this statement
is deleted or edited, and a deletion that fails is not forced.

## After the statement

Ask the question of step 8 as a separate message or tool call,
after the statement is on the screen.
A question tool may show the user only the question:
put the number of directories, links, and edits into the question's text,
and keep the full statement in the message before it.

When the selection changes, write a whole new statement.
Do not describe the difference from the earlier one:
the user confirms what is on the screen, not a memory of it.
