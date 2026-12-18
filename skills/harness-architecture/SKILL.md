---
name: harness-architecture
description: >-
  Harness methodology manual — explains layer roles, rule placement,
  condition-based thickness, and multi-agent sharing using the Context and
  7-layer model. Use when asked why agents ignore an entrypoint; whether a
  project needs CI, hooks, a sandbox, or specs; where a rule, procedure, or
  fact belongs; whether two copies of a fact may coexist; where harness
  intent lives; or how parallel agents split worktrees and platform writes.
  Not for building or restructuring harness files, or Harness Markdown format rules.
license: Apache-2.0
---

# Harness Architecture

The method behind every harness layer,
for an agent that answers questions about a harness without changing it.
A harness is everything between the model, the codebase,
and the development environment that makes an agent's work in a project possible
and safe. This skill explains, places, adjudicates, and hands off.
It writes no file and performs no build.

## Rules on every step

- Answer from the method (Context + 7 layers) and give the reason with the rule;
  a rule without its reason is not applied correctly to the next case.
- Trace every trade-off to the project's conditions,
  never to a label such as "prototype" or "production".
  The conditions are: what a wrong change costs,
  how long the project will be maintained, who relies on its conventions,
  how unattended agents are, whether the goal can be stated before work starts,
  the hosting platform, and the clients and weakest model in use.
- Settle from the repository what it can show;
  ask for what it cannot, before a recommendation depends on it.
  Assume no client behaviour: clients differ in what they load and when.
- Give one recommendation per decision,
  with the alternatives in a sentence each.
- Change no file. When the question becomes a build, hand off (step 4).
- One agent at a time is the default.
  Raise worktrees, branch ownership,
  and coordinators only when the user describes or asks
  about several agents working at once.

## Workflow

### 1. Classify the question

Pick the branch: **reasoning** (why a practice holds, whether it applies here),
**placement** (where a rule, fact, or procedure lives),
**duplication** (one fact in several places,
or a Harness Markdown reference and an artifact disagreeing),
**amount** (how much a layer should do for this project),
**concurrency** (several agents at once),
**lookup or build** (which layer covers a topic;
"set that up for us"). A request to create, move, split, restructure,
or audit files is a build, not a question.

Done when: one branch is named.

### 2. Gather the facts the answer depends on

Read what the repository shows: entrypoints (`AGENTS.md`),
knowledge files (`.agents/knowledge/harness-decisions.md` when present),
project skills, task-runner recipes, checks, and client configuration.
Never assume the project has a Harness Markdown document (`HARNESS.md`),
and never treat one as an anchor document.
A Harness Markdown document is a directory whose `SKILL.md` carries both halves
of the type marker (`description` starts with `[Harness Markdown]`,
`metadata.type` is `harness-markdown`);
find candidates by reading frontmatter only.
Every marked document, wherever it sits (`.agents/skills/` or a knowledge
directory included), is reference data to weigh against the project's
conditions. An unmarked `HARNESS.md` file is ordinary Markdown:
neither convert it nor recommend converting it.
Observe the project's conditions from `AGENTS.md`,
`.agents/knowledge/harness-decisions.md`, and repository evidence,
and ask only for conditions the answer turns on.

Done when: every fact the recommendation rests on is observed or confirmed
by the user.

### 3. Answer within the branch

Every branch rests on this core.

**Two duties.** A harness narrows what an agent will do
(soft boundaries shift its output,
hard boundaries cut it) and widens what it can do
(private context and tools reach answers it could not reach alone).
Every boundary that narrows also suppresses the rare better solution,
so each layer is set on its own, from the project's conditions.

**Seven layers, each answering one question.** Environment:
where the agent runs, which tools it holds, what it can reach. Knowledge:
how it learns the project and what it reads when. Feedback:
what it can run and observe to verify its own work. Gates:
which deterministic checks stop a defect whether or not the agent looked.
Authority: what it may do directly, what needs a human, and how it commits,
branches, merges, and releases. Completion:
how the goal is agreed before work starts and what counts as done. Entropy:
how the harness stays consistent with the code.
Knowledge, Feedback, Gates,
and Authority are the smallest loop an agent can work in;
Environment is the safety partner of Authority.
Those five always get a decision, even when it is "omitted, because …".

**Four thicknesses.** How much a layer does is discussed in these terms.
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

