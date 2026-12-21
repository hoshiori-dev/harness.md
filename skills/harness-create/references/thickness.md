# Thickness Per Layer

Read before presenting thickness choices in step 4,
or when the user disputes one.
A thickness is set per layer, never for the project:
real projects are mixed, and one setting for the whole project
is wrong in some part of it.

## The four words

- **omitted**: nothing is built for the layer.
  The entrypoint, where there is one, says in plain words what was
  left out, why, and when to decide again; that line belongs
  to the Knowledge layer, and the layer left out still builds nothing.
- **light**: one sentence or one entry.
- **medium**: a dedicated file or configuration, kept by convention.
- **thick**: enforced by a machine.

State this definition wherever the words are shown to the user.
Write none of the four words into a file of the project.

## Ordered traversal protocol

Walk through all seven layers in fixed build order:
`Environment` → `Knowledge` → `Feedback` → `Gates` → `Authority` → `Completion` → `Entropy`.

- **Mandatory explicit user choice.** Every layer gets an explicit user choice
  before moving to per-layer detail decisions. Never skip a layer,
  and never proactively offer to delegate remaining thicknesses;
  delegate remaining thicknesses only on an explicit user instruction.
- **Framework-determined grouping.** Follow `references/question-tools.md`
  to fit the client's question tool (one layer per call or small ordered batches
  within tool limits), always preserving the seven-layer order and updating
  later options when an earlier layer triggers a dependency below.
- **Assisted mode (conditions interview ran).**
  Hand each layer to its builder in **decide** mode first.
  Check the builder's recommendation against the layer's table below and the
  settled conditions; where they disagree, show both and recommend the one the
  conditions select. Where two rows match without a stated order, recommend
  the thicker and name both conditions. Put the recommended option first with
  its one-sentence reason. When no condition selects a row, present options
  without inventing a fallback (or mark a repo/goal default if one clearly
  leans one way).
- **Direct mode (conditions interview skipped).**
  Do not invent unasked project-management conditions.
  Whenever the stated goal or observed repository facts clearly lean one way
  (for example, an existing dev container, a deploy pipeline, a publish goal,
  or a specification tool already in the repo), mark that option first as the
  recommended default with its evidence; otherwise present the options neutrally
  from what exists today.
- **When a non-goal constrains a layer** ("no changes to CI"),
  state the non-goal in the option descriptions and recommendation.

## What every option shows

Never present bare labels (`omitted`, `light`, `medium`, `thick`) alone.
For each layer, state **what exists now** (or "nothing"),
then give all four options tailored to this project, each stating:

1. **Concrete deliverables**: the files, checks, recipes, hooks, or tools by
   name (or "nothing built; keeps current state" / "adds no new file").
   Where the decision behind a name is still open (which specification tool),
   say so and list the options rather than picking silently.
2. **Impact on this project**: what choosing it changes in practice —
   the protection or capability gained, the workflow or maintenance overhead
   added, or the exposure and rework risk left open.
3. **Marks and basis**:
   - Keeping what the project already uses stays unmarked and notes that it
     adds no new overhead.
   - Leaving a layer out carries the `left out` mark and states the reopen
     event (from the builder or proposed by you for user confirmation).
   - Introducing a hook, routine, required step, or program the project lacks
     carries the `new workflow` and/or `new tool` mark.
   - Repeat what a builder notes as given up (e.g., no pre-agreement before
     unattended work starts).

Once the user chooses a thickness in direct mode (or changes a recommended
thickness in assisted mode), hand that layer to its builder in **decide** mode
with the confirmed thicknesses so its open/settled sub-decisions reflect the choice.

## The layers

### Environment

Where the agent runs and what it can reach.

| Thickness | What it means here | Project impact (protection, cost, risk) | Conditions / signals that favour it |
| --- | --- | --- | --- |
| omitted | nothing built: agents run where the session already runs, with what it already holds | zero setup or maintenance cost; gives up boundary documentation and isolation if credentials or sensitive files are in reach | short-lived project with nothing sensitive in reach and no exposure observed |
| light | host or existing environment as-is; each token and scope named in one entrypoint sentence; non-interactive defaults exported by the task runner | keeps current speed with minimal upkeep; prevents hung prompts, while credentials and filesystem writes remain unisolated | short-lived project with nothing sensitive in reach; simple host workflow |
| medium | a declared dev container shared by people and agents, an environment knowledge file, hard read-only files kept by convention, open network | reproducible setup and clear tool boundaries; adds container config upkeep while open network still relies on agent discipline | person reviews each result while agents hold credentials or mistakes cost work; container already in use |
| thick | restricted container or VM, deny-by-default network allowlist, hard read-only files on read-only mounts, token restricted off default branch | machine-enforces filesystem, network, and token isolation; highest environment setup and network allowlist maintenance | agents unattended or triggered by untrusted input; wrong change reaches production, user data, or money |

