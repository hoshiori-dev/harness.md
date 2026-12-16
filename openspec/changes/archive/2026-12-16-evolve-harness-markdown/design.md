# Design

## Context

The repository maintains the `HARNESS.md` format across three forms
(`openspec/specs/format/`, `spec/spec.md` + `spec/spec.zh.md`, and the two
validators under `scripts/lib/harness_md.ts` and
`skills/harness-md/scripts/lint_harness_md.py`), alongside 19 shipped skills,
2 Claude Code agents, and the Astro static site (`site/`).

Stage 1 already migrates this repository's own harness off
`.agents/knowledge/project-harness/SKILL.md` onto `AGENTS.md` and
`.agents/knowledge/harness-decisions.md`. This Stage 2 change aligns the format
specification, validators, shipped skills, agents, and website with Harness
Markdown and retires the `format/sections` capability.

## Goals / Non-Goals

**Goals**

- Evolve the format to Harness Markdown (`[Harness Markdown]` +
  `metadata.type: harness-markdown`) at specification version `1.0.0` while
  keeping 100% Agent Skills frontmatter compatibility.
  Checked by `just test` across both validator suites and `just check`.
- Retire the 13 recommended H2 sections, heading order/duplicate checks, and
  H1 count warnings across specs, prose, validators, skills, and site.
  Checked by `just spec-check`, `just test`, and `just site-build`.
- Keep all operational skills (`skills/*`, `.agents/skills/*`, and user project
  skills) strictly under 500 lines and compressed for agents while letting
  Harness Markdown adopt free-form, unlimited-length report prose.
  Checked by `just skills-check` and `just harness-check`, while leaving
  `project-skill-building` and its `lint_skill.py` untouched.
- Retire all anchor-document creation, lookup, audit, and write-back paths in
  the plugin, replacing in-repo harness intent with `AGENTS.md` +
  `.agents/knowledge/harness-decisions.md` (conditions, key cross-layer decisions with
  rationale, and omissions).
  Checked by clean-context behavioural scenarios of `skill/*` and `agent/*`.

**Non-Goals**

- Bumping the specification version beyond `1.0.0` or changing `plugin.json`
  release version (releases happen in a dedicated version-bump PR).
- Adding new top-level frontmatter keys or relaxing Agent Skills `name`,
  `description`, `compatibility`, or flat-string `metadata` rules.
- Modifying the five daily skills (`project-skill-building`,
  `spec-driven-development`, `openspec-workflow`, `spec-kit-workflow`,
  `lightweight-spec-workflow`) or coupling `lint_skill.py` to Harness Markdown.
- Changing external sibling repositories (`harness.hub`,
  `prototype-driven-development`, `pro-designer`), which adapt after Stage 2
  merges.

## Decisions

1. **Retire `format/sections` rather than keeping an empty shell.**
   All 10 requirements of `openspec/specs/format/sections/spec.md` are removed;
   the three surviving format rules (free-form natural-language body, careful
   reading of omissions, prose guidance without worked examples) move into
   `format/document`, and `.openspec.yaml` sets `retire_capabilities: true` so
   archiving deletes `openspec/specs/format/sections/`.
   Rejected: keeping a one-requirement `format/sections` saying "no section is
   required", which duplicates `format/document` and adds a redundant spec file.

2. **Keep specification version at `1.0.0` with a hard marker break.**
   Changing `[HARNESS.md]` / `harness-design` to `[Harness Markdown]` /
   `harness-markdown` makes the type marker self-explanatory without lookup.
   Because nothing has been published past `0.1.0` pre-release and Stage 3
   migrates the official hub in lockstep, the format specification stays
   `1.0.0` rather than incrementing to `2.0.0`.
   Rejected: accepting both old and new markers as valid, which would keep
   legacy terminology alive in new documents and split tooling behaviour.

3. **Require an explicit path in both validators (exit 2 on empty args).**
   Once `.agents/knowledge/project-harness/` is gone, `scripts/lint_harness_md.ts`
   has no default in-repo document, and silently linting `.` in
   `lint_harness_md.py` risks validating an unrelated `SKILL.md` in the
   working directory. Both validators require at least one path and exit 2 when
   none is supplied.
   Rejected: falling back to cwd in Python while failing in TypeScript, which
   would cause the two implementations of `cli/lint` to diverge.

