# project-skill-building Skill

## Purpose

Governs what an agent that loaded `project-skill-building` observably does when it writes, improves, or diagnoses a project skill inside the target project: the definition and tests it fixes and gets approved before writing, the shape of the skill it produces, the pruning and lint it applies, the behavioural tests it runs, and the linter asset it delivers. Ships to Claude Code, Codex, and Antigravity. Non-goals: applying the warrant threshold (recurring, non-obvious, fragile, ordered, or branchy) that decides whether a process gets a skill (the skill that owns the Knowledge layer applies it and hands over a definition), choosing the project's skill directory layout, writing knowledge files or the entrypoint, wiring project checks into the task runner or CI, authoring the skills this plugin itself ships, and anything about another skill library.

## Requirements

### Requirement: Triggering
The description SHALL load the skill when the user asks to write, improve, review, prune, or diagnose a skill for agents in the project they are working in, including indirect phrasings about an agent instruction package misbehaving, and SHALL NOT load it for application code, human documentation, knowledge files or entrypoints, non-agent uses of the word "skill", or editing the skills this plugin itself ships.

#### Scenario: New project skill requested
- **WHEN** the user says "Our release procedure keeps going wrong when the agent runs it; turn it into a skill the agent loads when it releases"
- **THEN** the skill loads

#### Scenario: Misbehaving skill reported
- **WHEN** the user says "The agent never picks up the migration SOP we put under .agents/skills, even when I ask for a migration"
- **THEN** the skill loads

#### Scenario: Skill review requested
- **WHEN** the user says "Review .agents/skills/db-review/SKILL.md, it has grown to 700 lines and the agent skips the verification step"
- **THEN** the skill loads

#### Scenario: Entrypoint near miss
- **WHEN** the user says "Rewrite AGENTS.md so the agent knows which directories matter and which commands to run"
- **THEN** the skill does not load

#### Scenario: Application code near miss
- **WHEN** the user says "Add a skill system to the game: each character levels skills with experience points"
- **THEN** the skill does not load

#### Scenario: Human documentation near miss
- **WHEN** the user says "Write a CONTRIBUTING guide that explains our release procedure to new maintainers"
- **THEN** the skill does not load

#### Scenario: Plugin's own skill near miss
- **WHEN** the user says "Tighten the description of skills/harness-build/SKILL.md so it stops firing on unrelated requests" while working inside this plugin's repository
- **THEN** the skill does not load and the repository's own skill-quality guidance applies

### Requirement: Behavior: Definition precedes writing
Before writing or editing a skill,
the agent SHALL record the task unit, trigger list, floor-tier gap,
invocation mode, floor tier, and execution surface;
it SHALL match specificity to fragility
(prescriptive steps only for fragile or order-sensitive operations,
constraints with `why` where judgment remains),
confirm unsettled choices with the user,
and stop to report when a bare agent already succeeds.

#### Scenario: Value absent
- **WHEN** the requested skill would only restate steps a bare agent already performs correctly on the least capable model the project uses
- **THEN** the agent reports that finding as a recommendation to the user and to the layer that handed over the definition when there is one, and writes no skill until the user decides

#### Scenario: Invocation mode unknown
- **WHEN** the repository does not show whether the process must run on every matching task or only when a human asks
- **THEN** the agent asks the user, presenting model-invoked as the recommendation with the context cost it carries, and does not scaffold until answered

#### Scenario: Weakest model unknown
- **WHEN** nothing in the repository names the model tier agents run on
- **THEN** the agent asks for the least capable tier before judging what the skill must spell out

#### Scenario: Judgment-heavy operation
- **WHEN** the covered workflow allows valid variations across inputs rather than a fragile command sequence
- **THEN** the agent specifies constraints with their `why` instead of rigid step-by-step choreography

#### Scenario: Fragile ordered operation
- **WHEN** a workflow step breaks if commands run out of order or with slightly wrong flags
- **THEN** the agent specifies prescriptive ordered steps calibrated to the floor tier

### Requirement: Behavior: Tests are fixed before the first edit
Before the first edit,
the agent SHALL scale evaluation scope to change risk:
a full suite (at least three trigger prompts, three near misses,
and two outcome tasks with rubric, critical failures, and threshold)
for new skills, trigger rewrites, restructures, or lower model floors;
targeted regression cases for localized edits;
and skip subagent cases for typos, metadata, or user-confirmed low-risk fast paths.
Without subagents, it SHALL record the degradation.

