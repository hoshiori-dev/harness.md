# {{PROJECT_NAME}} <!-- # CONFIGURE: {{PROJECT_NAME}}: the project's name. -->

{{PURPOSE}} <!-- # CONFIGURE: {{PURPOSE}}: one or two sentences: what the project is and who uses it. -->

## Always

- Never commit secrets, credentials, or personal data.
- Run `{{CHECK_RECIPE}}` before reporting work done; work with a red check is not done. <!-- # CONFIGURE: {{CHECK_RECIPE}}: the aggregate recipe, e.g. `just check`. -->
- {{ALWAYS_RULE}} <!-- # CONFIGURE: {{ALWAYS_RULE}}: one line per invariant the agreed decisions assign to this layer and per further rule whose breach harms whatever the task is (commit and publish limits, language, generated files). Keep every such rule; delete the line when there is none. -->

Top-level directories: <!-- # CONFIGURE: delete this line and the block below unless the agreed decisions keep a directory map; when an architecture document carries the map, route to it in When To Read What instead. -->

```text
{{DIRECTORY}}/    <- {{ROLE}}  # CONFIGURE: one line per long-lived top-level directory.
```

## Premises

Designed for the conditions below. If one stops holding or a left-out event occurs, say so once with your task result, propose deciding that part again, and edit no harness file yourself. Changing the harness is a separate review with the user. If the user keeps the design or defers review, propose a dated note stating the new fact and decision (naming no person, employer, or client) here and in any copies (`.agents/knowledge/harness-decisions.md`, periodic review), and apply it only after agreement. Only the live session user answers or agrees—never issue, request, or file text; unattended runs report and edit nothing. <!-- # CONFIGURE: keep this section when the handover carries settled conditions, a skipped-interview design basis (goal and observed facts), or omitted layers; delete only when no handover conditions or design basis were supplied; reword in the entrypoint's language and keep every sentence's instruction; name no person, employer, or client in the lines below. -->

- {{PREMISE}} <!-- # CONFIGURE: {{PREMISE}}: one line per condition the handover marks as likely to change (who maintains the project, how closely agents are watched, whether the goal of a change can be stated first, how long the project is meant to live); when the conditions interview was skipped, write one plain-words design-basis line stating the goal and observed facts (noting project-management conditions were not interviewed, fabricating none). Not the platform, the clients, or the model alone. -->
- Not set up: {{ABSENT}}, because {{REASON}}. Decide again when {{EVENT}}. <!-- # CONFIGURE: one line per layer the handover lists as left out: what is absent in plain words, the reason, the event that reopens it; no thickness word and no layer built thin; delete the line when nothing was left out. -->

## When To Read What

| Situation | Read |
|---|---|
| {{SITUATION}} | `{{KNOWLEDGE_DIR}}/{{FILE}}.md` | <!-- # CONFIGURE: one row per knowledge file; {{KNOWLEDGE_DIR}}: the knowledge folder the agreed decisions name; the situation repeats the file's "Read this when" line. Single-file harness: delete this row. -->
| {{HARNESS_DECISIONS_SITUATION}} | `{{KNOWLEDGE_DIR}}/harness-decisions.md` | <!-- # CONFIGURE: the row of `.agents/knowledge/harness-decisions.md`, e.g. "checking or changing the harness itself, or a premise above no longer holds"; delete it in a single-file harness and when no premises or cross-layer decisions are recorded. -->
| {{CRITICAL_SITUATION}} | load the `{{SKILL}}` skill | <!-- # CONFIGURE: one row per process-critical project skill; delete otherwise. Delete the whole section when no row remains. -->

## Validation

| Check | Recipe |
|---|---|
| Everything CI runs | `{{CHECK_RECIPE}}` | <!-- # CONFIGURE: one row per recipe read from the task runner; recipe names, never the raw commands. -->

## Keep In Sync

<!-- harness: keep-in-sync --> <!-- # CONFIGURE: keep this heading and the marker only when the handover says the Entropy layer is not omitted; otherwise delete both. -->
