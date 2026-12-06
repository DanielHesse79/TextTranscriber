---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","app.js"]
---

## Scope

Main workspace (index.html): the whole desktop app shell and the line-review view. Mode: Operate.

Audience and job: genealogists, archive/library reviewers and OCR/ML developers verifying OCR text line by line against the scan, producing ground truth. Seniors are a core audience: large targets, readable type, nothing hidden behind unlabeled icons. Constraints: vanilla HTML/CSS/JS, Electron on Windows, Swedish + English UI (Swedish default), keep every existing function and element id working.

User asked to avoid: too many visible buttons, a generic SaaS look, anything hard for seniors.

## Direction contract

THESIS: The transcript is a galley proof. Each line sits in a numbered galley column with a margin that carries its proof marks: what was corrected (red pencil, old → new) and whether it is approved (blue pencil tick). Refuses the category default of an icon toolbar over two undifferentiated panes with a properties sidebar.

OWN-WORLD: White galley paper on a cool grey ground (#E9ECEF), ink black #151515 for type and the top bar, proofreader's red #C8102E only for corrections and ignore/removal, blue pencil #1D5FA8 for approval, reading-order structure and focus. Public Sans for the interface, Noto Sans Mono for transcribed text (character-exact, ſ and ligatures visible). Square-ish 6px corners, hairline #D5DAE0 rules, no decorative shadows.

STORY: The reviewer moves through five named steps (Bild, Områden, OCR, Granska, Exportera); only the current step's tools are visible. In Granska they read the scan and the galley side by side, fix a line, press Enter to approve, and watch the count of approved lines rise.

FIRST VIEWPORT: Black top bar: product name, five step tabs, project name and menu, language switch, settings. White context bar under it with only the active step's tools and one primary black button (Granska: "Godkänn rad", progress "38 av 112 rader granskade"). Work area: scan pane left (block list + image with focused block), galley right: line numbers | text | margin marks; the active line expands inline into a large editor with approve / reject / insert. Thin status bar at the bottom.

FORM: Pick card "Korrekturavdraget" (IMPECCABLE'S PICK, my rank 1 of 7), chosen by the user over the assigned roll. seed:0a6fa73cc6248b52. Signature move: the margin proof mark per line, showing the correction (old → new in red) and approval (blue tick), never colour alone.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- Product name (working label "Textgranskning" / "Text Review").
- Ground-truth export (PAGE XML, tesstrain) and OCR measurement views come in the next step; Exportera tab reserves their place.