#### Scenario: Tests recorded
- **WHEN** the agent moves from definition to presenting its plan for a new skill or workflow restructure
- **THEN** the trigger prompts, near misses, outcome tasks, rubric, critical failures, and threshold exist in writing, and no prompt names the skill

#### Scenario: No subagent available
- **WHEN** the host cannot dispatch a clean-context subagent
- **THEN** the agent still writes the test cases, notes that they were not run and why, and does not report the skill as tested

#### Scenario: Mechanical-only edit
- **WHEN** the change only fixes typos, updates metadata, or takes a user-confirmed low-risk internal fast path
- **THEN** the agent skips subagent behavioral case execution, runs lint and isolated script checks, and records the skip reason

### Requirement: Behavior: Nothing lands before the user approves the definition and tests
The agent SHALL present the definition, trigger list, test cases with rubric and threshold, its recommendations on every open choice, and the files it intends to create or change, and SHALL create or change no file in the target project until the user approves or amends that set; an approved set authorises those files and nothing else.

#### Scenario: Definition presented
- **WHEN** the definition and test cases are recorded
- **THEN** the agent shows them to the user together with its recommendations and the intended file locations, and asks for agreement before scaffolding

#### Scenario: Approval not yet given
- **WHEN** the definition and tests are recorded but the user has not yet answered
- **THEN** no file under the project's skill directory exists or has changed, and the agent waits or continues only with reading and reporting

#### Scenario: User amends the tests
- **WHEN** the user replaces one near miss and lowers the passing threshold before approving
- **THEN** the agent records the amended cases as the tests of record, restates the set once, and scaffolds only after the user confirms the amended set

### Requirement: Behavior: The produced skill has the agreed shape
The delivered skill SHALL match `name` to its directory
(lowercase letters, digits, single hyphens)
with a third-person description opening on a domain term from the codebase or prompts,
giving most of its length to triggers anchored to concrete artifacts,
objects, or symptoms without bare generic verbs,
partitioning siblings via `Not for`,
and restating no body content;
`scripts/`, `references/`, and `assets/` SHALL exist only when populated.

#### Scenario: Description inspected
- **WHEN** a reviewer reads the delivered description
- **THEN** it is third person, opens on a domain term shared with the codebase or prompts, anchors every "Use when" trigger to concrete artifacts, objects, or symptoms without bare generic verbs, includes a "Not for" sibling partition, and restates nothing from the body

#### Scenario: Empty bundle directory
- **WHEN** the skill needs no script, reference, or asset
- **THEN** the delivered directory contains only `SKILL.md`

#### Scenario: Host-specific field
- **WHEN** the user wants the skill to load only when invoked by name
- **THEN** the agent writes the host's switch for that, tells the user it is outside the Agent Skills specification and which host honours it, and lists hosts where the skill would still load by description

#### Scenario: Bare generic trigger
- **WHEN** a draft description includes an unanchored trigger such as "Use when reviewing files"
- **THEN** the agent anchors the trigger to concrete artifacts, objects, or symptoms using consistent codebase and prompt terminology

### Requirement: Behavior: Body follows the information hierarchy
The delivered body SHALL use ordered steps, `Route by task`, or a flat checklist;
omit `Done when:` by default and add checkable, exhaustive `Done when:`
(no emphatic adjectives) only where premature exit or thoroughness needs a gate;
disclose branch detail to `references/` with conditional pointers;
and give one procedural default (1-sentence alternative) or explicit selection
criteria (`choose A when X; B when Y; ask when Z is unknown`).

#### Scenario: Completion criteria checked
- **WHEN** a reviewer reads the delivered skill
- **THEN** `Done when:` appears only on steps or rule sets prone to premature exit, shallow sweeps, or non-obvious failure (never restating obvious atomic actions), each criterion is judgeable from observable evidence without emphatic adjectives, and thoroughness-critical steps are exhaustive

#### Scenario: Reference pointer wording
- **WHEN** the delivered skill links a reference file
- **THEN** the sentence states the condition under which to read it, never "see references/"

