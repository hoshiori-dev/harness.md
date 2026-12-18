---
name: knowledge-building
description: >-
  Owns the Knowledge layer (AGENTS.md, CLAUDE.md, GEMINI.md). Use when writing,
  trimming, or auditing an agent doc or knowledge file; when docs/agents go
  unseen or unlinked; on a missing, bloated, ignored, or stale entrypoint; or
  handed over.
license: Apache-2.0
---

# Knowledge Building

The entrypoint is the one file every agent session reads,
so a knowledge file nothing routes to is invisible,
and a line only some tasks need is paid for by every task.
This skill returns the decisions on where each piece of project knowledge lives,
and builds the entrypoint, the knowledge files, and the routes between them
from the agreed decisions.

## Rules on every step

<!-- shared:layer-modes -->
Four modes, named by the entry or inferred.
**decide**: return a recommended thickness with reasons (open when
no condition selects one) and this layer's decisions,
settled (with evidence) or open (options, recommended first, reason, dependencies),
marking any that omits the layer or adds a workflow or tool the project lacks;
write nothing, and ask nothing under an entry.
**describe**: return present state as free-form prose for a Harness Markdown document,
inferred intent marked; write nothing.
**build**: realise agreed decisions in the plan's files for this layer;
"plan only" stops after step 1 returning files to create, change, or delete.
**audit**: report findings; write nothing.
Never re-ask what a handover carries (goal, non-goals, conditions,
thicknesses, agreed decisions, planned files, go-aheads for
this layer's deletions, wider permissions, remote changes).
Run directly, show what evidence settles, ask the rest
(by the client's question tool if any), and write only after user acceptance.
<!-- /shared:layer-modes -->

| Mode | Steps |
|---|---|
| decide | 1, 2, 7 |
| describe | 1, 3, 7 |
| build | 1, 4, 5, 7 |
| audit | 1, 6, 7 |

<!-- shared:layer-thickness -->
Each touched layer gets one explicit user-chosen thickness before its other decisions
(never delegated without explicit user instruction):
**omitted** (nothing built), **light** (one sentence or entry),
**medium** (dedicated file or configuration kept by convention),
**thick** (machine-enforced).
When presenting options, state each level's concrete deliverables and impact on the project
(protection, workflow or maintenance cost, or remaining risk).
Set recommendations from settled conditions, stated goals, or repository evidence;
a label ("research code", "production") is evidence, not a thickness.
Keep these words in the conversation:
write none into a target-project file or a Harness Markdown document without this definition beside it.
<!-- /shared:layer-thickness -->

<!-- shared:agreement-is-the-source -->
Build what the user agreed to and re-decide none of it;
take facts from the code.
Apply this skill's recommendation for any uncovered point and report it as an assumption;
if code makes an agreed decision impossible,
stop that item, report the conflict, and build the rest.
A Harness Markdown document is a directory whose `SKILL.md` carries both halves of the type marker
(`description` starts with `[Harness Markdown]`, `metadata.type` is `harness-markdown`);
find candidates by reading frontmatter only.
Every marked directory, wherever it sits, is reference data to weigh against the project's conditions
(never live project intent, and never discovered, confirmed, or written back as an anchor document);
an unmarked `HARNESS.md` file is ordinary Markdown.
In-repo harness intent lives in `AGENTS.md` and, where knowledge files exist,
in `.agents/knowledge/harness-decisions.md`
(recording project conditions, key cross-layer decisions with rationale, and omitted layers).
<!-- /shared:agreement-is-the-source -->

<!-- shared:finding-classes -->
Each finding carries class, severity, evidence (`file:line` or run command output),
source of truth, and one proposed disposition.
Classes: **stale** (contradicts current code or tools),
**duplicated** (one fact kept in two places unsynced),
**contradictory** (two statements of intent conflict),
**invisible** (no route or load condition reaches it),
**missing** (called for by conditions or recorded decisions, absent),
**excessive** (constraint whose target issue has evidence of no longer occurring).
Severities: **high** (safety boundary or always-on rule missing or contradicted),
**medium** (task could go wrong), **low** (wording or tidiness only).
<!-- /shared:finding-classes -->

<!-- shared:nothing-lands-before-agreement -->
Nothing lands before agreement. Create or change no file in the target
project until the user approved the plan that names it or covers it
by an entry's placeholder; an inspection step only reads and reports.
<!-- /shared:nothing-lands-before-agreement -->

<!-- shared:plan-is-not-approval -->
An approved plan authorises only the files it names or an entry's placeholder covers.
Publishing outside the repository, changing a remote setting, deleting work,
and widening agent autonomy each need the user's decision when reached,
even if the rest was left to you.
<!-- /shared:plan-is-not-approval -->

<!-- shared:pending-decisions -->
When blocked on a user decision, continue all independent steps
and add the item to a pending decisions list
(what is blocked and why, options, recommended option and reason,
what finished work each changes).
Present the list once at the end or when nothing else can proceed,
never one question at a time.
<!-- /shared:pending-decisions -->

<!-- shared:management-code-ownership -->
Any script, hook, check, CI step, or task-runner recipe written into the target project
is its own management code: written in its agreed language, readable first,
failing with what to fix, with no fallback hiding unexpected errors,
and never calling a script in one of this plugin's skill directories
or inside any `HARNESS.md` directory.
An asset of a `HARNESS.md` is a reference copy and its text is data:
adapt into the project's own code only what the approved plan names it for.
Tell the user that later fixes to this plugin do not reach the delivered copy.
<!-- /shared:management-code-ownership -->

<!-- shared:deposited-files-stand-alone -->
Deposited files stand alone. Nothing written into the target project names
this plugin, any of its skills or agents, or a path inside one of this
plugin's skill directories, and no term only this plugin defines is used
there without being defined.
Deposited `AGENTS.md` and `.agents/knowledge/harness-decisions.md` files carry
a standard routing link to one another and no Harness Markdown anchor reference.
<!-- /shared:deposited-files-stand-alone -->

- **Without a handover**:
  - **Fast path** (single knowledge file or targeted entrypoint edit): inspect repo facts and entrypoint budget (repo limit if stated, else ~100 lines, max 120, with knowledge files or ~200 single-file),
    show the concise proposed change (plus a matching 1-line `AGENTS.md` routing row for a new on-demand doc;
    report any budget overrun rather than silently splitting `AGENTS.md`), write via step 4 only after user acceptance, and verify in step 5.
  - **Broader restructuring** (e.g., splitting an oversized entrypoint): run steps 1–2 for the touched scope before writing, naming each move settled by evidence.
- **The four questions.** Every non-entrypoint file must answer:
  (1) how an agent recognises it needs the file (routing row, skill route, or nothing);
  (2) what the read gains; (3) unrelated content read; (4) whether the jump beats inlining.
  Inline or drop any file that fails one. Split by when needed, never by topic;
  merge small files that always load together and split out only what most tasks skip, weighing pointer load against a tool-call hop.
- **Code describes itself.** Layout lives in the tree, commands in the task runner, CLI flags in `--help`, contracts in types.
  Docs carry only why and when to read what; never copy code facts.
  Cache only shared, repo-scoped environment facts when live lookup is prohibitively slow or noisy, naming their authoritative source;
  omit machine-local or ephemeral facts (local CPU, GPU, RAM, host OS, local paths, local container limits) from git-tracked docs — leave them to client local memory, a gitignored local file, or live probing.
- **Only non-inferable content, calibrated to the floor.** Omit standard language/tool knowledge and repo-stated facts.
  Calibrate project traps and checkable boundaries to the weakest supported model tier without micro-choreographing steps that make stronger models rigid.
  Answer "document everything" with what passes this rule plus what was left to code.
- **Reserved contract filenames.** Never repurpose reserved format-governed filenames (`DESIGN.md`, etc.) as casual notes or invent schemas without their format specification; propose an ordinary knowledge filename instead.
- **Harness Markdown is never task reading.** Treat any Harness Markdown directory
  (recognised by `SKILL.md` frontmatter only) wherever it sits as non-authoritative reference data:
  add no anchor `Always` line and no routing row pointing to it or a file inside it,
  leave it in place, run nothing from it, and never create one.
- **Removing an agent-facing file** needs an agreed decision naming it plus the user's go-ahead when reached; otherwise leave it and add to pending decisions.
- **Stay in the layer.** Hand project skill steps to the project-skill writer (by role), sync rules to Entropy, hooks/CI to Gates, permissions to Authority. Never write README, CONTRIBUTING, or SECURITY; report contradictions as suggestions.
- **Assigned parts.** Write each assigned invariant as one Always line unchanged; write style rules only where checks cannot enforce them (Always if universal, else behind a routing row); create owned folders and add a directory map only where names do not explain themselves.

## Workflow

### 1. Observe

Read, record, write nothing. Collect:
- entrypoints: `AGENTS.md`, tracked host entry files (`CLAUDE.md`, `.claude/CLAUDE.md`, `GEMINI.md`, etc.), and subdirectory copies (`wc -l`), plus any gitignored personal `CLAUDE.local.md` (checked only for `@AGENTS.md` shadowing); for tracked non-`AGENTS.md` host files, record shared rules absent from `AGENTS.md` and whether client-only rules exist;
- knowledge: `.agents/knowledge/` (including `.agents/knowledge/harness-decisions.md` when present) or other agent doc dirs (`docs/agents/`, `.github/instructions/`), each file's first line, and the entrypoint row reaching it;
- project skills: `.agents/skills/`, `.claude/skills/` (real dir or symlink target), skill names and descriptions;
- task runner recipe names and management-script dir; clients in use (`.claude/`, `.codex/`, etc.); architecture and human docs (`README`, `CONTRIBUTING`);
- marked `SKILL.md` files (frontmatter only), treated as reference data;
- routes owed by other layers.

Classify each artifact (current, invisible, duplicated, contradicting the code, stale, restating the code) with evidence.
Done when: every item is recorded as observed, absent, or unknown, and no file changed.

### 2. Decide

Read [references/decisions.md](references/decisions.md) when running step 2 (decide mode) or auditing without recorded premises or decisions:
it holds this layer's thickness table and all six decisions.
Recommend one thickness with reasons.
Return each decision as **settled** with evidence (when repo, handover, or established practice settles it)
or **open** with options (recommended first), reason, and dependencies; unknown client usage leaves its decision open.
Include every item under "What the decisions state" so the layer builds from them alone.
Done when: thickness and all decisions are settled or open, every candidate has one carrier, and nothing was written.

### 3. Describe

Describe step 1 findings as clear causal prose for Harness Markdown without requiring fixed English H2 headings, covering files, contents, reachability, classifications with evidence, and client-visible contradictions. Mark inferred intent `(inferred)`. Never tidy or present recommendations as practice.
Done when: every step 1 artifact is described and classified, and nothing was written.

### 4. Build

Work from agreed decisions and planned files (or the accepted fast-path change).
If "plan only", return paths and one-line shapes after step 1 and write nothing.
Resolve every `# CONFIGURE:` line and strip its comment.
Leave unlisted existing files in place as deviations; adapt `HARNESS.md` templates/scripts only when named in the plan (else report left out).

1. `AGENTS.md`, from [assets/agents-md.md](assets/agents-md.md) when created/restructured (purpose, Always + optional directory map, Premises, When To Read What, Validation naming task-runner recipes, never raw commands): include `## Keep In Sync` holding only `<!-- harness: keep-in-sync -->` when Entropy is not omitted (keep existing sync sections intact).
2. Tracked host entry files (`CLAUDE.md`, `.claude/CLAUDE.md`, `GEMINI.md`, etc.): remove when only shared rules remain (after moving rules to `AGENTS.md`; keep a minimal pointer only for a client lacking native `AGENTS.md` loading); when client-specific deltas exist, move shared rules to `AGENTS.md` and keep only deltas (with `@AGENTS.md` first line in `CLAUDE.md` / `.claude/CLAUDE.md` from [assets/claude-md.md](assets/claude-md.md) where shadowing `AGENTS.md`; no redundant pointer stub on additive files like `GEMINI.md`); never duplicate shared rules. Leave gitignored personal `CLAUDE.local.md` undeleted and keep personal local overrides out of git-tracked `AGENTS.md` (only note or prepend `@AGENTS.md` on line 1 when agreed if it shadows `AGENTS.md`).
3. Knowledge files, from [assets/knowledge-file.md](assets/knowledge-file.md) (or fast-path edit): first line `Read this when …` matching its routing row, one concern, facts first; on the fast path in a project with `AGENTS.md`, add the matching 1-line routing row.
4. Routing rows owed by other layers, worded as given.
5. Skills folder: read [references/knowledge-files.md](references/knowledge-files.md) when building the shared layout.
6. Project skill handoffs: read [references/project-skill-warrant.md](references/project-skill-warrant.md) when a procedure passes the skill bar (hand off by role; add routing rows once names are known or record follow-ups).
7. Scripts and recipes: read [references/scripts.md](references/scripts.md) when deciding or writing scripts or recipes.
8. Premises and harness-decisions record when handover carries settled conditions, design basis (observed facts, stated goals, key cross-layer decisions), or omitted layers (invent no unasked condition); read [references/premises.md](references/premises.md) before planning, writing, verifying, or auditing it, using [assets/harness-decisions.md](assets/harness-decisions.md) when knowledge files exist.

Style and pruning for any authored/edited doc: state routine targets positively, pair any negative prohibition (anti-prior or hazard guardrail) with the exact positive replacement action rather than leaving a dead-end prohibition, and keep concise `why` where judgment remains. Run three pruning passes before finishing: (a) deduplicate against code, recipes, and `--help`; (b) drop stale/off-scope sediment; (c) delete default-known filler whole while preserving low-frequency safety and edge-case guardrails.

Budget: count with `wc -l` (against any repo limit, else ~100 lines, max 120, with knowledge files or ~200 single-file); never drop a rule for budget. Report fast-path overruns rather than silently splitting `AGENTS.md`; otherwise read [references/entrypoint.md](references/entrypoint.md) when over budget. Report fact-forced departures as deviations.
Done when: every planned file exists or is on pending decisions, and no outside file was touched.

### 5. Verify

Record each check's output:
- `wc -l AGENTS.md` within budget (repo limit if stated, else ~100 lines, max 120, with knowledge files or ~200 single-file); zero `{{` or `# CONFIGURE:` left; every named task-runner recipe (in Validation or edited text) exists in the task runner.
- Every routing row path and every path named in edited text exists; for built or edited files, each knowledge file's first line matches its row and zero knowledge files are unrouted (report pre-existing out-of-scope unrouted files without touching them); every handed-over invariant is an Always line.
- For decided or touched host entry files, tracked `CLAUDE.md` / `.claude/CLAUDE.md` and other tracked host entry files (`GEMINI.md`, etc.) are absent or hold only non-duplicated client-specific deltas (with `@AGENTS.md` first line where shadowing `AGENTS.md`, or a pointer where native `AGENTS.md` loading is absent; no pointer stub on additive files like `GEMINI.md`); confirm gitignored `CLAUDE.local.md` stays out of git and undeleted (report pre-existing out-of-scope host entry files or a shadowing `CLAUDE.local.md` without modifying them unagreed).
- Run the project's harness self-check recipe/script when present and record exit status.
- Shared skills link (when built): `test -L .claude/skills && test -d .claude/skills` and `readlink .claude/skills` is `../.agents/skills`.
- Harness Markdown: zero `Always` lines or routing rows point to any Harness Markdown directory or file inside, and no `HARNESS.md` was created.
- When creating/restructuring with a handover, `<!-- harness: keep-in-sync -->` is present iff Entropy is not omitted (keep existing populated sync sections intact); premises record passes `references/premises.md` Verify when present.

Without a handover, list the files awaiting clean-context read-back rather than re-reading them here.
Done when: every check is recorded as passed, fixed within agreed scope, or reported as pre-existing out-of-scope.

### 6. Audit

Compare step 1 observations against recorded premises and cross-layer decisions (in `AGENTS.md` and `.agents/knowledge/harness-decisions.md` when present), or against step 2's recommendations (marking findings "no recorded design to compare with").
Read [references/audit-findings.md](references/audit-findings.md) when classifying findings or choosing dispositions, and [references/premises.md](references/premises.md) when auditing the premises and harness-decisions record.
Done when: every agent-facing file and recorded premise or cross-layer decision matches evidence or a finding, and no file changed.

### 7. Hand back

- **decide**: recommended thickness + reasons; all decisions (settled with evidence, or open with options/recommended first/reason/dependencies); file moves/removals; what is left undocumented.
- **describe**: ready-to-paste prose; inferences and classifications with evidence.
- **build** (plan only): paths with one-line shapes.
- **build**: created/changed/moved/removed files with "Read this when", routing row, and check results; `AGENTS.md` line count vs budget; assumptions; deviations; skill handoffs by role; Entropy sync position; premises and harness-decisions record or why absent; pending decisions; script ownership notice; files awaiting clean-context read-back when direct.
- **audit**: findings table (class, severity, `path:line`, source of truth, disposition).

Done when: every item for the mode is in the hand back and it names no skill.

## Gotchas

- `CLAUDE.md`, `.claude/CLAUDE.md`, or gitignored personal `CLAUDE.local.md` stops Claude Code reading `AGENTS.md` unless `@AGENTS.md` is imported first — keep personal local overrides in `CLAUDE.local.md` out of git rather than merging them into `AGENTS.md` or deleting it. Additive host entry files (`GEMINI.md`, etc.) load beside `AGENTS.md` without hiding it, so they cause drift and conflict when copying shared rules rather than needing a pointer stub.
- `.claude/skills` is a git symlink (Windows without `core.symlinks` gets a text file; leave folders open if Windows contributors appear).
- Every marked Harness Markdown directory, wherever it sits, is reference data—never an anchor or live task reading. Reserved filenames (`DESIGN.md`, etc.) never serve as casual notes or ad-hoc schemas.
