# Security Policy

## Reporting a vulnerability

Report vulnerabilities privately
through GitHub's [private vulnerability
reporting](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)
on this repository. Please do not open a public issue.
You can expect an acknowledgement within seven days.

## Scope

- The plugin's shipped skills and agent, including every script, template,
  workflow, and command they tell an agent to run or to write
  into a target project.
- The validator: the Python script shipped in the `harness-md` skill
  and the TypeScript one this repository runs.
  Each reads a directory and resolves the relative links between its files.
- The repository's workflows, management scripts, and website.

Vulnerabilities in hub entries belong in
[hoshiori-dev/harness.hub](https://github.com/hoshiori-dev/harness.hub).
Vulnerabilities in the clients themselves (Claude Code, Codex, Antigravity),
in the tools the skills configure (OpenSpec, Spec-Kit, betterleaks),
or in the Agent Plugins and Agent Skills specifications belong
to their maintainers.

## Supported versions

The latest release tag only.
