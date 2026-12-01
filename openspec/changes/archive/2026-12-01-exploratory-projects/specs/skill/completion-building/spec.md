# Spec Delta

## ADDED Requirements

### Requirement: Behavior: A goal that cannot be stated first
In decide mode, when the conditions say the goal of a change cannot be
stated before work starts, the agent SHALL recommend leaving the layer
out, with that reason and with when to decide again (the result is kept,
or the goal can be stated). When they say it is roughly known, it SHALL
recommend the lightest form. Neither answer, nor a person watching every
turn, settles the thickness: it is returned for the user to confirm.

#### Scenario: Feasibility being explored
- **WHEN** the conditions say feasibility is being explored, one person watches every turn, and the project may live for a year
- **THEN** the hand back recommends leaving the layer out, gives the unstated goal as the reason, names the two events that reopen the decision, and marks the recommendation as one that leaves a layer out

#### Scenario: Direction clear
- **WHEN** the conditions say the direction is clear and details settle on the way, and no specification tool is in use
- **THEN** the hand back recommends the lightest form: one entrypoint entry on agreeing a change in the conversation

#### Scenario: Tool in use although the goal cannot be stated
- **WHEN** the conditions say feasibility is being explored and the repository holds a specification tool with active changes
- **THEN** the hand back returns the thickness as open, with keeping the tool and leaving the layer out as options, and settles neither

### Requirement: Behavior: Conditions that select no thickness
In decide mode the agent SHALL recommend a thickness only when the
conditions select one, and SHALL otherwise return the thickness as open
with its options and a reason for each. It SHALL NOT fall back to a
specification contract and tool because no other row matched.

#### Scenario: Nothing selects
- **WHEN** the conditions say one maintainer who watches every task, a life of some months that ends before a first release, a cheap wrong change, changes that sometimes outlast a session, a goal that can be stated, and no specification tool in use
- **THEN** the hand back returns the thickness as open, with the lightest form and a specification contract as options and what each costs and buys

#### Scenario: Several committers
- **WHEN** the conditions say several committers and a goal that can be stated
- **THEN** the hand back recommends approval recorded on the pull or merge request, with the committers as the reason
