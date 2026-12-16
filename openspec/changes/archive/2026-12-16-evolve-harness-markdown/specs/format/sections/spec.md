## REMOVED Requirements

### Requirement: Free-form body with no required section
**Reason**: The separate `format/sections` capability is retired as Harness Markdown adopts a completely free-form report body without a prescribed heading vocabulary.
**Migration**: Moved to the requirement "Free-form natural-language body" in `format/document`.

### Requirement: Title and introduction
**Reason**: H1 title counts (`title-missing`, `title-multiple`) and introduction recommendations are retired so authors structure reports naturally in any language.
**Migration**: Authors structure titles and openings freely; validators report nothing about titles or introductions.

### Requirement: Recommended sections and their order
**Reason**: The 13 recommended English H2 headings and relative-order checks (`section-order`) are retired in favour of natural topic-driven report structure.
**Migration**: Authors choose headings matching the report's topic and language; no order or vocabulary check remains.

### Requirement: Recognising a recommended section
**Reason**: Validators no longer parse or recognise a fixed English H2 section vocabulary.
**Migration**: No replacement; body headings are ordinary Markdown content.

### Requirement: Repetition is a warning
**Reason**: Duplicate heading warnings (`section-duplicate`) depended on the 13 recommended sections, which are retired.
**Migration**: No replacement; repeated headings are never warned on by the validator.

### Requirement: Hints for the sections about the project
**Reason**: The 13-section vocabulary is retired from the format specification.
**Migration**: Analytical harness concepts stay inside the plugin's methodology and layer skills, not as format heading hints.

### Requirement: Hints for the sections about mechanisms
**Reason**: The 13-section vocabulary is retired from the format specification.
**Migration**: Analytical harness layer concepts stay inside the plugin's methodology and layer skills, not as format heading hints.

### Requirement: Omissions are read with care
**Reason**: The separate `format/sections` capability is retired.
**Migration**: Moved to the requirement "Omissions are read with care" in `format/document`.

### Requirement: Guidance adds no rule, and no filled-in example
**Reason**: The separate `format/sections` capability is retired.
**Migration**: Moved to the requirement "Prose guidance and no worked example" in `format/document`.

### Requirement: Sections in other files
**Reason**: The separate `format/sections` capability is retired, and linked files are already governed as part of the directory unit.
**Migration**: Covered by "Free-form natural-language body" and "Agent Skills specification compatibility" in `format/document`.
