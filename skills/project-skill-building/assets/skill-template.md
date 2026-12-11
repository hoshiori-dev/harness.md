---
name: skill-name
description: >
  <Consistent domain term first, third person: what this skill makes
  predictable, in one clause.> Use when <concrete artifact, object, or
  symptom trigger>; when <indirect phrasing>; when <observed agent failure or
  lifecycle event>. Not for <sibling skill or adjacent task, and where it
  belongs instead>.
license: <the project's licence identifier, or omit the line>
# compatibility: <only when the skill ships scripts, e.g. "Scripts need Python 3.10+; uv optional.">
---

# <Skill Title>

<One paragraph: the unit of work this skill covers and what the agent would
get wrong without it.>

## Rules on every step

- <A rule every branch needs, stated once here and nowhere else.>

## Workflow
<!-- Or replace with `## Route by task` dispatch for multi-branch skills, or a flat rule checklist. -->

1. <Atomic setup or read action, imperative, with the input it reads; omit Done when.>
2. <Sweep or thoroughness-critical action prone to stopping early.>
   Done when: <observable, exhaustive criterion; e.g. "every call site listed with file and line">.
   Read `references/<topic>.md` when <the precise condition only some runs
   meet>. <!-- Use a relative Markdown link when adding a reference. -->
3. <Final verification or commit action; add Done when only if a non-obvious gate applies.>

## Gotchas

- <A non-obvious fact the agent would get wrong by reasonable assumption.>
