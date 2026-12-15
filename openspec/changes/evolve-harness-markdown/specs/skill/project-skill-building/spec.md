# Spec Delta

## MODIFIED Requirements

### Requirement: Triggering
The description SHALL load the skill when the user asks to write, improve, review, prune, or diagnose a skill for agents in the project they are working in, including indirect phrasings about an agent instruction package misbehaving, and SHALL NOT load it for application code, human documentation, knowledge files or entrypoints, Harness Markdown documents, non-agent uses of the word "skill", or editing the skills this plugin itself ships.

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

#### Scenario: Harness Markdown document near miss
- **WHEN** the user says "Write a Harness Markdown report describing our repository's harness decisions and premises"
- **THEN** the skill does not load

#### Scenario: Plugin's own skill near miss
- **WHEN** the user says "Tighten the description of skills/harness-build/SKILL.md so it stops firing on unrelated requests" while working inside this plugin's repository
- **THEN** the skill does not load and the repository's own skill-quality guidance applies

### Requirement: Script: lint_skill.py
The asset `lint_skill.py` SHALL lint a skill directory or `SKILL.md` via `--skill PATH`, print JSON or human findings (`location`, `level`, `reason`, `suggestion`), exit 0/1/2, offer `--help`, stay idempotent, run via `uv` or `python3`, warn on unconditional `references/` pointers, and skip operational body-size warnings when `SKILL.md` carries `[Harness Markdown]` and `metadata.type: harness-markdown` while still checking Agent Skills frontmatter and link rules.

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

#### Scenario: Harness Markdown long body
- **WHEN** `lint_skill.py` runs on a `SKILL.md` over 500 lines whose `description` starts with `[Harness Markdown]` and whose `metadata.type` is `harness-markdown`
- **THEN** it reports no operational body-size warning and still checks Agent Skills frontmatter and link hard rules

#### Scenario: Harness Markdown with broken frontmatter or link
- **WHEN** `lint_skill.py` runs on a Harness Markdown directory whose `name` differs from its directory or whose Markdown link target does not exist
- **THEN** it reports the frontmatter or link error and exits 1

## ADDED Requirements

### Requirement: Behavior: Operational skills stay compressed and separate from Harness Markdown
The agent SHALL keep every operational project skill under 500 lines and 5,000 tokens in compressed agent-facing form, and SHALL NOT author Harness Markdown documents (handing those to the format skill by role).

#### Scenario: Operational skill exceeds body budget
- **WHEN** a drafted operational project skill exceeds 500 lines or 5,000 tokens
- **THEN** the agent compresses it, moves branch detail to `references/`, or splits distinct workflows so the operational `SKILL.md` stays under budget

#### Scenario: Harness Markdown authoring requested
- **WHEN** a request asks to write a free-form Harness Markdown design report inside a project's skills directory
- **THEN** the agent declines to author it as an operational project skill and hands it off to the format skill by role
