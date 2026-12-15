Read this when checking or changing the harness itself,
or when a premise in `AGENTS.md` no longer holds.

This harness serves the single maintainer of `hoshiori-dev/harness.md`,
coding agents working task by task (Claude Code, Codex, Antigravity),
and outside contributors whose agents arrive unfamiliar with the repository.

## Project conditions

- **Cost of a wrong change: medium.**
  No production service runs here and no user data is held,
  but `spec/spec.md` and the validators copy into other projects,
  and a broken skill misleads every agent that loads it.
- **Horizon: long.** The `1.0.0` format specification is meant to evolve over years.
- **Maintainer and contributors:** one maintainer reviews and merges;
  outside contributors open issues and pull requests with their own agents.
- **Unattended execution: checkpointed.**
  An agent runs one task to a review-ready pull request without mid-task prompts;
  no agent triggers unattended without a person starting it.
- **Trust boundaries across products:**
  shipped skills run locally on a user's machine;
  deposited assets (`skills/*/assets/`) run inside unknown target repositories;
  GitHub workflows handle untrusted input from any fork issue or pull request;
  the website (`site/`) is a static build of repository text.
- **Hosting:** public GitHub repository `hoshiori-dev/harness.md`;
  Pages deploys `site/` from `main`.
- **Clients and model floor:** Claude Code, Codex, and Antigravity.
  Rules and skills target the current Sonnet, Terra, and Flash tiers,
  so instructions stay concrete without over-choreographing stronger models.
- **Languages:** English is authoritative everywhere;
  Chinese mirrors (`README.zh.md`, `spec/spec.zh.md`, site `/zh/` pages)
  update in the same change.
- **Toolchain:** `.devcontainer/` (Node, pnpm, `uv`, `just`, `pre-commit`,
  betterleaks, OpenSpec, `gh`, client CLIs) and Agent Plugins `1.0.0`.

## Key decisions and rationale

- **Single `AGENTS.md` entrypoint (`<= 120` lines), no `CLAUDE.md`.**
  *Why:* Claude Code reads `AGENTS.md` natively when `CLAUDE.md` is absent,
  preventing dual-entrypoint drift. Keeping only always-on rules, routing,
  validation commands, and `Keep In Sync` in `AGENTS.md` prevents context bloat;
  task-specific rules live in `.agents/knowledge/` and `.agents/skills/`.
- **Container and token scope as the real boundary; no `"ask"` permission rules.**
  *Why:* An agent that executes code can bypass client deny lists,
  and `"ask"` prompts exhaust reviewers without adding real security.
  `.claude/settings.json` denies common destructive git/filesystem commands
  to catch carelessness, `.codex/config.toml` enables the workspace plugin,
  and `.agents/knowledge/agent-authority.md` governs reversibility.
- **End-to-end task autonomy gated by `just publish-check`.**
  *Why:* Having the maintainer review only at `spec:approved` and merge
  avoids round-trip bottlenecks while preserving control over public writes.
  Local commits are reversible, whereas issues, pull requests, comments,
  and pushed commits persist on GitHub, so every outward write passes
  `just publish-check` and a manual confidentiality read first.
- **OpenSpec gating on shipped products; spec-less path for internal harness/CI/docs.**
  *Why:* Changes to `spec/`, shipped `skills/`, `com.anthropic.claude-code/`,
  or `site/` behaviour cannot be recalled once adopted, so they wait for
  `spec:approved` and block merge until archived (`just spec-archived`).
  Harness, scripts, CI, docs, and site copy/styling skip OpenSpec because
  mechanical checks (`just harness-check`) already verify them and specs
  would duplicate prose.
- **Dual validators (TypeScript + Python) and self-contained specification copy.**
  *Why:* Repository tooling runs directly on Node TypeScript (`yaml` as the
  only runtime dependency), while shipped skills run via `uv` Python
  (PEP 723, standard library preferred) so end users need no Node install.
  `skills/harness-md/references/specification.md` is a byte-identical copy of
  `spec/spec.md` because skills cannot link outside their directory;
  `site/` reads `spec/` at build time without copying.
- **Single `justfile` recipe interface, `checks / gate` aggregator, split workflows.**
  *Why:* Running the same `just` recipes locally and in CI guarantees
  reproducibility. `checks / gate` aggregates `checks /` jobs so adding a job
  requires no ruleset change; `secrets` stays separate for audit visibility
  and its own required status; `pr` runs separately so title/body edits do not
  re-run the full suite; `pr-labels` isolates `pull_request_target` write
  tokens from untrusted pull-request code.
- **No shipped hooks or MCP servers; agents shipped to Claude Code only.**
  *Why:* Plugin entries run only occasionally in a project's life,
  so shipped hooks would tax every unrelated user session.
  Codex and Antigravity plugins do not load packaged agents yet,
  so `com.anthropic.claude-code/` holds them and `just gen` generates
  `.claude-plugin/` and `.agents/plugins/marketplace.json`.
- **Clean-context independent review with bounded scenarios (`.agents/knowledge/review.md`).**
  *Why:* An author agent reads its own diff under the assumptions it wrote it
  with. Clean-context subagents (Implementation, Security, and Pipeline when
  CI/scripts/hooks change) catch blind spots before `gh pr ready`, bounded to
  five rounds under a common-sense reader model so reviews converge.
- **No filled-in `HARNESS.md` examples, no milestones or project boards.**
  *Why:* Worked examples anchor future designs to one sample instead of real
  project conditions; milestones and boards duplicate issue/PR state.

## Left out on purpose

- **Prose quality gate (`human-writing`):** judged in human review, not CI,
  because automated checks cannot tell natural prose from stiff prose.
- **Visual design gate (`DESIGN.md`):** judged by preview and review, not CI,
  because no visual diffing harness runs in CI; agents never claim how the
  site looks without inspecting it in a browser.
- **Automated live client skill execution in CI:** behavioural scenarios run
  by hand through clean-context subagents on the weakest model tier
  (`just clients-validate` checks local packaging only), because CI lacks
  client credentials and full agent runs are expensive.
- **Repository anchor `HARNESS.md`:** this file replaces a formal
  `HARNESS.md` design document for this repository so premises and
  decisions stay concise without forcing 13-section scaffolding or format
  linting onto every commit.
