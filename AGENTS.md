# harness.md

Home of the `HARNESS.md` format (an Agent Skill directory recording a harness design),
the website, and `harness-md`, an Agent Plugins v1.0.0 plugin at the repository root.
Harness conditions and cross-layer decisions live in `.agents/knowledge/harness-decisions.md`:
open it only when checking or changing the harness, or when a premise moves.

## Always

- English is authoritative; Chinese mirrors (`README.zh.md`, `spec/spec.zh.md`,
  site `/zh/` pages) update in the same change. Talk in the user's language.
- Format, shipped skill, agent, or site-behaviour changes start as an OpenSpec
  change and wait for `spec:approved`; harness, scripts, CI, docs, and site
  styling or copy go straight to a pull request.
- Never hand-edit generated files: `.claude-plugin/*`,
  `.agents/plugins/marketplace.json` (`just gen`), and
  `.agents/skills/openspec-*/` (`openspec init --tools agents --force`).
- Never weaken a check, hook, workflow, or permission to make a change pass;
  propose that change in its own pull request.
- Commits: Conventional Commits, lowercase imperative subject of at most 50
  characters, no AI or tool attribution. One commit per verified task;
  drafts are squashed before a push and never reach the remote.
- Your own task runs to a ready pull request without asking; spec work
  waits for `spec:approved`; other outward actions are pending decisions.
- Nothing secret or private enters the repository, an issue, or a pull
  request: `just publish-check` before every push and every `gh` write.
- Prose for people (specification, READMEs, site copy) uses `human-writing`;
  text for agents follows `.agents/knowledge/skill-quality.md`.
- Break Markdown lines at punctuation, never inside a word or by width alone.
- No filled-in example `HARNESS.md` in the specification or a skill asset.
- Report only what you ran: never call a check passed, a page good-looking,
  or a skill working in a client without having verified it.

## Project Map

```text
spec/spec.md  spec/spec.zh.md  <- the format, prose
plugin.json  skills/<name>/    <- the plugin and its skills (scripts: Python + uv)
com.anthropic.claude-code/     <- Claude Code's hand-written agent files
.claude-plugin/  .agents/plugins/  <- generated client manifests
openspec/specs/<domain>/       <- long-lived specs: format, cli, skill, agent, site
scripts/  scripts/lib/         <- management code (TypeScript on Node) and tests
site/  DESIGN.md               <- the website (Astro; own pnpm package) and its visual design
.agents/knowledge/  .agents/skills/  <- knowledge files; project skills (.claude/skills links)
```

## When To Read What

| Situation | Read |
|---|---|
| Adding, changing, or removing a shipped skill or an agent | the `plugin-development` skill, then `.agents/knowledge/plugin-architecture.md` |
| Writing or editing any file under `skills/`; a skill misbehaves | `.agents/knowledge/skill-quality.md` |
| Editing a `<!-- shared:… -->` block in a skill | `.agents/knowledge/shared-blocks.md` |
| Changing the format, the prose specification, or a validator | `.agents/knowledge/format-changes.md` |
| Editing `site/` or its workflow | `.agents/knowledge/site.md`; `DESIGN.md` before anything visual |
| A client does not load something; touching a wiring or generated file | `.agents/knowledge/client-matrix.md` |
| A client or OpenSpec was upgraded; removing a workaround | `.agents/knowledge/compatibility-watch.md` |
| Proposing, implementing, or archiving an OpenSpec change | `.agents/knowledge/spec-workflow.md`, then the `openspec-*` skills |
| Taking an issue, opening or finishing a pull request, any `gh` write | the `github-project-workflow` skill, `.agents/knowledge/github-workflow.md` |
| A check is red; adding or renaming a recipe or CI job | `.agents/knowledge/github/checks.md` |
| Branching, committing, squashing, pushing, tags | `.agents/knowledge/git-workflow.md` |
| Before any issue, push, comment, label, release; an action was refused | `.agents/knowledge/agent-authority.md` |
| Before reading or changing a remote setting | `.agents/knowledge/github/platform-settings.md` |
| Reviewing a change, briefing a reviewer, triaging findings | `.agents/knowledge/review.md` |
| Editing this file, a knowledge file, or a check; adding a client; every tenth merged pull request | `.agents/knowledge/maintenance.md` |
| Checking or changing the harness, or when a premise below no longer holds | `.agents/knowledge/harness-decisions.md` |

## Premises

Single-maintainer public repository (`hoshiori-dev/harness.md`);
Claude Code, Codex, and Antigravity down to Sonnet/Terra/Flash tiers;
dev container isolation; spec-anchored on shipped format, skills, and site.
If a premise moves, say so once without editing harness files (`.agents/knowledge/harness-decisions.md`).

## Development Environment

Work in `.devcontainer/` (node, pnpm, uv, just, pre-commit, betterleaks,
openspec, `gh`, and client CLIs with the person's login; never store credentials).

## Validation

| Check | Command |
|---|---|
| Everything CI runs, except the version gate | `just check` |
| The fast subset (no openspec, site build, or secret scan) | `just check-fast` |
| Format, lint, types; unit tests | `just lint`; `just test` |
| Generated client files are current | `just gen --check` (regenerate: `just gen`) |
| Plugin layout, wiring, one spec per shipped entry | `just validate` |
| Plugin version is valid SemVer and did not decrease | `just version-check` |
| Skill rules: budgets, layers, steps, shared blocks, links, spec copy | `just skills-check` |
| Harness links, recipes, budget, symlinks, mirrors | `just harness-check` |
| Validate a `HARNESS.md` directory | `just harness-md-lint <path>` |
| Specs strict; no unarchived change (merge gate) | `just spec-check`; `just spec-archived` |
| Site checks and static build | `just site-check`; `just site-build` |
| Plugin loads in the real clients (local only) | `just clients-validate` |
| Text or commits about to be published hold no secret or personal data | `just publish-check <file>`; `just publish-check --commits <range>` |

## Workflow

Issue → `gh issue develop` branch → draft PR (OpenSpec change if any) → `spec:approved` →
task commits (`just check` green) → behavioural tests (skills) → independent review →
ready → maintainer review → archive → squash-merge → version-bump PR auto-releases.

## Keep In Sync

<!-- harness: keep-in-sync -->
| When this changes | Update |
|---|---|
| `plugin.json` or an agent file | `just gen`; commit the generated files |
| A skill or an agent is added, renamed, or removed | its spec under `openspec/specs/`, both README skill tables, the site's plugin pages, `just gen` |
| A shared block's canon | every skill using that id, same change |
| `spec/spec.md` | `spec/spec.zh.md`, `skills/harness-md/references/specification.md`, the format specs |
| A validator rule | the other validator, the unit tests of both, `openspec/specs/cli/lint/spec.md` |
| A `justfile` recipe or CI job | the Validation table above, `.agents/knowledge/github/checks.md` |
| `README.md` | `README.zh.md`, same change |
| The site's colours, type, spacing, or components | `DESIGN.md`, same change |
| A client's loading behaviour | `.agents/knowledge/client-matrix.md` and the watch list |
| Harness intent, conditions, or key decisions | `.agents/knowledge/harness-decisions.md`, same pull request |
