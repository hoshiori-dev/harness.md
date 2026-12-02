## ADDED Requirements

### Requirement: Home leads to the three parts
The home page SHALL open with a short introduction to `HARNESS.md`, followed by
links to the specification, to the hub's own site, and to the plugin
documentation. It SHALL offer no search.

#### Scenario: Reader arrives at the home page
- **WHEN** a reader opens the home page in either language
- **THEN** the page shows the introduction and the three links, and no search box

#### Scenario: Reader wants a ready-made design
- **WHEN** a reader chooses the hub link on the home page
- **THEN** the hub's own site opens, outside this site

### Requirement: Hub link in the navigation
Every page's navigation SHALL offer a link named for the hub that leads to the
hub's own site, `https://hoshiori-dev.github.io/harness.hub/`,
marked as leading outside this site.

#### Scenario: Following the hub link from an inner page
- **WHEN** a reader on the Chinese specification page chooses the hub link in the navigation
- **THEN** the hub's own site opens, and no page of this site under `/hub/` is requested

### Requirement: Markdown version of each document page
Every document page SHALL have a Markdown version generated at build time: the
specification at `/spec.md`, byte-identical to the repository file, and a plugin
documentation page `/plugin/<page>/` at `/plugin/<page>.md`.
Each such page SHALL link to its Markdown version in its head
and SHALL offer, in one menu, copying it and opening it in a new tab.
The home page is navigation and SHALL have neither.

#### Scenario: Agent fetches a page
- **WHEN** an agent requests `/spec.md`
- **THEN** it receives the specification as Markdown, byte-identical to `spec/spec.md`

#### Scenario: Copying a document
- **WHEN** a reader chooses the copy action on the specification or a plugin documentation page
- **THEN** the clipboard holds exactly the text of that page's Markdown version, and the control confirms the copy

#### Scenario: Home page
- **WHEN** a reader opens the home page
- **THEN** the page offers no copy-as-Markdown control and no Markdown version exists for it

### Requirement: Index for agents lists this site's documents
The site SHALL publish `/llms.txt`, generated at build time: a title, a
summary of what HARNESS.md is, and links, as absolute URLs, to the Markdown
version of the specification and every plugin documentation page, with
translations listed last, and SHALL name the hub's own site as the place
where ready-made designs are found. Every page SHALL link to it.

#### Scenario: Agent starts from the index
- **WHEN** an agent fetches `/llms.txt` and follows any link in it to this site
- **THEN** it receives Markdown, not an HTML page

#### Scenario: Agent looks for a ready-made design
- **WHEN** an agent reads `/llms.txt` to find a hub entry
- **THEN** it finds no entry listed and the address of the hub's own site

## MODIFIED Requirements

### Requirement: Content comes from the repository
The specification pages SHALL be rendered from `spec/spec.md` and
`spec/spec.zh.md` at build time, and the site SHALL hold no copy of them.
The site SHALL render no hub entry and SHALL publish no file of one.

#### Scenario: Specification changes
- **WHEN** `spec/spec.md` changes and the site is rebuilt
- **THEN** the specification page shows the new text with no edit under `site/`

#### Scenario: Entry added to the hub
- **WHEN** an entry is added to the hub's repository and this site is rebuilt
- **THEN** no page and no file of this site changes

#### Scenario: Address of a former hub page
- **WHEN** a reader requests `/hub/` or `/hub/<name>/` on the built site
- **THEN** no page and no file is served there

### Requirement: Two languages
Every page SHALL exist in English, served by default, and in Chinese under
`/zh/`, with a switch that leads to the same page in the other language.

#### Scenario: Switching language on an inner page
- **WHEN** a reader on the English specification page uses the language switch
- **THEN** the Chinese specification page opens, not the Chinese home page

## REMOVED Requirements

### Requirement: Search-first home
**Reason**: The home page searched the hub's entries, which this site no longer holds.
**Migration**: The requirement "Home leads to the three parts" replaces it; entries are searched on the hub's own site.

### Requirement: Using a hub entry
**Reason**: Entry pages are no longer part of this site.
**Migration**: The hub's own site shows each entry with the same actions.

### Requirement: Finding an entry in the hub
**Reason**: The hub index is no longer part of this site.
**Migration**: The hub's own site offers the search and the tag filters.

### Requirement: Prompt for an agent on a hub entry
**Reason**: Entry pages are no longer part of this site.
**Migration**: The hub's own site offers the prompt on each entry's page.

### Requirement: Every file of a hub entry is published
**Reason**: This site no longer publishes hub files.
**Migration**: Each file of an entry is published by the hub's own site and is in the hub repository under `skills/<name>/`.

### Requirement: File structure on a hub entry page
**Reason**: Entry pages are no longer part of this site.
**Migration**: The hub's own site shows the file structure on each entry's page.

### Requirement: Markdown version of every document
**Reason**: Its hub entry scenario cannot hold on a site that has no entry page.
**Migration**: The requirement "Markdown version of each document page" states the same rule for the specification and the plugin documentation.

### Requirement: Index for agents
**Reason**: Its scenarios list hub entries and their files, which this site no longer publishes.
**Migration**: The requirement "Index for agents lists this site's documents" replaces it; entries are listed by the hub's own site.
