# Design

## Context

See `proposal.md` for why the hub moves.
The parts of this repository that know about the hub today:

- `hub/` itself, read at build time by the site's content collection
  and by `scripts/check_hub.ts` and `scripts/lint_harness_md.ts`;
- the site: the home page's search, `/hub/` and `/hub/<name>/` in both
  languages, the raw entry files under `/hub/<name>/`, `llms.txt`,
  and four components that nothing else uses
  (the search, the file tree, the agent prompt, the tag links);
- the harness: the `hub-check` recipe in `check-fast`, a CI job, the commit
  hook, a permission entry, a label, an issue form, a knowledge file,
  and rows in `AGENTS.md` and the design document;
- prose for people: both READMEs, `CONTRIBUTING.md`, and the plugin
  documentation pages, which link to entries and give a raw address.

No shipped skill names a path under `hub/`: they speak of "a hub" in general.
The format validator (`scripts/lib/harness_md.ts`) stays,
because it still validates this repository's own design document.

The other repository is built separately.
Its harness is in its first pull request;
its entries and its website follow in later ones.

## Goals / Non-Goals

**Goals**

- One pull request removes the hub from every place above,
  so that no check, page, or document is left pointing at a missing directory.
  Checked by `just check` and by the `git grep` in the proposal's acceptance.
- The site keeps working for what it still shows.
  Checked by `just site-check`, `just site-build`,
  and reading the built pages in both languages.
- The entries are not lost between the two repositories.
  Checked by the merge condition: the other repository holds them first.

**Non-Goals**

- Building or reviewing anything in `hoshiori-dev/harness.hub`.
- Redirects from the old `/hub/` addresses: GitHub Pages cannot issue them,
  and a page that only forwards would be a page of this site about the hub.
- Changing how the plugin is packaged or installed,
  or moving the specification or the site elsewhere.
- Search over the specification and the plugin documentation.

## Decisions

1. **The `hub` capability is retired, not emptied.**
   The delta removes all eleven requirements.
   A specification with no requirement does not pass strict validation,
   so the archive step also deletes `openspec/specs/hub/`
   and the `hub` entries in `openspec/config.yaml`,
   `.agents/knowledge/spec-workflow.md`, and `AGENTS.md`.
   Rejected: keeping one requirement that says "the hub is elsewhere",
   which would be a rule about nothing this repository does.

2. **The hub is linked, never embedded or fetched.**
   The navigation and the home page link to the hub's own site.
   Rejected: building the hub pages here from a checkout of the other
   repository. It would keep the features, but it would keep the coupling
   this change removes: a merged entry there would need a rebuild here,
   and this site's checks would again run on contributed text.

3. **The search is removed with the hub pages.**
   The search component queries only pages of type `hub`.
   Without entries it has nothing to find, so the component, the Pagefind
   build step, and the dependency go.
   Rejected: turning it into a search over the specification and the plugin
   documentation. That is a new feature for a site of one long page and a few
   short ones, and it can be proposed on its own.

4. **`scripts/lib/harness_md.ts` and `just harness-md-lint` stay.**
   They validate `.agents/knowledge/project-harness`.
   Only the default that walked `hub/` changes.
   The validator's unit tests are untouched.

5. **Site components used only by hub pages are deleted with their styles
   and strings**, and `DESIGN.md` drops their sections in the same change,
   as the keep-in-sync rule asks.
   A component another page still uses (the page actions menu, the language
   menu, the aside navigation) keeps its file and loses only its hub branch.

6. **Prose for people names the repository; the site names the site.**
   `README.md`, its mirror, and `CONTRIBUTING.md` link to
   `https://github.com/hoshiori-dev/harness.hub`,
   and give an entry's raw address under that repository's `skills/<name>/`.
   The site links to `https://hoshiori-dev.github.io/harness.hub/`.
   The "Contribute a hub entry" section of the README becomes two sentences
   that send the reader there.

7. **The label `area:hub` and the hub issue form are removed.**
   A report about the hub belongs in the other repository;
   the issue chooser gets a contact link to it.
   The label is deleted from `.github/labels.json`;
   the sync workflow never deletes a label on GitHub,
   so removing it there is a step for the maintainer.

No client-specific file changes: nothing under a `com.*` directory is touched
and `just gen` produces no difference.

## Risks / Trade-offs

- [The hub link leads nowhere if this merges first] → the merge condition in
  the proposal; the pull request stays a draft or unmerged until then,
  and its description says so.
- [An entry changes here after it was copied there] → `hub/` is frozen from
  the day this change is approved: no entry pull request is merged here.
- [Readers lose the raw entry addresses the site published] → accepted;
  nothing has been released, and the README gives the new address form.
- [The other repository's validator differs from this one] → it is a separate
  implementation of the same specification; the three entries pass both today.
  Agreement over time is that repository's concern, as for any outside hub.
- [The home page loses its main function] → it becomes a plain entry page;
  whether it needs more is a question of site copy, decided outside this change.

## Migration Plan

1. In `hoshiori-dev/harness.hub`: the entries and the README with the entry
   rules, then the website. Not part of this change.
2. Here, after approval: remove and rewrite as the tasks will list,
   with `just check` green after each task.
3. Review, then archive on the branch; the archive deletes the retired
   capability's directory.
4. The maintainer merges once step 1 is live,
   then deletes the `area:hub` label on GitHub.

Rollback is a revert of the squash commit: `hub/` and the site return as they
were, and the copy in the other repository is unaffected.

## Open Questions

None that changes the specifications or the approach.
