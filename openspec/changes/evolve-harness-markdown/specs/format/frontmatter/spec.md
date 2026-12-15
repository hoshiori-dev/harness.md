## MODIFIED Requirements

### Requirement: Type marker
Every Harness Markdown document SHALL carry a type marker in two halves, both
required: its `description` SHALL start with the exact text
`[Harness Markdown]`, and `metadata.type` SHALL be the string
`harness-markdown`. A validator SHALL report an error for each half that is
missing, naming that half. The text after the prefix is the author's own
wording, and a validator SHALL NOT report anything about its wording.

#### Scenario: Both halves present
- **WHEN** `description` is `"[Harness Markdown] Harness design of a payments service. Use when designing or auditing its harness; not for routine coding tasks."` and `metadata.type` is `harness-markdown`
- **THEN** a validator reports nothing about the marker

#### Scenario: Prefix absent
- **WHEN** `metadata.type` is `harness-markdown` and `description` starts with other text, with `[harness markdown]`, with `[HARNESS.md]`, or has the marker later in the sentence
- **THEN** a validator reports an error about the description prefix and none about `metadata.type`

#### Scenario: Type absent or different
- **WHEN** `description` starts with `[Harness Markdown]` and `metadata` is absent, has no `type`, or has a `type` of `Harness-Markdown`, `harness-design`, or `skill`
- **THEN** a validator reports an error about `metadata.type` and none about the description prefix

#### Scenario: Neither half present
- **WHEN** an ordinary Agent Skill with neither half is given to a validator
- **THEN** the validator reports two errors, one for each half

#### Scenario: Prefix written without quotes
- **WHEN** the line reads `description: [Harness Markdown] A design`, which YAML does not read as a string
- **THEN** a validator reports an error, and the document does not conform

#### Scenario: Description that is not behaviour-first
- **WHEN** the text after the prefix describes the project and names no situation in which to load the document
- **THEN** a validator reports nothing