4. **Keep `project-skill-building` and `lint_skill.py` uncoupled from Harness Markdown.**
   Harness Markdown is a standalone harness-design document format compatible
   with the Agent Skills directory and frontmatter hard rules—not an operational
   project skill—so `project-skill-building` and its `lint_skill.py` lint
   operational project skills only and stay untouched (while `lint_harness_md.py`
   validates Harness Markdown, and ordinary skill linters warning on a long
   Harness Markdown directory placed inside `.agents/skills/` is an expected cost
   stated upfront).
   Rejected: adding `[Harness Markdown]` + `metadata.type: harness-markdown`
   body-size exemptions into `project-skill-building` and `lint_skill.py`.

5. **Retire the `SECTIONS` constant and home-page outline together.**
   `scripts/lib/harness_md.ts`, `skills/harness-md/scripts/lint_harness_md.py`,
   `site/src/i18n/ui.ts`, and `site/src/pages/[...lang]/index.astro` drop
   `SECTIONS` and the 13-heading outline, while `scripts/lib/layers.ts` keeps
   `LAYERS` (`Environment`, `Knowledge`, `Feedback`, `Gates`, `Authority`,
   `Completion`, `Entropy`) exclusively for routing the seven `-building`
   skills inside the plugin.
   Rejected: leaving `SECTIONS` in the site home page as "examples", which
   would contradict the format's language-natural, free-form report design.

## Affected Implementation Files

- **Prose specification**: `spec/spec.md`, `spec/spec.zh.md`, and byte-identical
  copy `skills/harness-md/references/specification.md`.
- **Validators & tests**: `scripts/lib/harness_md.ts`,
  `scripts/lib/harness_md_test.ts`, `scripts/lint_harness_md.ts`,
  `scripts/lint_harness_md_test.ts`,
  `skills/harness-md/scripts/lint_harness_md.py`,
  `skills/harness-md/scripts/lint_harness_md_test.py`.
- **Shared skill blocks & scripts**: `.agents/knowledge/shared-blocks.md`,
  `.agents/knowledge/plugin-architecture.md`, `.agents/knowledge/skill-quality.md`,
  `scripts/check_skills.ts` (and tests) where `HARNESS.md` / anchor wording or
  marker constants appear.
- **Shipped skills**: `skills/harness-md/` (`SKILL.md`, `references/writing.md`,
  `assets/SKILL.skeleton.md`), `skills/harness-create/`, `skills/harness-improve/`,
  `skills/harness-distill/`, `skills/harness-adopt/`, `skills/harness-architecture/`,
  `skills/harness-md-clean/`, and all 7 `skills/*-building/`.
- **Client-specific & generated files**:
  - Hand-written under `com.anthropic.claude-code/`:
    `com.anthropic.claude-code/agents/harness-reader.md` and
    `com.anthropic.claude-code/agents/harness-verifier.md`.
  - Codex (`com.openai`) and Antigravity (`com.google.antigravity`) have no
    `com.*` directory and no agent files.
  - Generated by `just gen` (never hand-edited): `.claude-plugin/plugin.json`,
    `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json`
    (when `plugin.json` or agent frontmatter changes).
- **Website & documentation**: `site/src/pages/[...lang]/index.astro`,
  `site/src/i18n/ui.ts`, `site/src/lib/pagemd.ts`,
  `site/src/content/docs/{en,zh}/{index,skills,without-plugin,workflows}.md`,
  `README.md`, `README.zh.md`, and `DESIGN.md` if layout components on the
  home page change.

## Risks / Trade-offs

- **Marker break in downstream repos**: existing Harness Markdown files using
  `[HARNESS.md]` / `harness-design` fail `just harness-md-lint` after Stage 2
  merges until Stage 3 updates `harness.hub`. Mitigation: coordinate Stage 3
  immediately after Stage 2 lands.
- **Trigger overlap in skills directories**: placing a Harness Markdown
  document inside a skills directory exposes its `description` in every
  session. Mitigation: `description` guidance explicitly requires an on-demand
  harness trigger and routine-coding exclusion clause.

## Migration Notes

Implementation begins only after `spec:approved` is added to the draft pull
request for #69. At archive time (`openspec-archive-change`), the retired
`openspec/specs/format/sections/` directory and its `openspec/config.yaml` /
`.agents/knowledge/` references are removed together with the archive commit.
