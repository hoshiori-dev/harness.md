Read this when {{SITUATION}}. <!-- # CONFIGURE: {{SITUATION}}: worded exactly as this file's routing row in AGENTS.md, e.g. "checking or changing the harness itself, or a premise in the entrypoint no longer holds". -->

# Harness Decisions

Settled on {{DATE}}. <!-- # CONFIGURE: {{DATE}}: the absolute date the conditions and decisions were settled (YYYY-MM-DD). -->

## Conditions

| Condition | Value | How it was settled |
|---|---|---|
| {{CONDITION}} | {{VALUE}} | {{SOURCE}} | <!-- # CONFIGURE: one row per settled condition (observed or answered) plus stated goal when the conditions interview was skipped (noting project-management conditions were skipped, fabricating none); {{VALUE}}: in general words, with no person's name, employer, or client; {{SOURCE}}: "observed" with where it was seen, "inferred, not corrected", or "answered". -->

## Key Cross-Layer Decisions

- **{{DECISION}}**: {{CHOICE}}. **Why**: {{RATIONALE}}. <!-- # CONFIGURE: one bullet per key cross-layer decision (such as single root AGENTS.md without CLAUDE.md, shared skills layout, task-runner or CI architecture, or scope limits) with its choice and rationale; keep only decisions that span layers or explain non-obvious harness structure. -->

## Left out on purpose

- {{ABSENT}}: {{REASON}}. Decide again when {{EVENT}}. <!-- # CONFIGURE: one line per layer the handover lists as left out, in plain words, as the entrypoint words it; write "Nothing." when none was left out. -->

## Source of truth

The entrypoint's premises and this file stay in step; when the project's situation or cross-layer design changes, both change in the same edit, made after the user agrees to it.
