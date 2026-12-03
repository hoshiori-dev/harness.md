# Spec Delta

## ADDED Requirements

### Requirement: The method's account of review
Asked why agent review behaves as it does or how much review a project needs, the agent SHALL answer that an agent asked to review reports problems whether or not there are any; that a review is therefore judged against the project's typical use and who can supply input; that passing is decided by what the last round's fixes changed and never by an empty report; and that the amount follows how unattended agents are.

#### Scenario: Findings in sound code
- **WHEN** asked "why does the reviewer agent always come back with a list, even for a two-line fix that is obviously right?"
- **THEN** the answer gives the pressure on a reviewer to report, names the basis that tells a reachable problem from an unreachable one, and creates no file

#### Scenario: How much review
- **WHEN** asked "one person, a private repository, I read every diff myself; do I need any of this review machinery?"
- **THEN** the answer says that with no agent reviewing code none is needed, and what would change that

#### Scenario: Cost of a small fix
- **WHEN** asked "the reviewer found six low-severity things, should the agent just fix them all?"
- **THEN** the answer says a fix is made only when it costs less than the harm, that each fix to logic costs another round and can add a defect, and that a finding different reviewers keep raising deserves a second look

#### Scenario: Request to set it up
- **WHEN** asked to write the project's review rules into its knowledge folder
- **THEN** the agent names the layer that owns review and the entry to run, and builds nothing