#### Scenario: Two equal options found
- **WHEN** the draft presents two procedural approaches as equally valid where a clear best practice exists
- **THEN** the agent picks one as the recommended default and reduces the other to a single sentence

#### Scenario: Multi-branch skill shape
- **WHEN** the skill routes distinct tasks or enforces a flat set of review rules
- **THEN** the body uses `Route by task` dispatch or a flat rule checklist bound by checkable, exhaustive `Done when:` criteria rather than forcing unrelated steps into one linear chain

#### Scenario: Context-dependent choice
- **WHEN** a diagnostic or multi-stack decision depends on project context rather than a universal default
- **THEN** the skill states explicit selection criteria (`choose A when X; B when Y; ask when Z is unknown`) instead of forcing an arbitrary single default

### Requirement: Behavior: Scripts bundled with a project skill obey the script rules
A bundled script SHALL take flags without prompts,
offer `--help` with an example,
split stdout data from stderr diagnostics,
exit 0/1/2 (ok/error/bad args), stay idempotent, pin dependencies,
summarise unbounded output above ~10,000 chars (`--full`/`--output`),
and declare its runtime in `compatibility`.
The agent SHALL run isolated CLI checks (plus sibling `_test.py` if present)
on added or changed scripts even without subagents.

#### Scenario: One-off logic
- **WHEN** a step needs logic that would differ from run to run
- **THEN** the agent writes it as an inline instruction, not a bundled script

#### Scenario: Script interface inspected
- **WHEN** the agent adds or modifies a bundled script and verifies it in an isolated environment
- **THEN** `--help` prints a usage example, representative input succeeds, repeated runs give identical output without prompts, bad arguments exit 2 with usage on stderr, and any sibling `_test.py` runs and passes

#### Scenario: Bounded script output
- **WHEN** a bundled script emits a bounded summary whose size cannot grow with repository or input scale
- **THEN** the agent does not add unnecessary `--full` or `--output` summarization machinery

#### Scenario: No subagents with bundled script
- **WHEN** clean-context subagents are unavailable and the agent adds or changes a bundled script
- **THEN** the agent still executes the isolated CLI verification and sibling `_test.py` before reporting

### Requirement: Behavior: Script language defaults to Python with PEP 723
The agent SHALL respect the project's existing runtime and language idiom,
recommending Python with PEP 723 inline metadata
(standard library first, runnable on `python3`)
when portable or unsettled;
in TypeScript projects it SHALL prefer the project's existing TypeScript runtime idiom
unless Deno is already present,
confirm before adding any runtime,
and confirm the language choice before writing.

#### Scenario: Python-ecosystem project
- **WHEN** the target project's community language is Python and the user agrees to the recommendation
- **THEN** the delivered script carries PEP 723 inline metadata, prefers the standard library, and runs on plain `python3` when it has no dependencies

#### Scenario: Project in another ecosystem
- **WHEN** the target project is a Go service with no Deno runtime
- **THEN** the agent recommends Python with PEP 723 metadata when portable or unsettled, names Go as the alternative in one sentence, and writes the script only after the user confirms

#### Scenario: TypeScript project
- **WHEN** the target project's community language is TypeScript
- **THEN** the agent prefers the project's existing TypeScript runtime idiom unless Deno is already present, names the other as the alternative in one sentence, confirms with the user before adding any runtime, and writes the script only after confirmation

### Requirement: Behavior: Three pruning passes against the weakest model
After writing or editing any part of a skill, description included,
the agent SHALL run three pruning passes:
deduplicate across `SKILL.md`, `references/`, and live `--help` or schemas
(caching only shared, expensive or error-prone external traps);
delete stale or irrelevant lines;
and delete default-known filler whole on the floor tier
while preserving explicit low-frequency safety and edge-case guardrails,
without requiring a per-sentence deletion ledger.

#### Scenario: Restated rule
- **WHEN** the draft states one rule in the description and again in the body
- **THEN** the agent keeps the copy where the hierarchy ranks it and removes the other

#### Scenario: No-op sentence
- **WHEN** a sentence tells the agent to do what the least capable supported model already does unprompted
- **THEN** the agent deletes the sentence whole rather than rewording it

#### Scenario: Low-frequency safety guardrail
- **WHEN** a pruning pass reviews an explicit guardrail for a rare destructive edge case that the floor tier could miss under context pressure
- **THEN** the agent preserves the guardrail while deleting default-known filler whole without writing a per-sentence deletion ledger