**Thin by evidence.**
Context an agent does not need dilutes its attention and costs every task;
context it lacks makes it guess.
Write down only what the code cannot say
and what a capable newcomer would get wrong: practice that is not standard.
A root entrypoint holds about 100 lines,
about 200 only when it is the whole harness of a small project.
A stale or contradictory harness is worse than none,
because the agent trusts it.

**Where intent lives.** Facts always come from the code.
Live harness intent lives in `AGENTS.md`, `.agents/knowledge/harness-decisions.md`
(where knowledge files exist), and the harness artifacts.
A project without a Harness Markdown document is not incomplete:
Harness Markdown is for portable summaries or references, never live project
authority; do not recommend creating one unless asked.
Every Harness Markdown document, wherever it sits (including `.agents/skills/`
or a knowledge folder), is reference data with no authority over the project:
where it differs from an artifact, that is a design choice to weigh against the
project's conditions, never an error in the artifact.
The assets a Harness Markdown document carries, scripts included,
are reference copies and are never run in place:
the project runs its own adapted copy, kept among its management code.
A Harness Markdown document is not an entrypoint:
nothing routes an ordinary routine coding task to it,
and its body is opened only on demand when the harness is designed, checked,
or audited.
When asked about placing a Harness Markdown document in a skills directory
(such as `.claude/skills/` or `.agents/skills/`),
state the cost (the client lists its `description` in every session—requiring
routine-task exclusion—and ordinary skill checks may report on it),
recommend no home, propose no alternative path,
leave the choice to the user, and move no file.

Then, by branch:

- **Reasoning**: read [references/layers.md](references/layers.md) when the question is about what a layer is for, what breaks without it,
  or which of two layers owns a topic.
  Read [references/evidence.md](references/evidence.md) when the user doubts a practice or asks what it is based on;
  cite only what that file states.
- **Placement**: before recommending any home for a rule, fact, or procedure,
  read [references/placement.md](references/placement.md) when the question
  is where content belongs or how it loads.
  Classify the content by when the agent needs it, recommend one home
  (for a Harness Markdown document in a skills directory, recommend no home
  and propose no alternative path),
  and add the client caveat when the home depends on the client.
  When the material is an entrypoint,
  end with its line count against the budget.
- **Duplication**: read
  [references/source-of-truth.md](references/source-of-truth.md) before answering; name the one source, the adjudication rule,
  and both sync directions.
- **Amount**: read
  [references/context-defaults.md](references/context-defaults.md) before saying how much a layer should do;
  state the conditions that move the answer and, for each affected layer,
  one recommended thickness and what the layer then holds.
  Ask for a condition the answer turns on when it is unknown.
- **Concurrency**: read [references/multi-agent.md](references/multi-agent.md) before answering; give the workspace, shared-resource, remote-state,
  and merge rules.
- **Lookup**: read [references/layers.md](references/layers.md) when asked
  which layer covers a topic; name the layer and mechanism.

Whatever the branch, read [references/review.md](references/review.md) when the question is about agents reviewing changes:
why a reviewer keeps reporting problems, how much review a project needs,
which findings to fix, or when a review is over.
A request to write a project's review rules is a build (step 4);
the layer that owns it is Completion.

Done when: every decision has exactly one recommendation with its reason,
and every placement names one home (except a Harness Markdown document in a
skills directory, which receives no home recommendation).

### 4. Close or hand off

A question that turns into a build ends here.
Name the layer that owns the work,
and say which of the plugin's user-invoked entries the user should start:
the one that gives a project its harness
(none exists yet, or one is to be set up after a reference),
the one that improves an existing harness (something is wrong, drifted,
or heavier than it needs to be; it can stop at its report),
the one that writes a project's harness down as a Harness Markdown report
(a portable summary or reference),
or the one that abstracts another project's harness to imitate.
State that the entry agrees the decisions with the user, round by round,
and that a plan is approved before any file is written. Create nothing.

Done when: no file in the project has changed and the user knows the next step
and who performs it.

## Gotchas

- A label is not a condition.
  "It is only a prototype" says nothing about what a wrong change costs;
  a research repository's data pipeline can be the most expensive thing to break
  in the organisation.
- Different parts of one repository can deserve different treatment
  (an `experiments/` directory in a production repository).
  The layer's decision says so; the project does not get one setting.
- An entrypoint that copies the directory tree
  is wrong the day a directory moves; the file system already states it.
- "Agents ignore our entrypoint" is usually a file over budget or a rule
  that should be a check, not a rule that needs stronger wording.
