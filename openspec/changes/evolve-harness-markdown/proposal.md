# Proposal

Issue: [#69](https://github.com/hoshiori-dev/harness.md/issues/69).

## Why

In practice, repositories already record their live operational harness in
`AGENTS.md` and on-demand `.agents/knowledge/` files. Keeping a separate
`HARNESS.md` "anchor document" in a repository blurs live authority with
portable design reports and pushes authors into a 13-heading English template
with order and title-count warnings even when a report is written in another
language or structured around specific topics.

At the same time, Harness Markdown documents must stay 100% compatible with
Agent Skills frontmatter and clearly separated from operational skills:
operational skills stay concise and agent-compressed (`<500` lines), while
Harness Markdown documents serve as free-form, on-demand engineering reports
that routine coding tasks never load.

## What Changes

Domains: `format`, `cli`, `skill`, `agent`, `site`. Clients touched:
`Claude Code`, `Codex`, `Antigravity`.

Entries changed (none added, none removed):
- Skills (15): `harness-md`, `harness-create`, `harness-improve`,
  `harness-distill`, `harness-adopt`, `harness-architecture`,
  `harness-md-clean`, `environment-building`, `knowledge-building`,
  `feedback-building`, `gates-building`, `authority-building`,
  `completion-building`, `entropy-building`, `project-skill-building`.
- Daily workflow skills unchanged (4): `spec-driven-development`,
  `openspec-workflow`, `spec-kit-workflow`, `lightweight-spec-workflow`.
- Agents (2, Claude Code only): `harness-reader`, `harness-verifier`.

End state:
- **BREAKING format change (`1.0.0`)**: The format evolves to
  **Harness Markdown** while specification version stays `1.0.0`.
  Existing conforming documents that carry `[HARNESS.md]` and
  `metadata.type: harness-design` do NOT stay conforming under the new rules;
  they trigger `marker-prefix` and `marker-type` until updated to
  `[Harness Markdown]` and `metadata.type: harness-markdown`. Documents that
  omit H1 titles or use custom, repeated, or differently ordered headings
  now conform with zero heading warnings.
- **100% Agent Skills frontmatter compatibility**: Frontmatter keeps the six
  Agent Skills keys (`name`, `description` <= 1024 chars starting with
  `[Harness Markdown]`, `license`, `compatibility`, flat string-to-string
  `metadata` with `type: harness-markdown`, and `allowed-tools` warning only).
  Guidance asks `description` to state scope and premises, on-demand triggers
  for harness design or audit, and explicit exclusion of routine coding tasks.
- **Free-form natural-language body**: The 13 recommended English H2
  headings, heading vocabulary recognition, order checks, duplicate-section
  warnings, and H1 title warnings are retired (`format/sections` is retired
  completely). Bodies and linked files use natural report prose in any language
  with no line limit.
- **Operational skills boundary preserved**: Every shipped skill (`skills/*`),
  project skill (`.agents/skills/*`), and user project operational skill keeps
  the `<500`-line / `<5000`-token compressed agent-facing discipline;
  `project-skill-building`'s `lint_skill.py` skips operational body-size
  warnings only for Harness Markdown documents.
- **Validator (`cli/lint`)**: Retains the 15 error codes (with `marker-prefix`
  requiring `[Harness Markdown]` and `marker-type` requiring
  `harness-markdown`) and 4 warning codes (`key-unknown`, `key-allowed-tools`,
  `link-missing`, `file-unreachable`); removes the 4 heading warning codes
  (`title-missing`, `title-multiple`, `section-duplicate`, `section-order`);
  and exits 2 when no path argument is passed.
- **Anchor role retired; `harness-decisions.md` upgraded**: The anchor-document concept
  is removed from the format, skills, agents, and site. In-repo harness
  intent lives in `AGENTS.md` plus on-demand `.agents/knowledge/harness-decisions.md`
  (recording conditions, key cross-layer decisions with rationale, and
  omissions).
- **Website (`site`)**: The home page and `/llms.txt` present Harness Markdown
  as free-form and Agent Skills-compatible without a 13-section outline or
  anchor-document role, and plugin docs match the updated workflows.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `format/document`: Retire anchor-document role, absorb free-form body,
  omission-reading, and no-example rules, and update `description` guidance.
- `format/frontmatter`: Update two-part type marker to `[Harness Markdown]`
  and `metadata.type: harness-markdown`.
- `format/sections`: Retired (all 10 requirements removed).
- `cli/lint`: Update marker errors, remove the 4 heading warnings, and exit 2
  when no path is passed.
- `skill` (catalog + 15 skills): Remove anchor-document rules, upgrade
  `harness-decisions.md` requirements, adopt Harness Markdown free-form reports, and
  exempt Harness Markdown bodies in `lint_skill.py` while keeping operational
  skills `<500` lines.
- `agent` (`harness-reader`, `harness-verifier`): Update markers, free-form
  reading, and verification rules without anchor-directory exemptions.
- `site`: Remove the 13-section outline on the home page and update `/llms.txt`
  and plugin documentation wording to Harness Markdown.

## Acceptance

**Becomes true:**

- `just spec-check` passes with `openspec/changes/evolve-harness-markdown/`
  having no `tasks.md` before `spec:approved`, and `format/sections` retired
  upon archive.
- `just check` passes across `spec/spec.md`, `spec/spec.zh.md`,
  `skills/harness-md/references/specification.md`, both validators and their
  unit tests, all shipped skills and agents, and `site/`.
- Both `scripts/lint_harness_md.ts` and
  `skills/harness-md/scripts/lint_harness_md.py` enforce the 15 error codes
  (with `[Harness Markdown]` and `harness-markdown`) and 4 warning codes
  (`key-unknown`, `key-allowed-tools`, `link-missing`, `file-unreachable`),
  report zero heading warnings, and exit 2 when called with no path.
- `skills/project-skill-building/scripts/lint_skill.py` skips operational
  body-size warnings for `[Harness Markdown]` + `metadata.type: harness-markdown`
  documents while keeping `<500`-line / `<5000`-token limits on operational
  skills.
- Clean-context behavioural tests pass for the changed skill scenarios, and
  `just clients-validate` confirms the plugin loads in Claude Code, Codex, and
  Antigravity.
- `just site-build` produces home pages and `/llms.txt` in English and Chinese
  with no 13-section heading outline and no anchor-document claim.

**Stays true:**

- Specification version remains `1.0.0`.
- All operational skills (`skills/*`, `.agents/skills/*`, and project
  operational skills generated by `project-skill-building`) remain concise and
  under 500 lines (`<5000` tokens).
- `skills/harness-md/references/specification.md` remains byte-identical to
  `spec/spec.md`, and `spec/spec.zh.md` mirrors `spec/spec.md` section for
  section.
- `just gen --check`, `just validate`, `just skills-check`, and `just
  harness-check` pass with zero errors.
- `site/` makes zero cross-origin requests at runtime and keeps `/spec.md`
  byte-identical to `spec/spec.md`.
