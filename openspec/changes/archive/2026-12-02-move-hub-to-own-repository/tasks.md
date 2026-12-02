# Tasks

## 1. Hub removal, validator default, and site

- [x] 1.1 Update `scripts/lint_harness_md.ts` and `scripts/lint_harness_md_test.ts`
  so the no-path default checks `.agents/knowledge/project-harness` alone,
  and update the usage text.
  Verify: `just harness-md-lint --strict` reports one directory (`0` errors, `0` warnings),
  and `just test` passes.
- [x] 1.2 Remove `hub/`, `scripts/check_hub.ts` (and any test),
  `.github/ISSUE_TEMPLATE/hub-entry.yml`, `.agents/knowledge/hub.md`,
  and `area:hub` from `.github/labels.json`;
  update `.github/ISSUE_TEMPLATE/config.yml`, `.github/workflows/checks.yml`,
  `.github/workflows/site.yml`, `.claude/settings.json`, `justfile`,
  and `scripts/dist_test.ts` if referencing `hub/`.
  Verify: `git ls-files hub scripts/check_hub.ts` is empty,
  `just --list` has no `hub-check`, and `just check-fast` passes.
- [x] 1.3 Remove hub pages, unused components (`AgentPrompt.astro`,
  `FileTree.astro`, `HubSearch.astro`), `site/src/lib/hub.ts`,
  and the `pagefind` dependency from `site/`; update `pnpm-lock.yaml`,
  the home page, navigation, `llms.txt`, `without-plugin.md` in both languages,
  `global.css`, and `DESIGN.md` to link to `https://hoshiori-dev.github.io/harness.hub/`
  and remove search.
  Verify: `just site-check` and `just site-build` pass,
  `site/dist/hub/` and `site/dist/pagefind/` do not exist,
  and built `index.html`, `zh/index.html`, and `llms.txt` match the `site` delta scenarios.

## 2. Harness and prose

- [x] 2.1 Update `.agents/knowledge/project-harness/SKILL.md`, `AGENTS.md`,
  and the affected `.agents/knowledge/` files and
  `.agents/skills/github-project-workflow/SKILL.md`
  so the harness reflects the hub's removal,
  keeping `openspec/specs/hub/` references only where `just harness-check`
  requires them until archive.
  Verify: `just harness-md-lint --strict` and `just harness-check` pass.
- [x] 2.2 Update `README.md`, `README.zh.md` (preserving heading parity),
  and `CONTRIBUTING.md` using `human-writing` to point to
  `https://github.com/hoshiori-dev/harness.hub` and `skills/<name>/SKILL.md`.
  Verify: `just harness-check` passes, and no repository `hub/` path remains
  outside `openspec/changes/` and `openspec/specs/hub/`.

## 3. Acceptance

- [x] 3.1 Run `just gen --check`, `just skills-check`, and `just check`.
  Verify: all three exit `0`, and
  `git diff origin/main -- spec/ skills/ com.anthropic.claude-code/ .claude-plugin/ .agents/plugins/`
  is empty.
- [x] 3.2 Run `just clients-validate`.
  Verify: all installed clients load the plugin cleanly,
  and the result is recorded in the pull request.
