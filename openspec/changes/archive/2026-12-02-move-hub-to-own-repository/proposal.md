# Proposal

Issue: [#45](https://github.com/hoshiori-dev/harness.md/issues/45).

## Why

This repository is four things at once: the plugin, whose package root is the
repository root; the format specification; the website; and the hub of
ready-to-use designs.
The hub does not fit with the other three.

Hub entries are text that outside contributors send.
They are reviewed by the hub's own rules and need no approved specification,
while the format and the plugin change only through one.
The two kinds of change share one set of checks, labels, and review rules,
although they are admitted by different people's judgement
and move at different speeds.

Every entry is also a `SKILL.md` inside the plugin's own repository.
The three supported clients do not list those files as skills,
but an entry is a skill by its form,
and the natural home of skills is a repository whose `skills/` holds nothing else,
which any skill installer understands.
Here that directory belongs to the plugin.

The specification already describes a hub as an outside platform
that agrees on its own `metadata` keys.
The official hub should be the first one that works that way.

Now is the cheapest time: nothing has been released,
there are three entries, and no published address has readers to break.

## What Changes

Domains: `hub`, `site`, `cli`. No shipped skill or agent is added, changed,
or removed, so no client is touched.

- **BREAKING** The hub leaves this repository.
  `hub/` and its three entries (`exploratory-prototype`,
  `production-engineering`, `solo-open-source-library`), `hub/README.md`
  and its Chinese mirror, the hub check, and the hub issue form are removed.
  The entries and the entry rules live in `hoshiori-dev/harness.hub`,
  where an entry is a directory `skills/<name>/`.
- The `hub` capability is retired: this repository states no rule
  about hub entries any more.
- **BREAKING** The website no longer shows, searches, or publishes hub entries.
  Every address under `/hub/` stops existing,
  including the raw `SKILL.md` addresses the agent prompt gave out.
  The home page becomes an introduction with links to the specification,
  the hub's own site, and the plugin documentation;
  the navigation's hub link leads to that site.
  The site has no search any more.
- `/llms.txt` lists the specification and the plugin documentation,
  and names the hub's own site instead of listing entries.
- `just harness-md-lint` with no path validates this repository's own design
  document only.
- The READMEs, the contribution guide, the plugin documentation pages,
  and the harness files name `hoshiori-dev/harness.hub` wherever they named
  `hub/`, and stop describing how an entry is contributed here.

The format, both validators' findings, and every shipped skill are unchanged.
A document that conformed before conforms after.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `hub`: every requirement is removed; the capability is retired.
- `site`: the hub pages, the entry search, the published entry files,
  and the agent prompt are removed; the home page and the navigation
  lead to the hub's own site; `/llms.txt` lists no entry.
- `cli/lint`: what `just harness-md-lint` validates when given no path.

## Impact

- Removed: `hub/`, `openspec/specs/hub/`, `scripts/check_hub.ts` and its test,
  the `hub-check` recipe and its place in `check-fast`, CI, the permission
  file, and the commit hook, `.github/ISSUE_TEMPLATE/hub-entry.yml`,
  the `area:hub` label, `.agents/knowledge/hub.md`.
- Website: the hub pages, the search component, the entry file tree,
  the agent prompt, and the Pagefind index; `DESIGN.md` loses the components
  that only those pages used.
- Changed prose: `README.md`, `README.zh.md`, `CONTRIBUTING.md`,
  the site's plugin documentation in both languages, `AGENTS.md`,
  `.agents/knowledge/` (site, review, client matrix, checks, workflow files),
  `.agents/knowledge/project-harness/SKILL.md`, `openspec/config.yaml`.
- Other repository: `hoshiori-dev/harness.hub` has to hold the three entries
  and serve its website before this change is merged.
  That work is done there, under that repository's own rules.
- The plugin's release archive is unchanged: it never contained `hub/`.

## Acceptance

**Becomes true:**

- `git ls-files hub openspec/specs/hub scripts/check_hub.ts` prints nothing,
  and `just --list` shows no `hub-check` recipe.
- `just check` passes.
- `just site-build` produces no file under `site/dist/hub/` and no
  `site/dist/pagefind/`; the scenarios of the `site` delta hold on the built
  pages in both languages.
- `just harness-md-lint` with no path reports on
  `.agents/knowledge/project-harness` alone.
- `git grep -n -E "(^|[^.a-z])hub/" -- . ':!openspec/changes'` finds no path
  into a `hub/` directory of this repository.
- Every link to the hub in the READMEs, the contribution guide, and the built
  site leads to `hoshiori-dev/harness.hub` or to
  `https://hoshiori-dev.github.io/harness.hub/`.

**Stays true:**

- The format specification, its Chinese mirror, the copy inside the format
  skill, and both validators are byte-identical to `main`.
- Every file under `skills/` and `com.anthropic.claude-code/` and every
  generated client file is byte-identical to `main`;
  `just gen --check`, `just validate`, and `just skills-check` pass.
- The specification page, the plugin documentation pages, their Markdown
  versions, the language switch, and the page menus behave as the unchanged
  requirements of the `site` capability say.
- The site makes no request to another origin at runtime:
  the hub is reached by a link the reader follows, never by a fetch.
- This change is not merged before `hoshiori-dev/harness.hub` holds the three
  entries and its website answers at
  `https://hoshiori-dev.github.io/harness.hub/`.
