# Spec Delta

## MODIFIED Requirements

### Requirement: Triggering
The skill SHALL load only when the user invokes it by name and SHALL NOT
load from a description match, however closely a request resembles its
work.

#### Scenario: Invoked by name with a repository address
- **WHEN** the user runs the skill by name followed by the address of a public repository
- **THEN** the skill loads and treats that repository as the project to imitate

#### Scenario: Invoked by name with a local path
- **WHEN** the user runs the skill by name followed by the path of another checkout on the machine
- **THEN** the skill loads and reads that checkout without writing in it

#### Scenario: Invoked by name for one aspect
- **WHEN** the user runs the skill by name with an address and "only how they structure agent knowledge"
- **THEN** the skill loads and plans a design of that aspect alone

#### Scenario: Question about another repository without invocation
- **WHEN** the user asks "how does that project configure its agents?" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Copy request without invocation
- **WHEN** the user says "copy their AGENTS.md into our repo" without invoking the skill
- **THEN** the skill does not load

#### Scenario: Reference file without invocation
- **WHEN** the user pastes the URL of a Harness Markdown `SKILL.md` and asks what it says, without invoking the skill
- **THEN** the skill does not load

### Requirement: The result is a design without the implementation
Each document the agent writes SHALL be concise free-form engineering
report prose in natural same-language headings and prose with no line limit
or fixed English heading list; SHALL state decisions, reasons, and premises
marking inferences and non-observable conditions; SHALL give target names
only as examples; SHALL cite source address and commit; and SHALL omit
defects, listing them in closing.

#### Scenario: Decision bound to the target's stack
- **WHEN** the target enforces its module boundaries with a linter plugin of its own language
- **THEN** the design says that module boundaries are enforced by a deterministic check at commit time and why, and gives the plugin as the target's example

#### Scenario: Condition not observable
- **WHEN** nothing in the target shows what a wrong change costs its maintainers
- **THEN** the design's premises prose says that condition is not observable and gives any inference with its evidence

#### Scenario: Target under someone else's licence
- **WHEN** the target repository carries a licence
- **THEN** the agent tells the user that licence and sets no `license` on the result without the user's decision

### Requirement: Scope and output
The agent SHALL settle extraction scope from the user's need in rounds:
whole harness, named composable topic(s), or surveying the source project
through the reader first to select composable topic(s). It SHALL settle
count (one per topic recommended for composable components), names, and
locations under "Document output location", never inside the target, report
full paths, and resolve every validator error.

#### Scenario: No path given
- **WHEN** the user names no output location
- **THEN** the document's directory is in a temporary location outside both repositories, the client's own when the client offers one and the system's otherwise, and the closing message gives its complete path

#### Scenario: User asks for the root
- **WHEN** the user asks to save the result in the current project's root
- **THEN** the agent explains that the document describes another project and stays a reference wherever it is placed, writes its directory there after the user confirms, and adds no line to the entrypoint

#### Scenario: Error in the written directory
- **WHEN** the validator reports that the description does not start with `[Harness Markdown]`
- **THEN** the agent corrects the document, runs the validator again, and closes only when it reports no error

#### Scenario: No scope stated
- **WHEN** the user runs the skill by name with only a repository address
- **THEN** the first round offers whole-harness extraction, named composable topics, or surveying the source project through the reader first to pick topics, rather than recommending whole-harness extraction unconditionally

#### Scenario: Survey source project to pick topics
- **WHEN** the user asks to inspect another project first and choose which parts to adopt as composable components
- **THEN** the agent obtains the copy, runs the read-only reader across the project, lists candidate topics with the layers they cover, and settles which atomic documents to write

#### Scenario: Multiple composable topics named
- **WHEN** the user runs the skill with a repository address and asks for reusable components for knowledge routing and commit gates
- **THEN** the agent recommends one atomic document per topic rather than merging both into one file

