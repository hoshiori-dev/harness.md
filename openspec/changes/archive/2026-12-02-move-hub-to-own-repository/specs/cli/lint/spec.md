## MODIFIED Requirements

### Requirement: Arguments, exit status, and options
The validator SHALL take as arguments directories or paths of a `SKILL.md`,
each standing for its directory, and treat any other path as a bad argument.
It SHALL exit 0 when no error was found, 1 when an error was found,
and 2 on bad arguments. `--strict` SHALL make warnings exit 1 as well;
`--json` SHALL print the findings as JSON, one object for each validated
directory, each finding carrying a `file` relative to that directory
beside its line.

#### Scenario: Strict mode
- **WHEN** the validator runs with `--strict` on a directory that has one warning and no error
- **THEN** it exits 1

#### Scenario: Conforming directory
- **WHEN** the validator is given the directory `my-design`, whose `SKILL.md` states `name: my-design`, a `description` starting with `[HARNESS.md]`, and `metadata.type: harness-design`, has one title, and links to every other file in the directory
- **THEN** it prints no finding and exits 0, with and without `--strict`

#### Scenario: Path of the main file
- **WHEN** the validator is given `my-design/SKILL.md`
- **THEN** it reports the same findings and exits with the same status as when given `my-design`

#### Scenario: Path that is neither a directory nor a main file
- **WHEN** the validator is given an existing file `my-design/HARNESS.md` or `my-design/references/gates.md`
- **THEN** it prints what is wrong on stderr, validates nothing, and exits 2

#### Scenario: JSON finding in a file other than the main file
- **WHEN** the validator runs with `--json` on `my-design`, whose `references/gates.md` has a link that does not resolve
- **THEN** the object for `my-design` holds a finding whose `file` is `references/gates.md`, with its line and the code `link-missing`

#### Scenario: No argument in this repository
- **WHEN** `just harness-md-lint` runs with no path
- **THEN** it validates `.agents/knowledge/project-harness` and nothing else
