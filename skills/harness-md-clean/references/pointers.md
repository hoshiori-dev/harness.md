# Pointers: Edit or Report

Read in step 6 when at least one hit was kept, before sorting the hits.
A pointer is the path of a chosen directory or of a file in it,
written relative or absolute, or a link that resolves to one of them.
Every hit ends as exactly one of two things:
an edit shown in the statement, or a pointer reported and left alone.

## When a hit becomes an edit

All of these must hold. If one fails, the hit is reported only.

1. The file is Markdown (`.md`, `.markdown`, `.mdx`).
2. The file is regular and its real path is in the searched part of the
   current project. A path reached through a link outside it is report only.
3. The file lies outside every marked directory, chosen or not.
4. The hit is in the prose of the body: not in frontmatter,
   not in a fenced or indented code block, not in an HTML comment.
5. The unit around the hit does nothing but point to the document.

The unit is the smallest of these that contains the hit:

| Unit | It is |
|---|---|
| List item | The item's marker and text, with its continuation lines and nested items |
| Table row | One body row of a table; never the header or the delimiter row |
| Sentence | One sentence of a paragraph, up to its closing punctuation |

A hit in a heading has no unit: report it.

## "Does nothing but point"

Take the pointer and its label out of the unit and read what is left.

- The unit points and nothing else when all that it says is
  that the document exists, where it is, what it is called,
  and when or how to open it.
  A list item "- Reference design:" followed by a link to the
  directory does.
  So does a sentence or table row that only links the document as a reference
  to open on demand for harness design or audit.
- The unit says more when it states a rule, a fact, a step, or a reason
  about anything else, or names the document as the source of one.
  "Commits are squashed before a push, as the reference design
  in refs/team-design explains" says more: report it.
- A unit that points to several documents is an edit
  only when every one of them is chosen;
  it then belongs to all of them and is made
  only when all their directories are gone.
- A list item with nested items is an edit
  only when every nested item also does nothing but point
  to chosen documents.
- A table row is an edit only when every cell is about the document.

When you cannot tell, report it.
A pointer left in place costs the user one edit;
a removed sentence that said more is lost without anyone noticing.

## What the edit removes

- **List item:** its lines, nested items included.
- **Table row:** the row's line.
- **Sentence:** the sentence and the one space after it.
  When it was the whole paragraph, the paragraph and one of the
  blank lines around it.

Change nothing else: not the numbering of an ordered list,
not a heading left without text below it,
not a table left without a body row.
Name such a leftover in the statement beside the edit,
so that the user can tidy it.

Record for each edit: the file, the line of the hit,
the exact text of the unit before, and the text after
("removed", or the paragraph without the sentence),
and the directory or directories it belongs to.

## What is only reported

Record the file, the line, and one of these reasons:

| Where the hit is | Reason to give |
|---|---|
| Configuration, a script, a workflow, a check's settings, any file that is not Markdown | not a Markdown document: changing it changes what the project does |
| A Markdown file in a place the user named, outside the current project | outside the current project |
| A file inside a marked directory that is not chosen | inside another document |
| Frontmatter, a code block, an HTML comment, a heading | not prose |
| A unit that says more | the sentence, item, or row says more than where the document is |

A link from step 2 that leads to a file inside a chosen directory,
and not to the directory itself, is reported the same way:
it will dangle, and it is not removed.
