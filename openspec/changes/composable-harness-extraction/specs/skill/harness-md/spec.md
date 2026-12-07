# Spec Delta

## ADDED Requirements

### Requirement: Composable component writing guidance
When writing or revising a `HARNESS.md` intended as a composable component for a single topic, the skill SHALL keep content scoped strictly to that topic, SHALL omit general harness best practices and unrelated settings that could conflict with other components, SHALL limit Context to premises the topic relies on, and SHALL state the scope boundary in description and introduction without reporting guidance gaps as validator findings.

#### Scenario: Writing a single-topic composable component
- **WHEN** the user dictates a composable `HARNESS.md` covering only commit-message rules and asks for the document
- **THEN** the result states the single-topic scope and exclusions in `description` and introduction, keeps `Context` limited to premises relevant to commit messages, omits unrequested sections such as `Style`, `Environment`, or `Feedback`, and adds no general harness advice

#### Scenario: Revising a composable component
- **WHEN** the user asks to revise a composable component to align it with atomicity guidance because it currently bundles unrelated `Style` and `Environment` settings
- **THEN** the revision removes the unrelated settings, narrows `Context` to the topic's premises, clarifies the scope boundary in `description` and introduction, and reports no validator finding for the guidance itself
