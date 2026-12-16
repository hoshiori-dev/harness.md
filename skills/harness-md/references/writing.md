# Writing a Harness Markdown Report

Read when writing or revising any Harness Markdown (`HARNESS.md`) prose,
a composable component, a description, a linked file beside `SKILL.md`, or an asset.
Every document uses the same engineering-report standard:
a reader with only this directory can build what it describes, understands why
each mechanism exists under the stated premises, and knows what was deliberately
left out.
The format enforces no line limit, no required first-level title, and no fixed
heading list: write natural headings and connected prose in the same language as
the request, covering only the topics in scope.

## Frontmatter

`name` identifies the design, not the project's repository:
a reusable design is named for what it is (`solo-library`),
and a report of a specific project may use a project-derived name.
It equals the directory name, so the two change together.

`description` is written as a block scalar (`description: >-`),
starting with `[Harness Markdown]` on the next line, followed by:

- **Scope and premises:** what harness or topic the document covers and the kind
  of project or conditions it assumes;
- **On-demand use:** when to open the body (for harness design, comparison,
  or audit);
- **Routine-task exclusion:** explicitly state that ordinary routine coding
  tasks do not load it.

Write `description` for someone deciding from frontmatter alone whether to open
the body. Never stack "use when" trigger keywords or summarise every layer
inside it.

`metadata.type` is always `harness-markdown`.
`metadata.version` is the author's version as a quoted string (`"1.0"`);
leave it out when none was given.
Keep any other `metadata` key only when requested, as a single string
(comma-separated string for lists).

No validator checks the wording of `description`:
weak prose is writing advice, never a validator finding.

## Files beside `SKILL.md`

One `SKILL.md` is the default.
Split content into linked files only when the user asks or size warrants it:

- Link every file with a relative path inside the directory
  (`references/gates.md`, never `../` or an absolute path) from `SKILL.md` or
  a Markdown file reached from it, with one sentence stating what it covers.
- An unlinked file draws `file-unreachable` and a broken relative link draws
  `link-missing`.
- Optional directory names: `references/` for prose, `scripts/` for scripts,
  `assets/` for templates and configuration.
- Linked Markdown files need no frontmatter, and their headings are free.

## Assets

An asset is a script, template, or configuration sample beside the prose.
Include one only when the user supplies it; never invent one.
Keep the design self-contained in prose so a reader who ignores every asset
can still build what is described.
Link each supplied asset from `SKILL.md` with a sentence explaining what it
is for, and hold it to four rules the validator does not check:

- **About the topic:** implements or illustrates a mechanism in the report.
- **Independent of one project's content:** no repository paths, names,
  addresses, or credentials from a specific repo unless the user keeps them
  explicitly; name project-specific parts and generalise them when agreed.
- **Stable:** avoids ephemeral dates, temporary URLs, or private pins.
- **Clear replacements:** where project values cannot be avoided, `SKILL.md`
  states which value in which file to replace and how.

An asset is a reference copy: never write prose telling readers or CI to run it
in place from the document's directory; describe what the project's own adapted
copy does.

## Engineering report style and causal framing

Organise the body naturally in the author's language using concise engineering
report prose—connected paragraphs and crisp tables where helpful—rather than
filling a boilerplate template:

- **Lead with scope and premises.** State what the report covers (and leaves out),
  who the harness serves, what always stays with a human, and the conditions
  that shape the design: what a wrong change costs, maintenance horizon,
  who relies on conventions, how unattended agents run, hosting platform,
  and clients or weakest model tier. Each later choice argues causally from these
  premises ("because X holds, Y is enforced by Z rather than prose").
- **Concrete, buildable details.** Name the exact files, commands, tools,
  thresholds, budgets, and permission boundaries—never vague slogans or "see repo".
- **Separate stated intent, inferences, and observations.** Cite where a stated
  reason came from, mark supplied reasons as inferences with their evidence,
  and state when a reason or condition was not observable.
- **Explicit omissions.** Say what is deliberately unmanaged or not built and why,
  so a reader never mistakes an exclusion for an oversight.
- **No plugin jargon.** Explain mechanisms in plain words; never write internal
  grades like "light", "medium", or "thick" without defining them on the spot,
  and never name this plugin.

## Coverage guide for a complete harness

When writing a whole-harness report, use natural headings in the request's
language that cover these concerns cleanly (not a fixed heading list or order):

- **Premises and boundaries:** conditions, cross-cutting invariants (each with
  where it is enforced, because an un-enforced invariant is advice), codebase
  shape expectations (tools named rather than rules restated), and key layout
  paths if needed.
- **Environment:** where agents run, filesystem/network/credential reach
  (by name and scope, never value), available tools/MCP servers/wrapped scripts,
  non-interactive defaults, and control-plane protection.
- **Knowledge:** entrypoint shape and size budget, on-demand routed files and
  load conditions, recurring procedures packaged as skills, source-of-truth rules,
  and what is left to code rather than duplicated in prose.
- **Feedback:** fast and full verification commands, scoped tests, quiet-pass /
  actionable-fail output, driving and observing the running system, clean-context
  read-back, and what only a human verifies.
- **Gates:** deterministic checks at commit, merge, and release, aggregate CI
  entry, actionable failure messages, rule against weakening checks, and what is
  deliberately not gated.
- **Authority:** free vs pre-authorised vs human-only actions, client allow/deny
  rules (avoiding needless "ask" prompts), pending-decision handling, commit and
  branch conventions, merge/release rules, platform templates/labels, and remote
  settings.
- **Completion:** how goals are agreed before work starts, approval records,
  definition of done, and handling blocked work.
- **Entropy:** bidirectional sync rules, harness self-checks, mid-task drift
  handling, and periodic cleanup if used.
- **Open questions and sources:** undecided items (what they block and who
  decides) and outside design references read by the author (whereas material
  agents read while working belongs under Knowledge).

Three boundaries resolve common overlap:

- Tool existence and reach is Environment; when an agent may use it without
  asking is Authority; using it to check a change is Feedback.
- A check an agent runs voluntarily is Feedback; the same check wired to block
  a commit or merge is Gates.
- Documents an agent reads during tasks are Knowledge; outside material the
  harness author consulted belongs in design references.

## Composable components

Write a single-topic composable Harness Markdown report so it combines cleanly
with other Harness Markdown references without colliding:

- **One topic only.** Include only decisions, causal reasons, premises,
  and examples serving the chosen topic.
  Omit general harness best practices, unrelated settings,
  adjacent rules from the same area, and unrequested global topics.
- **Topic-scoped premises.** State only the conditions that decisions
  in this component rely on;
  omit unrelated stack, client, or platform details.
- **Neutral dependencies.** When the topic relies on another part
  of a harness (a test command, a hook runner, a platform check),
  state that reliance as a neutral assumption
  rather than prescribing how that other part is built.
- **Explicit boundary.** In both `description` (after `[Harness Markdown]`)
  and the introduction, state the single topic covered,
  that the document is a composable component,
  and that everything outside the topic is left out and undecided.
- **Revising an overloaded component.** When asked to tighten a composable
  component that bundles unrelated topics or settings,
  strip the unrelated material, narrow premises to the topic's dependencies,
  and tighten `description` and the introduction.
  Treat these rules as writing guidance, never as validator findings.
