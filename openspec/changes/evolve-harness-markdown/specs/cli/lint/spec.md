## ADDED Requirements

### Requirement: Validator warnings
The validator SHALL report as warnings `key-unknown`, `key-allowed-tools`,
`link-missing`, and `file-unreachable`.
`key-allowed-tools` SHALL be reported only for a string value;
any other value is `key-type` alone.

#### Scenario: Warnings only
- **WHEN** a document's only problem is a top-level `version: "1.0"`
- **THEN** the validator prints a `key-unknown` warning whose message points to `metadata.version`, and exits 0

#### Scenario: Allowed tools present
- **WHEN** the frontmatter states `allowed-tools: Read`
- **THEN** the validator reports the warning `key-allowed-tools` and no `key-unknown`

#### Scenario: Allowed tools that is not a string
- **WHEN** the frontmatter states `allowed-tools` as a list
- **THEN** the validator reports the error `key-type` and no `key-allowed-tools`

#### Scenario: Link that does not resolve
- **WHEN** `SKILL.md` links to `references/gates.md` and the directory has no such file
- **THEN** the validator reports the warning `link-missing` on the line of the link

#### Scenario: File no link reaches
- **WHEN** the directory holds `scripts/check.py` and no link read by the validator targets it
- **THEN** the validator reports the warning `file-unreachable` for `scripts/check.py`

## MODIFIED Requirements

### Requirement: Errors
The validator SHALL report as errors: `encoding-invalid`, `main-file-missing`,
`frontmatter-missing`, `frontmatter-invalid`, `key-missing`, `key-type`,
`key-duplicate`, `name-format`, `name-length`, `name-directory`,
`description-length`, `compatibility-length`, `marker-prefix`, `marker-type`,
and `metadata-value`, as defined by `format/document` and `format/frontmatter`.
Nothing about the body is an error.
A frontmatter that is never closed SHALL be the only finding of its directory.

#### Scenario: Frontmatter never closed
- **WHEN** a `SKILL.md` opens with `---` and has no later line holding only `---`, and the directory holds a file no link reaches
- **THEN** the validator reports `frontmatter-invalid` on line 1 and nothing else for that directory

#### Scenario: File with no frontmatter and no headings
- **WHEN** a directory's `SKILL.md` contains only a paragraph of text
- **THEN** the validator reports the error `frontmatter-missing` and nothing about headings or sections

#### Scenario: Several problems in one file
- **WHEN** a `SKILL.md` lacks `description`, has an undefined key, and has a broken relative link
- **THEN** every problem is reported in one run, ordered by line

#### Scenario: Directory without a main file
- **WHEN** the validator is given a directory that holds `README.md` and no `SKILL.md`
- **THEN** it reports the error `main-file-missing` and nothing else about that directory

#### Scenario: Description without the marker
- **WHEN** a `description` is `A harness design for small libraries.`
- **THEN** the validator reports the error `marker-prefix`

#### Scenario: Description absent
- **WHEN** the frontmatter has no `description`
- **THEN** the validator reports `key-missing` for it and no `marker-prefix`

#### Scenario: Type marker absent or different
- **WHEN** the frontmatter has no `metadata`, a `metadata` without `type`, or `metadata.type: harness-design`
- **THEN** the validator reports the error `marker-type`

#### Scenario: Name differs from the directory
- **WHEN** the `SKILL.md` in the directory `team-harness` states `name: my-design`
- **THEN** the validator reports the error `name-directory`, naming both

#### Scenario: Name outside the character rules
- **WHEN** a `name` is `my_design`
- **THEN** the validator reports the error `name-format` and exits 1

#### Scenario: Metadata value that is not a string
- **WHEN** a key in `metadata` holds a list, a nested mapping, or `1.0` without quotes, which YAML reads as a number
- **THEN** the validator reports the error `metadata-value` for that key

#### Scenario: Metadata that is not a mapping
- **WHEN** the frontmatter states `metadata: harness-markdown`
- **THEN** the validator reports the error `metadata-value` and no `marker-type`

#### Scenario: Marker prefix written without quotes
- **WHEN** a line reads `description: [Harness Markdown] A design`, which YAML reads as a malformed list
- **THEN** the validator reports the error `frontmatter-invalid`, and its message says to quote the value or use a block scalar

#### Scenario: Empty compatibility
- **WHEN** the frontmatter states `compatibility: ""`
- **THEN** the validator reports the error `compatibility-length`

#### Scenario: Main file in another encoding
- **WHEN** `SKILL.md` is not valid UTF-8
- **THEN** the validator reports `encoding-invalid` for it and nothing else about the directory

#### Scenario: Linked file in another encoding
- **WHEN** a Markdown file reached from `SKILL.md` is not valid UTF-8
- **THEN** the validator reports `encoding-invalid` for that file, reads no link from it, and checks the rest of the directory

#### Scenario: Description over the limit
- **WHEN** a `description` is 1025 characters long
- **THEN** the validator reports the error `description-length`

#### Scenario: Compatibility over the limit
- **WHEN** a `compatibility` is 501 characters long
- **THEN** the validator reports the error `compatibility-length`

### Requirement: Things never reported
The validator SHALL report nothing about the contents of `metadata` beyond
`type` and the rule that every value is a string, about any heading
(missing, multiple, repeated, or ordered), about the prose of any file, about
the length of any file, or about where the directory sits.

#### Scenario: File without any recommended section
- **WHEN** a `SKILL.md` has valid frontmatter and custom non-English headings with no level-one title
- **THEN** the validator reports nothing

#### Scenario: Heading outside the vocabulary
- **WHEN** a `SKILL.md` has multiple level-one headings and repeated custom headings in any order
- **THEN** the validator reports nothing about them

#### Scenario: Metadata keys the format does not define
- **WHEN** `metadata` holds `version: alpha`, `tags: a, b`, and a key written twice, beside `type: harness-markdown`
- **THEN** the validator reports nothing about `metadata`

#### Scenario: Headings in a linked file
- **WHEN** a file reached from `SKILL.md` has two level-one headings and repeated second-level headings
- **THEN** the validator reports nothing about that file's headings

### Requirement: Arguments, exit status, and options
The validator SHALL require one or more arguments, each a directory or path of
a `SKILL.md` standing for its directory, and treat no path or any other path
as a bad argument. It SHALL exit 0 when no error was found, 1 when an error was
found, and 2 on bad arguments. `--strict` SHALL make warnings exit 1 as well;
`--json` SHALL print findings as JSON, one object per directory, each finding
carrying a `file` relative to that directory beside its line.

#### Scenario: Strict mode
- **WHEN** the validator runs with `--strict` on a directory that has one warning and no error
- **THEN** it exits 1

#### Scenario: Conforming directory
- **WHEN** the validator is given the directory `my-design`, whose `SKILL.md` states `name: my-design`, a `description` starting with `[Harness Markdown]`, and `metadata.type: harness-markdown`, and links to every other file in the directory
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
- **WHEN** `just harness-md-lint` or the shipped validator runs with no path
- **THEN** it prints a diagnostic on stderr, validates nothing, and exits 2

## REMOVED Requirements

### Requirement: Warnings
**Reason**: Two scenarios of `Warnings` (`Section repeated three times` and `Section repeated across files`) tested `section-duplicate`, which is retired along with heading warnings.
**Migration**: Replaced by `Validator warnings`, keeping `key-unknown`, `key-allowed-tools`, `link-missing`, and `file-unreachable`.