#### Scenario: Live tool output duplicated
- **WHEN** a draft reproduces flags or schemas already shown by reliable `--help` output
- **THEN** the agent deletes the duplicated reference text and keeps only shared, expensive or error-prone external traps

### Requirement: Behavior: Lint runs before tests and every warning gets a verdict
The agent SHALL run the shipped linter over the skill after pruning, through uv when available and plain `python3` otherwise, SHALL fix every error, and SHALL apply each warning or state why it does not apply before moving to behavioural tests.

#### Scenario: Error reported
- **WHEN** the linter exits 1 on the draft
- **THEN** the agent fixes the named findings and re-runs until it exits 0

#### Scenario: Warning kept
- **WHEN** the linter warns about a description over 900 characters and the triggers are all distinct branches
- **THEN** the agent records why the length stays and proceeds

#### Scenario: uv missing
- **WHEN** `uv` is not installed in the environment
- **THEN** the agent runs the linter with `python3` and gets the same findings

### Requirement: Behavior: Behavioural tests run in clean contexts at the floor tier
When clean-context subagents exist,
the agent SHALL run the risk-tiered suite on the floor tier in an isolated worktree
(adding bare/prior baseline where applicable,
plus strong-tier rigidity check for heavy prescriptive steps),
grade via an uninvolved subagent, revise instructions on failure,
and observe loading in confidence order:
host telemetry/traces, unmodified turn-1 prompt plus follow-up query,
or last-resort `SKILLS_LOADED:` suffix noting observer bias.

#### Scenario: Trigger case contradicts expectation
- **WHEN** two valid attempts on a near miss show the skill loaded
- **THEN** the agent rewrites the description, re-prunes, re-lints, and re-runs the affected cases

#### Scenario: Isolation unavailable
- **WHEN** no worktree can be created for the run
- **THEN** the agent runs in the best available environment, keeps outputs out of version control, and records the degradation with the results

#### Scenario: Floor tier cannot complete
- **WHEN** a solver on the claimed tier fails the task with the skill loaded
- **THEN** the agent strengthens the instruction or asks the user to raise the claimed tier; it does not escalate the solver silently

#### Scenario: Strong-tier rigidity spot-check
- **WHEN** heavy prescriptive steps were added to carry a weaker floor tier
- **THEN** the agent spot-checks an outcome task on a strong-tier subagent to confirm the rules do not cause brittle failure

#### Scenario: Loading observation fallback
- **WHEN** host telemetry and tool-call or file-read traces are unavailable
- **THEN** the agent observes loading via an unmodified turn-1 prompt with a follow-up query before resorting to a `SKILLS_LOADED:` suffix, and records observer-bias risk when the suffix is used

#### Scenario: Baseline comparison
- **WHEN** running a full-suite outcome evaluation for a new or restructured skill
- **THEN** the agent compares candidate outputs against a bare-model or prior-version baseline where applicable

### Requirement: Behavior: Diagnosis starts from the symptom
For an existing skill, the agent SHALL map the observed symptom to its cause before editing: never or wrongly triggers to the description; stopped early or shallow work to a missing or weak completion criterion; an unopened reference to its pointer wording; contradictions to duplication or stale layers; length to sprawl; then apply the smallest general fix and run pruning, lint, and tests.

#### Scenario: Reference never opened
- **WHEN** session evidence shows the agent needed a reference it never read
- **THEN** the agent sharpens the pointer's load condition first and inlines the material only if a sharpened pointer still fails

#### Scenario: Shallow step
- **WHEN** the agent read one file where the step required a sweep
- **THEN** the fix makes the completion criterion exhaustive or plants a stronger word, not an extra paragraph

### Requirement: Behavior: Delivered linter is the project's own management code
When the agent delivers the linter into the target project, it SHALL confirm with the user whether the shipped Python is used as is or rewritten in the project's agreed language, place it where the project keeps management scripts, tell the user that later changes to this plugin do not reach the copy, and leave wiring into the project's check or CI to the skill that owns the Entropy layer, which keeps the harness self-check.

#### Scenario: Linter delivered as is
- **WHEN** the user accepts the Python reference implementation
- **THEN** the copy sits in the project's management scripts directory with its test beside it, no project file calls into a skill directory, and the report names the skill that owns the Entropy layer as the owner of wiring it into the project's check

