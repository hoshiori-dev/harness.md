---
name: plugin-development
description: >-
  Adds, changes, or removes a skill or an agent shipped by the harness-md
  plugin, end to end: OpenSpec change with behavioural test scenarios,
  implementation to the skill quality bar and the plugin's contract, client
  file generation, checks, behavioural tests through subagents, and
  per-client verification. Use when asked to add or modify what the plugin
  ships, when the catalog or skills check fails, or when a client stops
  loading a component. Not for the HARNESS.md format or its validator
  (read the format-changes knowledge file) or GitHub issue and
  pull-request mechanics.
---

# Plugin development

Every shipped entry lives in exactly one catalog (`skill` or `agent`)
and is described by exactly one spec; `just validate` enforces the pairing.
Work spec first, and treat the spec's scenarios
as the entry's behavioural tests.

## Rules on every step

- Read `.agents/knowledge/plugin-architecture.md` before deciding what to add:
  every skill produces, reads, or builds from a project's `HARNESS.md`,
  and a new skill has to fit one of the kinds there (format, entry, manual,
  layer builder, daily).
- Read `.agents/knowledge/skill-quality.md`
  before writing any file under `skills/`.
- A skill is self-contained: it links to nothing outside its directory,
  names other shipped skills by role only
  (`harness-verifier` and `harness-reader`, plus next-entry names shown to the user, are the exceptions),
  and deposits nothing in a target project that names the plugin.
- Fix findings at their source; never edit a generated file or relax a check.

## Workflow

1. **Define.** Write down the task the skill covers (one coherent unit of work),
   its kind, its triggers anchored to concrete artifacts, objects, or symptoms,
   what the floor tier lacks without it,
   its invocation mode (user-invoked only for the four entries and the tool),
   and its execution surface (inline instructions, bundled `scripts/` for
   stateless single-skill helpers or fragile local mechanical commands,
   project CLIs or task-runner recipes for cross-task local tools, or
   host-registered MCP in Environment—never in `scripts/`—only when no CLI
   fits: persistent state, host auth, or non-shell/tool-gated access).
   Calibrate specificity to fragility: reserve prescriptive ordered steps
   for fragile or order-sensitive work, and state constraints with `why` where
   judgment remains.
   If a bare agent already does the task well, stop: the skill adds nothing.
   A new layer is a format change first (`.agents/knowledge/format-changes.md`);
   a new builder without a new layer cannot exist,
   because each layer has exactly one.
2. **Budget.** Descriptions share 8,000 characters:
   a layer builder at most 240, a workflow at most 400,
   any other skill at most 700.
   `just skills-check` prints every length and the total;
   when the total would pass the budget,
   cut another description in the same change.
3. **Spec, tests first.** Read `.agents/knowledge/spec-workflow.md`.
   Run the `openspec-propose` skill with the capability path `skill/<name>`
   or `agent/<name>`. The delta spec carries the behavioural test cases
   as scenarios: at least three prompts that should load the skill
   and three near misses that should not,
   and at least two outcome tasks with a result a reader
   can judge without the skill (scaled in Phase 2 by risk tier: full suite
   for new entries, trigger rewrites, restructures, or lowered floors;
   targeted regression for localized edits; mechanical-only skip for typos
   or metadata). State which clients the entry ships to.
   Stop until the pull request carries `spec:approved`.
4. **Implement by kind** (read `.agents/knowledge/client-matrix.md`):
   - *any skill*: `skills/<name>/SKILL.md`
     using the fitting body shape of `skill-quality.md` (numbered steps,
     `## Route by task`, or flat rule checklist, adding `Done when:` only on
     steps or rule sets that need a checkable gate);
     paired anti-prior guardrails with exact positive replacements;
     pure payload `assets/` without wrapped how-to-use prose;
     shared paragraphs copied byte for byte
     from `.agents/knowledge/shared-blocks.md`;
     scripts and script assets in Python with PEP 723 metadata,
     a `_test.py` each, and isolated CLI checks (`--help`, success,
     idempotence, bad arguments exiting 2).
   - *layer builder*: one sentence of description containing
     `Owns the <Layer> layer` with a name from `scripts/lib/layers.ts`;
     the four modes (decide, describe, build, audit);
     the seven fixed steps (Observe, Decide, Describe, Build, Verify, Audit,
     Hand back); a default with its reason for every decision in step 2;
     the shared conventions of `plugin-architecture.md` (severity scale,
     routes owed, audit with no anchor document).
   - *entry*: `disable-model-invocation: true` and an `agents/openai.yaml`
     with `policy.allow_implicit_invocation: false`;
     it finds builders by the ownership phrase and names none.
   - *format skill* (`skills/harness-md/`):
     its `references/specification.md`
     is a byte-identical copy of `spec/spec.md`;
     change it only by copying, in a format change.
   - *agent*: `com.anthropic.claude-code/agents/<name>.md` only
     (Codex and Antigravity plugins carry no agents;
     `just validate` rejects an `agents/` directory under their namespaces);
     read-only tools unless the spec justifies writes.
5. **Prune.** Three passes over everything written:
   deduplicate across `SKILL.md`, `references/`, and live `--help`/schemas,
   drop stale or off-scope sediment,
   delete default-known filler whole on the weakest supported model
   while preserving explicit low-frequency safety and edge-case guardrails
   (no per-sentence deletion ledger required).
6. **Generate and check.**
   `just gen` after any change to `plugin.json` or the agents directory;
   `just skills-check`; `just check`.
7. **Behavioural tests.**
   Run the risk-tiered spec scenarios (including bare/prior baseline where
   applicable and a strong-tier rigidity spot-check when heavy prescriptive
   steps were added) through clean-context subagents on the least capable
   model tier available; trigger prompts never name the skill.
   Observe loading in strict confidence order (telemetry/traces,
   unmodified turn-1 + follow-up query, or `SKILLS_LOADED:` last-resort
   fallback noting observer-bias risk).
   Always run isolated CLI checks on added or changed scripts even when
   subagents are unavailable.
   Record pass or fail per scenario and observation tier in the pull request's
   Verification section; record the degradation when no subagent
   is available and the prompts ran in a fresh session instead.
8. **Verify in clients.** `just clients-validate`,
   then load the entry by hand in at least one client (`claude --plugin-dir .`,
   the Codex marketplace, `agy plugin install .`
   then `agy plugin uninstall harness-md`).
   Record anything that contradicts the matrix,
   in the matrix's verification log.
9. **Finish.** Update the skill tables of `README.md` and `README.zh.md`
   and the plugin pages of the site in both languages;
   `openspec-apply-change` tracks tasks; archive per `spec-workflow.md`;
   the pull request follows the `github-project-workflow` skill.

## Removing or renaming an entry

Delete the implementation and the spec in one change
(a delta spec with `## REMOVED Requirements`;
a rename is a removal plus an addition),
remove or rename the README rows and the site's mentions,
run `just gen` and `just check`.
Removing a layer builder leaves a layer without an owner,
which `just skills-check` rejects: a layer goes only through a format change.

## Gotchas

- `claude plugin validate` fails on an unknown top-level key
  in `.claude-plugin/plugin.json`; that file is generated,
  so fix `scripts/gen.ts`.
- A skill name must not also exist under `.agents/skills/`;
  Codex and Antigravity load both directories here.
- A shared block edited in one skill fails `just skills-check`
  until the canon and every other user change too.
  A new block is added to the canon first and must be used
  by at least one skill.
- A reference or asset nothing in `SKILL.md` points to fails the check;
  every pointer states when to read the file.
- OpenSpec strict validation fails a requirement
  whose text exceeds 500 characters; move cases into scenarios.
