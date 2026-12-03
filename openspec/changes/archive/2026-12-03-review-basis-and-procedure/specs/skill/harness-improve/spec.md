# Spec Delta

## ADDED Requirements

### Requirement: Review that does not converge is a symptom
When the user reports that agent review rounds do not end, that reviewers keep reporting problems nobody could reach, or that review fixes keep making code or text longer, the agent SHALL examine the Completion layer first, for a review basis and a rule that ends a review, before any other layer, and SHALL NOT propose a stricter reviewer or more rounds as the repair.

#### Scenario: Review rounds never end
- **WHEN** the user says "every time the agents review a pull request they find five more things, and after the fixes they find five more"
- **THEN** the findings report whether the project states what a review is judged on and when it ends, with evidence, and the proposed repair is for the layer that owns Completion

#### Scenario: Basis present and ignored
- **WHEN** the project has a review basis and the brief given to reviewers does not carry it
- **THEN** the finding names the brief, not the basis, as what is wrong

#### Scenario: No agent review in the project
- **WHEN** the symptom is reported in a project where the long reviews are a person's
- **THEN** the agent says that the plugin's review basis guides agent reviewers and proposes none
