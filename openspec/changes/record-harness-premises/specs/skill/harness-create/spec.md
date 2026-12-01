# Spec Delta

## ADDED Requirements

### Requirement: The premises are recorded with the harness
The agent SHALL hand the Knowledge layer's builder the settled conditions,
which of them are likely to change, and each layer the user agreed to
leave out with its reason and when to decide again, and SHALL show the
record's wording among the premises of what it presents for approval.
With no entrypoint agreed it SHALL record nothing and say so in the
closing report.

#### Scenario: Prototype with a layer left out
- **WHEN** the user agreed to leave one layer out while the prototype is being explored
- **THEN** what is presented for approval shows, under what is not built, the layer, the reason, and when to decide again, and after the build the entrypoint carries the same three

#### Scenario: Nothing left out
- **WHEN** every layer is built at some thickness
- **THEN** the entrypoint states the premises likely to change and lists no layer
