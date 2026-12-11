# Information hierarchy

Read when deciding what stays in `SKILL.md` and what moves to a reference,
choosing a body shape, framing decisions, or writing `Done when:` boundaries.

## Body shapes and the ladder

Pick the body shape that fits the task:
- **Ordered steps**: sequential procedures or fragile operations.
- **`## Route by task` dispatch**: multi-branch skills that route each request
  to its own short section or reference.
- **Flat checklist or review rule set**: peer rules evaluated across a target,
  bound by an exhaustive `Done when:` criterion.

Within any shape, rank content by how immediately the agent needs it:

1. **Primary actions / dispatch**: ordered steps, `## Route by task`, or rule list in `SKILL.md`.
2. **In-file reference**: shared rules and facts in `SKILL.md`, consulted across branches.
3. **Disclosed reference**: a `references/` file behind a conditional pointer,
   loaded only when the pointer fires.

Branching decides the split: inline what every branch needs;
disclose what only some branches reach.
In-file reference that should have been disclosed buries the steps
and makes attending to them a coin flip.

Within a rung, co-locate: a concept's definition, rules,
and caveats under one heading, not scattered through the file.

## Completion criteria

Default to **no** `Done when:` on a step.
Most 4–6 step workflows need only 0–2 `Done when:` gates—never one per step.
Add `Done when:` only when a step is prone to premature completion,
requires an exhaustive sweep, or has a non-obvious success boundary;
omit it on obvious atomic actions (reading a file, editing a single field,
running one command whose failure already stops the step, or `git add`/`git commit`).

Two properties make a needed `Done when:` work:

- **Clarity**: the agent can tell done from not done from evidence.
  "Every call site listed with file and line", not "understanding reached".
- **Demand**: how much it requires.
  "Every modified model accounted for" forces a sweep
  where "produce a change list" does not. Demand also binds flat rule lists:
  "every rule applied" drives coverage of a rule set.

Keep vs delete:

- **Add `Done when:`**: after sweeping `git log <tag>..HEAD` into a changelog
  ("every commit in `<tag>..HEAD` inspected and every user-facing PR listed once"),
  or before staging across multiple checks ("`pnpm check` exits 0 and no unrelated
  files are modified").
- **Delete on sight**: `Done when: package.json is read` after "Read `package.json`",
  `Done when: <command> exits 0` after a plain single-command step,
  or `Done when: git commit exits 0` after "Commit the files".

These buy more the weaker the model:
a strong model intuits the done-ness a vague bound leaves unstated;
a weaker one holds the path only when it can check.
A criterion written for the floor tier is never relaxed
because the development model did not need it.

## Pointer wording

The pointer's wording, not its target,
decides whether and how reliably the agent reaches a reference.
A must-have reference behind a weak pointer is a variance bug:
sharpen the wording first, inline the material only if sharpening fails.
A reference loaded on every run (e.g., `"always read references/..."` or
`"on every run"`) has no condition, collapses progressive loading, and belongs
inline in `SKILL.md` instead.

## Decisions and guardrails

- **Two-mode decision guidance**: for procedural choices with a clear best
  practice, give one recommended default and reduce alternatives to a single
  sentence. For context-dependent diagnostic or multi-stack forks, state explicit
  selection criteria (`choose A when X; B when Y; ask when Z is unknown`)
  instead of forcing one arbitrary default.
- **Paired anti-prior guardrails**: when warning against an agent default prior
  or hazard, pair the prohibition with the exact positive replacement action,
  and keep `why` wherever judgment remains.
- **Consistent domain terms**: reuse the exact terms from the codebase and user
  prompts across the description and body rather than inventing niche vocabulary
  or relying on emphatic adjectives such as *relentless*; make `Done when:`
  checkable and exhaustive instead.

## Assets versus references

A reference is read to inform the agent's work and takes a load condition.
An asset is a fixed or stable-pattern payload with explicit caller placeholders
and expected value formats, copied or emitted without surrounding how-to-use prose;
it is linked where it is used and takes no read condition.
