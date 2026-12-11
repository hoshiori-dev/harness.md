# Knowledge Files and Layout

Read when the project already has agent docs anywhere in the repository,
when deciding what a knowledge file may hold, when building the shared skills folder,
or when the user asks why the folders are laid out as they are.

## Why the layout

A client-neutral folder keeps one real copy of each skill:
Codex reads `.agents/skills/`, Claude Code reads `.claude/skills/`,
and the relative link makes them the same directory.

Building the shared layout: `mkdir -p .agents/skills .claude`,
an empty tracked `.agents/skills/.gitkeep` when the folder holds no skill,
then `ln -s ../.agents/skills .claude/skills`.
A real `.claude/skills` moves with `git mv` only where the decisions say so;
when both folders hold skills,
stop and add the merge to the pending decisions list.

Keep knowledge in the repository. Bridge an outside source (a wiki, a tracker,
vendor documentation) only when the maintained truth already lives there;
the routing row then says it is the source of truth and what agents
may read or write. Never invent an outside source or assume access to one.

## Writing a knowledge file

These rules bind knowledge files only.
A directory in the knowledge folder whose `SKILL.md` carries
the type marker of a `HARNESS.md` is one unit, not knowledge files:
write none of these rules into it, and apply none to a file inside it.

- **First line**: "Read this when …",
  naming the situation exactly as its routing row does.
  Nothing (title, front matter) comes before it.
- **One concern** per file. Two situations with disjoint readers are two files,
  or one file with sections the routing rows name.
- **Facts first**: the constraint, value, or decision in the first lines;
  the reason after it; no narrative, history, or greeting.
- **Only what code cannot state**: why, and when to read what.
  Omit standard language/tool knowledge and facts shown by code, `--help`, or task-runner recipes:
  point at the task runner for recipes and record only the why and when.
  Allow an environment fact cache only for shared, repo-scoped facts
  (such as remote platform settings, shared infrastructure, or externally managed runner/image facts not stated in repo config)
  when live lookup is prohibitively slow or noisy, and name its authoritative source so conflicts resolve against it.
  Never cache machine-local or ephemeral facts (local CPU, GPU, RAM, host OS, local paths, local container limits) in git-tracked docs;
  leave them to client local memory, a gitignored local file, or live probing instead.
- **Reserved contract filenames**: never repurpose reserved format-governed filenames
  (`DESIGN.md`, etc.) as casual notes or invent a schema for one without its specification;
  propose an ordinary knowledge filename instead.
- **Model-floor calibration**: state non-obvious project traps and checkable boundaries
  clearly for the weakest supported model tier,
  without micro-choreographing steps that make stronger models rigid.
- **Actionable guardrails**: state routine targets positively,
  pair every anti-prior or hazard prohibition with the exact positive replacement action,
  and keep a concise `why` where judgment remains.
- **Three pruning passes** before finishing any file:
  (1) deduplicate against code, recipes, and `--help`;
  (2) drop stale or off-scope sediment;
  (3) delete default-known filler sentences whole while preserving low-frequency safety and edge-case guardrails.
- **Source of truth**: when the file summarises something maintained elsewhere,
  name that source and say it wins on conflict.
- **No placeholder files**:
  create only what a current need passed the four questions for.

Procedures with ordered or branching steps are skill candidates;
facts and architecture are knowledge.

## What earns a file

Measured against real tasks,
context files that describe the repository (its layout, its stack,
how to run the tests the README already explains) do not make agents succeed
more often and make every task cost more.
Content earns a file when all three hold:

- an agent would get it wrong from the code alone (a non-standard command,
  a convention the linter cannot enforce, a decision that looks like a mistake);
- getting it wrong costs more than the read;
- some recognisable situation selects it, so a row can route to it.

Avoid over-splitting: merge small files that always load together,
and split out only what most tasks skip, weighing permanent routing-row pointer load
against an extra tool-call hop.

## Agent docs that already exist

1. **Inventory** every agent-facing doc:
   path, topic, first line, which entrypoint line reaches it.
   A marked directory is one item: its path,
   and whether the entrypoint names its `SKILL.md`; open nothing inside it.
2. **Classify** each: current, invisible, duplicated, contradicting the code,
   stale, restating the code.
3. **Decide per file**, each as a decision returned in decide mode:
   route an invisible file that earns its place
   (a routing row and a "Read this when" first line);
   merge a duplicate into the current copy;
   drop content that contradicts the code, session notes with no durable fact,
   and restatements of what code shows.
   Never route every unreached file silently.
   A removal needs an agreed decision that names the file and the user's go-ahead
   when the build reaches it.
4. **Converge in place**: move content into the chosen folder,
   converting it to the rules above as it moves,
   and update the routing table in the same change as each move.
5. **Leave public files alone**: README, CONTRIBUTING,
   and SECURITY are not knowledge files;
   route to one when agents need it, never absorb or restyle it.
