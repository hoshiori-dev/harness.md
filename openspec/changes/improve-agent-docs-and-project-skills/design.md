# Design

## Context

See `proposal.md` for motivation.

Current state of the affected skills, assets, and shared budgets:

- `skills/knowledge-building/SKILL.md` is `391` lines; its description is `227 / 240` characters and carries `Owns the Knowledge layer`.
  Its workflow treats direct requests as scaled-down builds without a crisp single-document fast path, addresses `CLAUDE.md` without other host entry files (`GEMINI.md`, etc.), has no explicit guard against over-splitting or repurposing reserved contract filenames (`DESIGN.md`), and `skills/knowledge-building/assets/agents-md.md` (`41` lines) carries a dense six-sentence `## Premises` paragraph.
- `skills/project-skill-building/SKILL.md` is `297` lines; its description is `579 / 700` characters.
  It prescribes one uniform step shape and one-default decision rule, gives no selection guide across inline instructions, skill `scripts/`, project CLIs/recipes, and host-registered MCP servers, permits `SKILLS_LOADED:` parity with real telemetry, lacks risk-tiered test depth and isolated CLI verification when subagents are unavailable, and enforces strict TypeScript-Deno and `~10,000`-character output rules regardless of boundedness or project idiom.
- `skills/project-skill-building/assets/lint_skill.py` (`940` lines) runs on plain `python3` (standard library with optional PyYAML) and checks frontmatter, structure, links, reachability, description tiers (`600 / 900 / 1024`), body size, placeholders, and script hygiene, with no warning for unconditional `references/` loading directives.
- `skills/entropy-building/assets/sync-skill.md` (`39` lines) and `skills/entropy-building/assets/reclamation-skill.md` (`57` lines) omit `Not for` clauses in their descriptions, and `sync-skill.md` uses a `## Done when` section heading rather than a checkable `Done when:` boundary.
- Total shipped description length across all 19 skills is `7,816 / 8,000` characters (`184` characters of remaining headroom), with near-ceiling 700-character descriptions on `harness-md` (`682`), `harness-architecture` (`634`), `openspec-workflow` (`616`), `lightweight-spec-workflow` (`612`), `spec-kit-workflow` (`583`), and `spec-driven-development` (`577`).

## Goals / Non-Goals

**Goals:**

- Enable `knowledge-building` to handle direct single-document requests (create, route, prune, or repair) via a fast path, consolidate host entrypoints onto `AGENTS.md` (distinguishing shadowing from additive host files), restrict environment fact caching to shared repo-scoped facts while excluding machine-local facts, guard against over-splitting and reserved contract filename collisions, calibrate guidance to the floor tier without over-choreographing stronger models, pair anti-prior guardrails with positive replacements, and apply three-pass pruning preserving rare-branch safety rules.
  Checked by the scenarios of `openspec/specs/skill/knowledge-building/spec.md` and clean-context behavioural tests.
- Enable `project-skill-building` to guide inline-vs-script-vs-CLI-vs-MCP surface selection, balance floor-tier clarity against strong-tier rigidity, support `Route by task` and flat checklist bodies with checkable `Done when:` criteria, match procedural-default vs diagnostic-criteria decision framing to the fork, reject hidden mid-turn auto-chaining, keep `assets/` pure payloads, respect project runtime idioms with mandatory isolated script CLI testing, preserve rare-branch safety rules during pruning, apply risk-tiered behavioural testing with three-tier loading observation, and emit an unconditional-reference warning in `lint_skill.py`.
  Checked by the scenarios of `openspec/specs/skill/project-skill-building/spec.md`, `lint_skill_test.py` via `just test`, and clean-context behavioural tests.
- Synchronize `agents-md.md`, `entropy-building` skeleton assets, `symptoms.md`, `placement.md`, `.agents/knowledge/skill-quality.md`, and `.agents/skills/plugin-development/SKILL.md` with the updated rules without leaving contradictions or breaking links.
  Checked by `just harness-check`, `just skills-check`, and `just check`.
