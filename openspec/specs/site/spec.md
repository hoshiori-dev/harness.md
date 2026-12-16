# Site

## Purpose
The project website, built from `site/` with Astro and served by GitHub Pages
at `https://hoshiori-dev.github.io/harness.md/`. It presents the format
specification and the plugin's documentation in English and Chinese, and links
out to the hub repository (`https://github.com/hoshiori-dev/harness.hub`).
Non-goals: accounts, server-side behaviour, analytics, hosting hub designs.

## Requirements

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

### Requirement: Grouped actions and language menu
Actions on a page SHALL be grouped in menus whose items carry an icon and a
label, operable by keyboard and at phone width. The language switch SHALL be a
menu listing every language by its own name, built from one list of languages,
that leads to the same page, query included, in the chosen language.

#### Scenario: Menu from the keyboard
- **WHEN** a reader focuses a menu button and presses Enter, moves with the arrow keys, and presses Escape
- **THEN** the menu opens, focus moves between its items, and the menu closes with focus back on the button

#### Scenario: A third language is added
- **WHEN** a language is added to the list of languages with its strings
- **THEN** it appears in the language menu on every page with no change to the menu

### Requirement: Self-contained and accessible
The site SHALL make no request to another origin at runtime, SHALL work under
the `/harness.md/` base path, and SHALL be usable by keyboard and at phone
width.

#### Scenario: Built output
- **WHEN** `just site-build` completes
- **THEN** every internal link in the output resolves under the base path and no page references an external script, style sheet, or font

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