### Knowledge

The entrypoint, the knowledge files read on demand, and the routes between them.

| Thickness | What it means here | Project impact (protection, cost, risk) | Conditions / signals that favour it |
| --- | --- | --- | --- |
| omitted | no entrypoint and no knowledge files; agents work from code and human docs | zero doc upkeep; agents guess non-standard conventions and other layers lose their entrypoint home | only when nothing non-standard exists and every other layer is omitted |
| light | one root `AGENTS.md` (up to ~200 lines), no knowledge folder; client-specific files only import it | fast to maintain in one place; no route structure if practices grow, risking context bloat later | one maintainer, short horizon, watched sessions, little non-standard practice |
| medium | root `AGENTS.md` (~100 lines, never over 120) with routing table, on-demand knowledge files, and skills folder | keeps session startup light while preserving deep procedures on demand; requires maintaining routes as docs evolve | maintained past a quarter, several people, or recurring non-standard workflows |
| thick | medium, plus machine check failing on broken routes, unrouted knowledge files, missing recipes, or entrypoint over budget (requires Entropy and Gates not omitted) | stops silent doc/route rot automatically; adds CI check maintenance and strict entrypoint line discipline | maintained for years, many contributors, unattended agents, or costly mistakes |

### Feedback

What an agent can run and observe to verify its own work.

| Thickness | What it means here | Project impact (protection, cost, risk) | Conditions / signals that favour it |
| --- | --- | --- | --- |
| omitted | nothing built; closing report states nothing is runnable and lists what humans verify | zero test-harness work; agents stop at "looks done" and humans become the test runner | repository with nothing executable |
| light | fast and full checks as two task-runner entries over existing commands, named in entrypoint, plus one sentence on manual checks | gives agents one clear verification entry with tiny upkeep; lacks scoped fast loops or runtime observation | discarded within weeks or minimal scriptable surface |
| medium | fast/full checks, seconds-fast scoped test, start/check/stop/smoke recipes, and verification knowledge file | fast agent self-correction without waiting for full runs; adds recipe and verification-doc upkeep | kept beyond weeks, cheap mistakes, attended sessions |
| thick | medium, plus browser/device driver or queryable logs/smoke requests, unattended session-start check, and PR/MR evidence (non-blocking) | agents verify live runtime behaviour before handoff; highest tooling and recipe maintenance cost | kept beyond weeks with unattended agents or costly wrong changes |

### Gates

What blocks a defect whether or not the agent looked.

| Thickness | What it means here | Project impact (protection, cost, risk) | Conditions / signals that favour it |
| --- | --- | --- | --- |
| omitted | no hook and no CI check | zero hook latency or CI setup; exposes repo to leaked secrets, broken formatting, and failing commits | only when no agent commits; while any agent commits, challenge once and keep at least light |
| light | formatter and secret scan in commit hook and CI (if remote exists); lint, typecheck, and tests deliberately not gated | stops secret leaks and formatting noise fast; logic or type regressions can still land on commits | wrong change costs only a revert; throwaway; single maintainer |
| medium | light, plus lint, typecheck, and tests in CI and full recipe (in hook when fast), plus checks knowledge file; non-required | catches broken builds/tests automatically in CI; adds hook/CI runtime and config maintenance | wrong change costs real cleanup, team > 1, or maintained past one release |
| thick | medium, plus enforceable structure checks, one required summary gate, and agent-turn hook running fast recipe where supported | blocks defects from merging or lingering across turns; highest CI/hook latency and check upkeep | wrong change hits production/users/money, unattended agents, or protected default branch |

### Authority

What an agent may do without asking, and the platform lifecycle.

| Thickness | What it means here | Project impact (protection, cost, risk) | Conditions / signals that favour it |
| --- | --- | --- | --- |
| omitted | nothing built; agents act under each client's own defaults | zero policy setup; behaviour varies by client and risks unreviewed pushes, attribution, or unsafe commands | only when no agent can write to the repository or its remote |
| light | core sentences in entrypoint always-on rules (reversibility classes, pre-authorisations, refusals, commit style) | consistent ground rules with almost no upkeep; enforced only by prompt compliance | throwaway project or single watched session |
| medium | light, plus written policy file with checkpoint/commit rules; on hosted remotes also platform doc, labels, forms, templates, project skill, convention-kept protections | clear team and platform lifecycle with repeatable workflows; protections depend on convention, not machine locks | kept repository where clients lack permission files or platform plan cannot enforce branch rules |
| thick | medium, plus machine-refusing per-client permission files (allow/deny, no "ask"), refusing checkpoint recipes, and enforced branch protection, required check, and label sync | prevents destructive local/remote mistakes mechanically; requires syncing client permission files and remote settings | kept repo that agents commit to, unattended agents, multiple contributors, or high mistake cost |

