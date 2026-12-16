## MODIFIED Requirements

### Requirement: Home leads to the three parts
The home page SHALL open with a short introduction to Harness Markdown
(`HARNESS.md`) and its free-form, Agent Skills-compatible structure with no
prescribed heading list, followed by links to the specification, to the hub's
own site, and to the plugin documentation. It SHALL offer no search.

#### Scenario: Reader arrives at the home page
- **WHEN** a reader opens the home page in either language
- **THEN** the page shows the introduction and the three links, and no search box

#### Scenario: Reader wants a ready-made design
- **WHEN** a reader chooses the hub link on the home page
- **THEN** the hub's own site opens, outside this site

#### Scenario: No prescribed section outline
- **WHEN** a reader inspects the home page in either language
- **THEN** it presents no required or recommended thirteen-section heading list

### Requirement: Index for agents lists this site's documents
The site SHALL publish `/llms.txt`, generated at build time: a title, a summary
of Harness Markdown without claiming a recommended section list or anchor role,
and absolute URLs to the Markdown version of the specification and every plugin
documentation page, with translations last, naming the hub's own site for
ready-made designs. Every page SHALL link to it.

#### Scenario: Agent starts from the index
- **WHEN** an agent fetches `/llms.txt` and follows any link in it to this site
- **THEN** it receives Markdown, not an HTML page

#### Scenario: Agent looks for a ready-made design
- **WHEN** an agent reads `/llms.txt` to find a hub entry
- **THEN** it finds no entry listed and the address of the hub's own site