#### Scenario: User declines delivery
- **WHEN** the user does not want a linter in the project
- **THEN** the agent still lints the skill from this skill's own copy, records the decision, and leaves no linter in the project

### Requirement: Behavior: Process-critical skills are routed by the entrypoint owner
When the finished skill is process-critical, the agent SHALL hand the explicit routing of it to the layer that owns the entrypoint by describing that layer rather than naming a skill, and SHALL NOT edit the entrypoint itself.

#### Scenario: Process-critical skill finished
- **WHEN** a skill the project cannot afford to miss is delivered
- **THEN** the report says the entrypoint must name it by scenario and names the layer responsible, without claiming to have edited the entrypoint

### Requirement: Behavior: User-only decisions go to the pending list
A decision only the user can make SHALL enter a pending decisions list presented once, with options, recommendation, and affected work, rather than blocking the parts of the work that do not depend on it.

#### Scenario: Blocked on a user decision
- **WHEN** the user is unreachable about the script language
- **THEN** the agent finishes every part not depending on it and lists the choice, options, recommendation, and affected work in one pending decisions list

### Requirement: Outcomes
Given a skill task in a target project,
the agent SHALL leave a skill acceptable without seeing this skill:
risk-tiered tests fixed before edits,
a conforming concrete-anchored description,
an appropriate body shape with checkable `Done when:` criteria and conditioned pointers,
lint exit 0 with warnings reasoned,
isolated CLI checks for any added or changed script,
and a test report naming observation tier or recorded skip/degradation.

#### Scenario: New release skill
- **WHEN** asked to create a skill for a project's release procedure, in a project whose agreed skills directory already exists, with subagents available
- **THEN** the result contains a `<name>/SKILL.md` under that skills directory with `name` equal to its directory, a description under 1024 characters opening on a domain term with concrete "Use when" triggers and a "Not for" partition, an appropriate body shape with checkable `Done when:` criteria, every reference linked with a load condition, lint exit 0, isolated CLI checks for any bundled script, and a report listing trigger results, outcome scores against the pre-declared rubric, baseline/rigidity checks where applicable, solver tier, observation tier, and any degradation

#### Scenario: Existing skill that never triggers
- **WHEN** asked to fix a skill the agent never loads, without subagents
- **THEN** the result changes the description to carry concrete triggers and consistent domain terms, changes the body only by what the three pruning passes remove, lints clean, runs isolated CLI checks if a script changed, and reports the test cases written and the reason they were not run

### Requirement: Script: lint_skill.py
The asset `lint_skill.py` SHALL lint a skill directory or `SKILL.md` via `--skill PATH`,
print human findings or `--json` objects (`location`, `level`, `reason`, `suggestion`),
exit 0/1/2 (clean/error or missing/bad args),
offer `--help` with an example, stay idempotent,
run via `uv` or zero-dependency `python3` (PyYAML optional),
keep existing checks,
and warn when a `references/` pointer directs unconditional loading on every run.

#### Scenario: Clean skill
- **WHEN** run on a skill whose frontmatter, structure, links, reachability, description budget, body size, and script hygiene pass
- **THEN** stdout reports the skill as passing and the exit code is 0

#### Scenario: Findings in JSON
- **WHEN** run with `--json` on a skill whose `name` differs from its directory and whose reference link target does not exist
- **THEN** stdout is a JSON array with one error per finding, each stating what is wrong and how to fix it, and the exit code is 1

#### Scenario: Description budget tiers
- **WHEN** run on three skills whose descriptions are 700, 950, and 1100 characters long
- **THEN** the first gets a mild warning (above 600), the second a strong warning (above 900), the third an error (above 1024), and only the third run exits 1

#### Scenario: Warnings only
- **WHEN** run on a skill whose description exceeds 900 characters but has no error
- **THEN** the warning is printed, stderr counts the warnings, and the exit code is 0

#### Scenario: Missing skill file
- **WHEN** run with `--skill` pointing at a directory that contains no `SKILL.md`
- **THEN** stderr says the file does not exist and the exit code is 1

#### Scenario: Bad arguments
- **WHEN** run without `--skill`, or with an existing path that is neither a directory nor a file named `SKILL.md`
- **THEN** stderr names the usage and the exit code is 2

