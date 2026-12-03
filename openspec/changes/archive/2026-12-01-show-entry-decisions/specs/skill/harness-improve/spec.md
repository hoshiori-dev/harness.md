# Spec Delta

## MODIFIED Requirements

### Requirement: One approved plan, executed layer by layer
The agent SHALL present one overview under the catalog requirements on
the overview; its linked tables list every change with the finding it
resolves, drift items first, and the steps that need their own decision.
After approval it SHALL execute through the layers' builders, commit each
verified layer without pushing, have the changed files read back in a
clean context, and close with each change and its finding, the thickness
before and after, the verification commands and results, and one pending
decisions list.

#### Scenario: A check already failed before the work
- **WHEN** the project's lint fails before the first change, the plan repairs it in the Gates layer, and the Knowledge layer comes first
- **THEN** the Knowledge layer is committed with no new failing check, the commit names the known lint failure and the plan item that repairs it, and no check is weakened to make it pass

#### Scenario: New failure behind a known one
- **WHEN** the aggregate check already failed on lint before the first change, and after a layer a test that passed before fails while the aggregate's exit status is unchanged
- **THEN** the layer is not committed until that test passes, and the unchanged exit status is not taken as no new failure

#### Scenario: Review fix breaks a check
- **WHEN** a fix made in the final review makes a check fail that passed before the work
- **THEN** the fix is not committed until that check passes again

#### Scenario: Pending file is not a required path
- **WHEN** a planned file is left pending because the step it depends on got no go-ahead
- **THEN** the required paths handed to the Entropy builder leave that file out, and the self-check does not report it missing

#### Scenario: Deletion in the plan
- **WHEN** the approved overview names an old client-specific entrypoint as deleted
- **THEN** the deletion still asks for its own go-ahead when reached, or is queued as a pending decision while the rest proceeds

#### Scenario: Reference asset the user chose
- **WHEN** the user chose to inherit a check script that a reference carries
- **THEN** the overview names the project file the asset becomes by exact path, with the asset and its layer in the linked tables; after approval that layer's builder writes it adapted as the project's own code; the reference's copy is never run, and no project file calls it or points to it

#### Scenario: Reference decision without a planned asset
- **WHEN** the user inherits a reference's decision and the approved overview names none of the reference's assets
- **THEN** the builder realises the decision with the project's own tools and names, and no file, file name, or passage of the reference appears in the project

#### Scenario: Nothing pending
- **WHEN** every item is done
- **THEN** the report says explicitly that nothing is pending and still lists the verification commands

#### Scenario: Overview of an improvement
- **WHEN** the work removes a stale rule, adds a commit hook the project does not have, and thins one layer to nothing
- **THEN** the overview shows the new hook and the layer left out each on its own with who decided it, names the hook's configuration file by exact path, and links the tables that trace every change to its finding

#### Scenario: Changed file under a placeholder
- **WHEN** the approved overview covers the knowledge files to be reworded with a placeholder
- **THEN** each existing file the work changes is still named by exact path, and only files to be created are left to the placeholder