- Free global description-budget headroom below `8,000` characters through non-behavioural compression across near-ceiling 700-character skills while keeping every skill within its role cap (`<= 240`, `<= 400`, `<= 700`).
  Checked by `just skills-check` and trigger regression checks where any compressed description touches a trigger boundary.

**Non-Goals:**

- Adding a 20th skill (such as a separate `project-doc-writing` skill), adding an agent, or modifying `plugin.json` or generated client manifests.
- Changing the `HARNESS.md` format, `spec/spec.md`, `spec/spec.zh.md`, or either `HARNESS.md` validator (`scripts/lint_harness_md.ts`, `skills/harness-md/scripts/lint_harness_md.py`).
- Modifying the four entry skills' workflows (`SKILL.md`), `harness-md-clean`, `harness-reader`, `harness-verifier`, or the remaining layer builders beyond the two `entropy-building` asset templates (only `skills/harness-create/references/final-review.md` lines aligning with additive host entrypoints change).
- Adding third-party runtime dependencies to `lint_skill.py` or requiring network access during linting.

## Decisions

### 1. Direct single-doc fast path inside `knowledge-building` vs adding a 20th skill

Add an explicit direct single-document fast path inside `knowledge-building` and expand its `227`-character description (within the `240`-character builder limit, preserving `Owns the Knowledge layer`) to match everyday requests to write, route, prune, or repair one agent-facing document.
The fast path inspects repository facts and entrypoint budget (repo limit if stated, else ~100 lines / max 120 with knowledge files or ~200 single-file), presents the concise proposed change (including the matching 1-line `AGENTS.md` routing pointer when creating an on-demand document in a project with an entrypoint, reporting any budget overrun instead of silently splitting the entrypoint), writes only after user acceptance, and runs deterministic checks (line count, route/first-line match, zero placeholders, existing paths/recipes, and the project's harness self-check when present).

*Rejected:* Adding a 20th `project-doc-writing` daily skill.
A new model-invoked skill permanently consumes description context across every session against a tight `7,816 / 8,000`-character budget, splits knowledge-file authoring away from entrypoint budget and routing ownership, and creates overlap with `knowledge-building` on every document request.

### 2. Critical distillation over raw dogma

Adopt critical authoring principles and discard brittle prescriptions across both skills and companion docs:

- **Paired anti-prior guardrails over bare prohibitions**: state routine targets positively, pair every negative guardrail against an agent's default prior or hazard with an exact positive replacement action, and retain `why` explanations wherever judgment remains.
  *Rejected:* Dead-end `"never X"` bans or stripping `why` explanations; bare bans leave floor-tier models guessing what to do instead, and stripping `why` turns contextual guidance into rigid dogma.
- **Consistent domain terms over *Leitwort* / *relentless* mysticism**: anchor every `description` trigger phrase to concrete artifacts, objects, or symptoms (never bare generic verbs), use consistent domain terms from the codebase and user prompts, and rely on checkable, exhaustive `Done when:` criteria instead of emphatic adjectives.
  *Rejected:* Prescribing niche *Leitwort* phrasing or emphatic words such as *relentless*, which lack verifiable boundaries and behave inconsistently across model families.
- **Reserved contract filename protection over generic `DESIGN.md` schemas**: forbid repurposing reserved contract filenames (`DESIGN.md` and similar format-governed names) as casual notes or inventing schemas without consulting their governing specification.
  *Rejected:* Hardcoding a project-specific `DESIGN.md` schema inside `knowledge-building`, which serves arbitrary target repositories.
- **Preserving rare-branch safety guardrails during three-pass pruning**: deduplicate across `SKILL.md`, `references/`, and live `--help`/schemas (allowing an environment fact cache only for shared, repo-scoped facts when live lookup is prohibitively slow or noisy, with its authoritative source named, while excluding machine-local or ephemeral facts from git-tracked docs), drop stale or off-scope sediment, and delete default-known filler whole without requiring a per-sentence draft ledger, while preserving explicit low-frequency safety and edge-case guardrails.
  *Rejected:* Deleting rare safety rules because typical runs do not hit them, or requiring a per-sentence pruning ledger that adds ceremony without verifiable benefit.

### 3. Capability-floor vs strong-model rigidity, flexible bodies, and decision framing

Calibrate non-obvious traps and checkable boundaries to the project's weakest supported model tier, while restricting prescriptive step-by-step choreography to fragile or order-sensitive operations and using constraints plus `why` where judgment remains.
Support `Route by task` dispatch for multi-branch skills and flat checklist/review rule sets bound by checkable `Done when:` criteria; guide surface selection across inline instructions, skill `scripts/` (stateless single-skill helpers and fragile local mechanical commands at zero inactive session cost), project CLIs or task-runner recipes (cross-task local tools), and host-registered MCP servers (Environment layer, never inside `scripts/`, only when no CLI fits: persistent state/connections, host-managed auth, or non-shell/tool-gated cross-task access); keep `assets/` strictly for fixed/stable payloads with caller placeholders and expected value formats (never wrapping copied payloads in how-to-use prose); and forbid hidden mid-turn helper auto-chaining and atomic skills for trivial checks (tighten `Done when:` or gates first, then use subagent dispatch with single-agent fallback; split only at distinct external user intents or for non-trivial multi-step judgment procedures reused across independent workflows via explicit handoff, routing shared deterministic checks to a project CLI/recipe and static facts to a knowledge file rather than copy-pasting across skills).
Pair this with two-mode decision framing: give one recommended default (alternatives in one sentence) for procedural choices with a clear best practice, and explicit selection criteria (`choose A when X; B when Y; ask when Z is unknown`) for context-dependent diagnostic or multi-stack forks.

*Rejected:* Enforcing one uniform step-list shape and one-default rule on every fork, or allowing hidden auto-chained sub-skills.
Over-choreographed prose degrades strong models on judgment tasks, forced defaults misdirect multi-stack projects, and hidden mid-turn skill chaining fails unpredictably across hosts.

### 4. Risk-tiered behavioural testing, baselines, observation hierarchy, and isolated CLI checks

Scale clean-context behavioural testing to change risk:

- **Full suite** (triggers, sibling near-misses, floor-tier outcome rubric plus bare-model or prior-version baseline where applicable, and a strong-tier rigidity spot-check when heavy prescriptive steps were added) for new skills, trigger-boundary rewrites, workflow restructures, or lower model floors.
- **Targeted regression** for localized instruction or `references/` edits.
- **Mechanical-only** (`lint_skill.py` plus isolated script CLI verification, recording the skip reason) for typos, metadata edits, or user-confirmed low-risk internal fast paths.

Observe loading by a strict three-tier confidence hierarchy: (1) host telemetry or tool-call/file-read traces, (2) unmodified turn-1 prompt plus follow-up query, (3) `SKILLS_LOADED:` suffix only as last-resort fallback with recorded observer-bias risk.
Mandate isolated CLI verification (`--help` with example, representative success, repeated-run idempotence, bad arguments exiting `2` with diagnostic, plus sibling `_test.py` when present) for every added or changed bundled script even when subagents are unavailable, require `~10,000`-character default output summarization only when output can grow unboundedly, and respect the project's existing TypeScript runtime idiom unless Deno is already present.

*Rejected:* Running full subagent suites for typo fixes, treating `SKILLS_LOADED:` as equivalent to host traces, skipping CLI script tests when subagents are missing, or mandating Deno and output caps unconditionally.

### 5. Zero-dependency `lint_skill.py`, unconditional-reference warning, and companion alignment

Keep `skills/project-skill-building/assets/lint_skill.py` strictly zero-dependency on plain `python3` (stdlib with optional PyYAML) and add a warning (not an error) when a `references/` pointer instructs unconditional loading on every run (e.g., `"always read references/..."`), covered by unit tests in `lint_skill_test.py`.
Consolidate tracked non-Claude host entrypoints (`GEMINI.md`, etc.) alongside `CLAUDE.md` and `.claude/CLAUDE.md` (removing shared-only tracked host files, requiring `@AGENTS.md` imports or pointers only where a host file shadows `AGENTS.md` or lacks native loading, and keeping gitignored personal `CLAUDE.local.md` undeleted and out of git while flagging missing `@AGENTS.md` shadowing), tighten `Premises` in `skills/knowledge-building/assets/agents-md.md`, align `skills/entropy-building/assets/sync-skill.md` and `reclamation-skill.md` with `Not for` descriptions and checkable `Done when:` boundaries, and update `skills/harness-create/references/final-review.md`, `symptoms.md`, `.agents/knowledge/skill-quality.md`, and `.agents/skills/plugin-development/SKILL.md` to match.

*Rejected:* Making unconditional-reference phrasing a hard exit-1 error (too prone to false positives on valid commentary), adding third-party Python packages to `lint_skill.py`, or leaving shipped `entropy-building` skill skeletons violating `project-skill-building`'s own checks.

### 6. Non-behavioural description compression across near-ceiling 700-char skills

Compress verbose phrasing in the near-ceiling 700-character descriptions (`harness-md` `682`, `harness-architecture` `634`, `openspec-workflow` `616`, `lightweight-spec-workflow` `612`, `spec-kit-workflow` `583`, `spec-driven-development` `577`) strictly by removing redundant filler without dropping or narrowing any trigger branch, `Use when` coverage, or `Not for` exclusion, reclaiming headroom under `8,000` characters so `knowledge-building` (`<= 240`) and `project-skill-building` (`<= 700`) can carry sharper triggers.

*Rejected:* Increasing the global `8,000`-character limit (fixed by Codex's context budget) or dropping trigger branches from existing skills.

## Files

Planned edits after `spec:approved`:

- `skills/knowledge-building/`: `SKILL.md`, `references/*`, and `assets/agents-md.md`.
- `skills/project-skill-building/`: `SKILL.md`, `references/*`, `assets/lint_skill.py`, and `assets/lint_skill_test.py`.
- `skills/entropy-building/assets/sync-skill.md` and `skills/entropy-building/assets/reclamation-skill.md`.
- `skills/harness-improve/references/symptoms.md`, `skills/harness-architecture/references/placement.md`, and `skills/harness-create/references/final-review.md`.
- `.agents/knowledge/skill-quality.md` and `.agents/skills/plugin-development/SKILL.md`.
- Non-behavioural description edits in near-ceiling 700-character `skills/*/SKILL.md` files (`harness-md`, `harness-architecture`, `openspec-workflow`, `lightweight-spec-workflow`, `spec-kit-workflow`, `spec-driven-development`) as needed for global budget headroom.
- No files under `.claude-plugin/`, `.agents/plugins/`, or `com.anthropic.claude-code/` change, and `just gen` produces no diff.

## Risks / Trade-offs

- **Description compression drift** -> Tightening near-ceiling 700-character descriptions could accidentally weaken a trigger or exclusion.
  Mitigated by keeping every `Use when` branch and `Not for` clause intact and running targeted trigger spot-checks on any compressed skill whose wording shifts beyond filler removal.
- **Builder `240`-character cap on `knowledge-building`** -> Adding direct single-document phrasing inside `240` characters (currently `227`) leaves only `13` characters of local headroom alongside `Owns the Knowledge layer`.
  Mitigated by concise trigger wording checked by `just skills-check` and verified by clean-context trigger scenarios.
- **Calibration balance between weak and strong models** -> Trimming micro-choreography could leave a floor-tier model under-specified, while heavy steps could constrain stronger models.
  Mitigated by tying step rigidity strictly to fragile or order-sensitive operations and verifying both floor-tier outcomes and strong-tier rigidity in behavioural tests.
- **Unconditional-reference lint false positives** -> A naive pattern in `lint_skill.py` could warn on valid conditional prose containing the word `always`.
  Mitigated by matching explicit unconditional pointer directives (such as `"always read references/..."`) and covering positive and negative cases in `lint_skill_test.py`.
