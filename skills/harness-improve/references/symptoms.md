# From Symptom to Layer

Read when the user reported a symptom:
something agents keep doing, or keep failing to do.
A symptom is where the harness shows;
the cause is usually one layer earlier than it looks.
For each symptom, check the causes in order
and stop at the first the evidence supports.

| Symptom | Check, in order |
| --- | --- |
| Agents keep missing a convention | Is it written anywhere an agent loads (Knowledge: no route, or a route with no condition)? Is a host entry file (`CLAUDE.md`, `GEMINI.md`) hiding or duplicating `AGENTS.md`? Is the entrypoint over budget, so the rule is buried? Could a formatter, linter, or check enforce it (then it belongs in Gates, not prose)? Does another file contradict it? |
| Agents follow an outdated command or path | Where is the stale copy, and how many copies exist (Entropy: no sync rule, no self-check)? Is the command documented instead of pointed to (Knowledge)? |
| A check gets bypassed | How long does it take (Gates: too slow before commit)? Does its failure message say how to fix the problem? Do the permission files allow the bypass (`--no-verify`) (Authority)? Does it fail for reasons unrelated to the change? |
| CI goes green with a job skipped | Is there one aggregate check that fails when a job did not run (Gates)? Is that check required on the platform (Authority)? |
| Permission prompts pile up | Are common safe commands missing from the allow list (Authority)? Are there "ask" entries? Is there no isolated environment, so nothing can be allowed widely (Environment)? |
| An agent did something outward nobody approved (pushed, commented, deleted) | Does a permission entry allow it (Authority)? Is the rule only prose? Does the token permit it when the policy forbids it (Environment)? |
| Agents report work as done that does not work | Can the agent run the thing and see the result (Feedback)? Is "done" defined beyond "tests pass" (Completion)? Is the scoped test command fast enough to be used? |
| Agents never stop, or over-build | Are non-goals agreed before work (Completion)? Is there an acceptance the agent can observe? |
| Agent review rounds never end, reviewers keep reporting problems nobody could reach, or review fixes keep making code or text longer | Does any file say what a review is judged on: per component, the typical use and who can supply input (Completion)? Does the brief given to reviewers carry it? Is there a rule that ends a review, other than "no findings"? A stricter reviewer or more rounds is never the repair. When the long reviews are a person's, propose nothing: a review basis guides agent reviewers. |
| Agents stop and ask about everything | Is reversible local work stated as never needing a question (Authority)? Is there a way to queue a decision and continue? |
| Commands hang | Pager, prompt, or watch mode not disabled (Environment)? |
| A project skill never loads, or loads on the wrong task | Does its description lack concrete artifact, object, or symptom triggers, rely on bare generic verbs, or omit a `Not for` sibling partition? Would a bare floor-tier agent already succeed without it? Is a critical procedure left to description matching instead of an entrypoint route (Knowledge)? |
| A project skill rushes a step, works shallowly, or turns brittle on stronger models | Does the step lack a checkable, exhaustive `Done when:` criterion? Does a reference pointer lack a load condition or direct unconditional loading? Are judgment calls over-choreographed instead of stated as constraints with `why`, or split into hidden auto-chained helper skills? |
| Two agents overwrite each other | Do several agents write at once? If so: worktrees, branch ownership, one coordinator for platform writes (Authority, Environment) |
| The harness keeps drifting after each repair | No trigger for sync in both directions, no self-check in CI, no periodic clean-up (Entropy) |

## Every copy

A complaint names one place. The same stale fact is usually copied
in two more: search the whole repository for the command, path, or rule
and list every location in one finding.

## Choosing the proposed fix

Propose the cheapest mechanism that makes the failure impossible or visible,
in this order of preference:

1. a type, schema, or assertion in the code;
2. a deterministic check (formatter, linter, hook, CI);
3. a narrower environment or permission;
4. an always-on rule in the entrypoint;
5. a routed knowledge file or project skill.

Restating a rule more forcefully or adding emphatic adjectives is not on the list.
Pair any anti-prior prohibition with the exact positive replacement action,
and tighten checkable `Done when:` boundaries instead of dead-end bans:
a rule an agent missed three times is in the wrong place or lacks a concrete replacement,
not in the wrong tone.

## Writing it up

For each symptom: the symptom in the user's words;
where it was found or reproduced; the findings that explain it;
the layer that owns the fix.
A symptom nothing explains is reported as unexplained,
with what was checked.