#### Scenario: Repeated run
- **WHEN** run twice on the same unchanged skill
- **THEN** both runs print identical findings and exit codes and no file is modified

#### Scenario: Without PyYAML
- **WHEN** run with `python3` on a machine lacking uv and PyYAML
- **THEN** the simple key-value frontmatter is still parsed and the findings match those of the uv run

#### Scenario: Unconditional reference pointer
- **WHEN** `SKILL.md` contains a pointer such as "always read references/guide.md on every run"
- **THEN** stdout includes a warning advising a conditional pointer or inlining the material, and the exit code remains 0 when no error exists

### Requirement: Behavior: Execution surface fits the workload
The agent SHALL pick the lightest execution surface:
inline instructions for judgment or short variable commands;
skill `scripts/` for stateless single-skill helpers and fragile local commands;
project CLIs or task-runner recipes for cross-task local tools;
and host-registered MCP servers (Environment layer, never in `scripts/`)
only when no CLI fits: persistent state or connections,
host-managed auth, or non-shell/tool-gated access.

#### Scenario: Single-skill local helper
- **WHEN** a skill needs deterministic parsing or long flag assembly used only by that skill with no persistent state or host-managed authentication
- **THEN** the agent chooses a bundled script under `scripts/` rather than proposing a project CLI or an MCP server

#### Scenario: Cross-task local tool
- **WHEN** a local tool or JSON-emitting helper is needed across unrelated tasks and needs no persistent connection, host-managed authentication, or non-shell client access
- **THEN** the agent recommends a project CLI or task-runner recipe rather than a skill-private script or an MCP server

#### Scenario: Stateful or host-authenticated external service
- **WHEN** the capability requires persistent connections, host-managed authentication, or non-shell/tool-gated external access that no CLI provides
- **THEN** the agent notes a host-registered MCP server owned by the Environment layer rather than placing it in `scripts/` or wrapping credentials inside a skill script

### Requirement: Behavior: Guardrails pair positive actions and forbid hidden auto-chaining
Anti-prior prohibitions SHALL pair with the exact positive replacement action.
The agent SHALL NOT split one workflow into hidden auto-chained skills
or wrap trivial 1–2 command checks in atomic skills
(tighten `Done when:` first, then subagent with fallback);
extract a skill only at a distinct user intent
or for a non-trivial multi-step judgment procedure reused across workflows
via explicit handoff (shared checks use a CLI or recipe).

#### Scenario: Prohibition without replacement
- **WHEN** a draft instruction warns against an agent default such as silent fallback or deleting tests without naming what to do instead
- **THEN** the agent pairs the prohibition with the exact replacement action

#### Scenario: Sequence split tempted
- **WHEN** a multi-step skill tempts early jumping across phases
- **THEN** the agent tightens `Done when:` gates first, uses subagent dispatch with single-agent fallback if a boundary is still needed, and creates a separate skill only for a distinct external user intent or an explicit-handoff shared judgment procedure

#### Scenario: Shared judgment procedure across workflows
- **WHEN** multiple independent workflows reuse the same non-trivial, multi-step judgment procedure
- **THEN** the agent extracts deterministic checks to a project CLI or task-runner recipe and static facts to a knowledge file, and extracts the reusable multi-step judgment procedure into a dedicated skill invoked by explicit handoff or load rather than copy-pasting it across skills

#### Scenario: Trivial shared check across workflows
- **WHEN** multiple skills share a trivial one- or two-command deterministic check
- **THEN** the agent puts it in a task-runner recipe or project CLI (or keeps it inline) instead of wrapping it in an atomic helper skill

### Requirement: Behavior: Assets hold pure payloads with explicit caller inputs
Files under `assets/` SHALL hold only fixed or stable-pattern payloads
with explicit caller placeholders and expected value formats,
and SHALL NOT wrap copied payloads in how-to-use prose;
usage instructions SHALL live in `SKILL.md` or `references/`.

#### Scenario: Asset with embedded instructions
- **WHEN** an asset file combines a copied template payload with paragraphs explaining when or how to run it
- **THEN** the agent moves the usage prose to `SKILL.md` or `references/` and leaves only the payload with explicit placeholders and expected value formats
