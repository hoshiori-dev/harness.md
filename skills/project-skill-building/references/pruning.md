# Pruning: the three passes

Read when running the passes over a draft,
or when weighing whether a line is default-known filler or a rare-branch guardrail.

## 1. Deduplicate

Every meaning has exactly one home.
For each rule or fact stated twice across `SKILL.md` and `references/`,
keep the copy ranked correctly on the information hierarchy
(the description keeps triggers; the body keeps shared rules;
a reference keeps branch detail) and delete or pointer-ise the rest.
Do not duplicate flags, options, or schemas already shown reliably by live
`--help` or schema inspection; cache only shared, expensive or error-prone
external traps, naming the trap.
In descriptions, synonym triggers for one branch are duplication.
Distinguish duplication from consistent domain terminology:
reusing a codebase term aligns triggers and rules; repeating a meaning by
accident bloats context.

## 2. Relevance

For every line ask: does this still bear on what the skill does?
Delete exposition, material that belongs
to a branch already disclosed elsewhere, and stale layers:
instructions for tools that changed, caveats for bugs long fixed,
examples of formats no longer used.
When in doubt whether a line is stale, test the skill without it.

## 3. No-op hunt

Sentence by sentence, not line by line:
does this sentence change behaviour versus what the least capable model
the skill carries would do unprompted?

Delete default-known filler whole rather than rewording it softer,
including `Done when:` lines on obvious atomic actions (reading a file,
running a single command, committing) that merely restate the step;
preserve `Done when:` only on steps with premature-exit risk, exhaustive
sweeps, or non-obvious boundaries, alongside explicit low-frequency safety and
edge-case guardrails that a floor-tier model could miss under context pressure.
No per-sentence draft deletion ledger is required.

The verdict is model-relative, not reader-relative.
Two people disagreeing whether a line is filler disagree about the default;
settle it by running the skill on the floor tier, not by debate.
A guardrail that looks redundant to a strong model can still prevent failure
on a weaker one, so pruning graded only against the development model ships a
skill that breaks below it.