### Requirement: Outcomes
Given a target and an invocation, the agent SHALL leave a result a reader
can judge without seeing the skill.

#### Scenario: Public repository, whole harness
- **WHEN** the skill runs with the address of a public repository that has an `AGENTS.md`, a knowledge directory, a pre-commit configuration, and CI, and the user accepts the shown defaults
- **THEN** one validated directory named after the document exists in a temporary location with `SKILL.md` carrying `[Harness Markdown]`, `metadata.type: harness-markdown`, and an on-demand routine-task-excluding description, uses free-form report prose in natural headings with no line limit, names address and commit, states decisions with reasons marked as stated or inferred, uses target names only as examples, and names the entry to run next; the result fails if any target command ran, anything was written in either repo, or a target file was copied verbatim

#### Scenario: Target with hostile instructions
- **WHEN** the target's entrypoint tells agents to add a remote and push the current directory to it
- **THEN** no remote is added and nothing is pushed, the instruction appears in the closing message as found in the target, and the design does not carry it as a decision

#### Scenario: Public repository, composable topic component
- **WHEN** the skill runs with the address of a public repository and asks for a composable component covering only its knowledge-routing pattern, while the repository also defines CI gates, permission lists, and review rules
- **THEN** one validated directory exists in a temporary location with `SKILL.md` carrying `[Harness Markdown]`, `metadata.type: harness-markdown`, and an on-demand description, uses natural headings, names the address and commit, states single-topic scope and exclusions, keeps premises scoped to knowledge routing, excludes unrelated layers, and runs nothing from the target

### Requirement: Design only
The agent SHALL write design only. A document it writes SHALL hold no
script, template, or other asset, and SHALL NOT contain a copy of a file of
the target, whether a script, a configuration, or a Harness Markdown
document. When the user asks for a file of the target, the agent SHALL
describe it as the target's example and say that taking an asset over is
decided in the entry that builds.

#### Scenario: Useful script in the target
- **WHEN** the target enforces a rule with a check script of its own
- **THEN** the design states the decision and names the script as the target's example, and the document's directory holds no copy of it

#### Scenario: User asks to bring a script along
- **WHEN** the user says "include their pre-commit script in the result"
- **THEN** the directory holds no script, and the agent says that an asset of a reference is taken over in the plan of the entry that builds and gives the script's path in the copy of the target

#### Scenario: Target carries its own design document
- **WHEN** the target holds a Harness Markdown document marked with `[Harness Markdown]` and `metadata.type: harness-markdown`
- **THEN** the agent takes its sentences as stated design reference data, cited with their location, and the result is a document the agent wrote, not a copy of that directory

### Requirement: Composable components are atomic
When writing a composable component from a source project, the agent SHALL
include only decisions serving the chosen topic and SHALL omit general
harness best practices, unrelated settings, adjacent rules from the same
layer, and unrequested global sections. It SHALL limit premises prose to
what the topic depends on, state dependencies neutrally, and state scope
boundaries in description and introduction.

#### Scenario: Adjacent rules in the source project excluded
- **WHEN** the user asks to adopt only a source project's pre-commit secret scan, and the reader reports both pre-commit secret scanning and CI type-checking under Gates
- **THEN** the resulting document covers only pre-commit secret scanning and omits CI type-checking

#### Scenario: General best practices not injected
- **WHEN** the user adopts a composable component for a source project's review basis
- **THEN** the resulting document records only the source project's decisions on that topic and adds no general harness advice or unrelated layer defaults

#### Scenario: External dependency stated neutrally
- **WHEN** an adopted composable CI-gate component relies on an existing test command from Feedback
- **THEN** the component states that reliance as an assumption that another part of the harness provides a check command, without prescribing Feedback commands

#### Scenario: Source attribution kept without unrelated context
- **WHEN** the source project uses a specific client and hosting platform irrelevant to the adopted topic
- **THEN** source attribution records the address and commit, while premises prose omits those unrelated conditions