### Completion

How a change is agreed before work and how done is decided.

| Thickness | What it means here | Project impact (protection, cost, risk) | Conditions / signals that favour it |
| --- | --- | --- | --- |
| omitted | nothing; plan mode aligns goal and Feedback/Gates define done | zero spec overhead and maximum flexibility for exploration; gives up written acceptance baselines | change goal cannot be stated upfront; or watched short-lived prototype with cheap mistakes |
| light | one entrypoint entry: agree behaviour changes in plan mode with four answers in conversation, end with full check | aligns intent before coding with negligible overhead; agreement stays ephemeral in chat history | goal roughly known without spec tool; or solo maintainer with single-session changes |
| medium | knowledge-base spec contract plus spec tool or per-change `SPEC.md`/`PLAN.md` with checkable scenarios, approved in conversation | durable checkable acceptance criteria across sessions; introduces spec authoring and archive/update workflow | maintained past one release, costly mistakes, or spec tool already in use |
| thick | medium, plus approval recorded on PR/MR (human label), machine carrier validation, and merge check blocking until frozen | audits spec approval before merge automatically; adds formal review/label/freeze steps on every change | several committers, outside contributors, or unattended agents |

Whether the goal can be stated (when settled) is read first:
"no" recommends omitting Completion, and "roughly" recommends light where no
specification tool is in use, whatever the horizon.
A specification tool already in use is marked as a default for medium when the
interview was skipped, or asked against omitting when the goal cannot be stated.
Otherwise try in order: omitted, thick, light, medium; when none matches, present
options without inventing a fallback.
How agents review a finished change is settled in Completion's sub-decisions;
where agents review changes, note that omitting the layer still leaves review
rules unbuilt.

### Entropy

What keeps the harness true to the code.

| Thickness | What it means here | Project impact (protection, cost, risk) | Conditions / signals that favour it |
| --- | --- | --- | --- |
| omitted | nothing built | zero maintenance overhead; harness docs, routes, and checks can silently drift out of sync | discarded within a quarter and only author relies on conventions |
| light | one drift sentence in entrypoint; no table, self-check, or routine | reminds agents to fix drift inline with zero scripting cost; no automated detection of broken routes | single maintainer, no release in sight, kept past a quarter |
| medium | keep-in-sync section (dispositions, ruling rule, sync table/skills) plus non-blocking self-check in recipe and CI | catches broken links, paths, and missing mirrors automatically without blocking merges; requires keeping sync rules current | maintained past one release or > 1 person relies on conventions, with cheap mistakes |
| thick | medium, plus required CI gate on the self-check and a dated periodic reclamation routine | forces harness accuracy before merge and schedules cleanup of stale rules; adds blocking CI and periodic review overhead | maintained for years, heavy harness, costly mistakes, or unattended agents |

## Labels are evidence

A label ("a research repo", "production", "just a prototype")
is evidence for the conditions and never a thickness.
When the user offers one as a thickness ("keep everything light"):

1. Say which conditions the label suggests and show them as inferences.
2. Walk through the layers with concrete options and project impacts.
3. Before accepting light or omitted for a layer that guards something
   costly (the data of a research repository, a published package,
   credentials), ask what a wrong change to that thing costs.
4. Adopt the user's answer. Challenge once when the evidence contradicts it.

Typical mixes, as a sanity check and never as a preset:

- A research repository with a data pipeline that must not break:
  Gates and Entropy follow the pipeline's cost and horizon; the rest is light.
- An `experiments/` directory inside a production repository: the reverse;
  the layer's decisions exempt the directory by name.
- A production project with one maintainer who watches every session:
  Knowledge and Authority one step thinner than the cost alone suggests;
  Gates unchanged.
- A prototype discarded within a quarter: Entropy omitted, Completion omitted
  or light, Gates light.

## Dependencies between layers

Show these immediately when choosing an earlier layer constrains later layers:

- Knowledge omitted leaves no entrypoint:
  every other layer's one sentence and every route has no place.
- Entropy omitted: no check holds the entrypoint's size, routes, or links,
  so Knowledge cannot be thick, and no update table is kept.
- Gates omitted: Knowledge, Completion, and Entropy cannot be thick,
  because nothing runs or requires their validation.
- Environment thick allows Authority a wider allow list;
  Environment omitted or light with unattended agents needs Authority
  at medium or above.
- No hosting platform: Gates has no CI part
  and Authority no platform part, whatever their thickness.
