---
name: Textgranskning
description: A galley-proof workspace for verifying OCR text line by line against the scan.
colors:
  ground: "#e9ecef"
  ground-deep: "#dde1e6"
  paper: "#ffffff"
  paper-2: "#f6f7f9"
  ink: "#151515"
  ink-2: "#4e5660"
  ink-3: "#6b7480"
  rule: "#d5dae0"
  rule-soft: "#eceff2"
  rule-strong: "#9aa3ad"
  red: "#c8102e"
  red-ink: "#a50d26"
  red-tint: "#fcebee"
  blue: "#1d5fa8"
  blue-ink: "#174d89"
  blue-tint: "#e8f0fa"
  topbar: "#151515"
  topbar-text: "#ffffff"
  topbar-muted: "#c9cdd2"
typography:
  brand:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 800
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
  title:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
  body:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
  control:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
  label:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  column-head:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.04em"
  galley-text:
    fontFamily: "Noto Sans Mono, Cascadia Mono, Consolas, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  editor-text:
    fontFamily: "Noto Sans Mono, Cascadia Mono, Consolas, monospace"
    fontSize: "1.3125rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
  pill: "999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "0 0.875rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "#2c2c2c"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "0 0.875rem"
    height: "2.5rem"
  button-secondary-hover:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: "2.5rem"
  button-reject:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.red-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: "2.5rem"
  button-reject-hover:
    backgroundColor: "{colors.red-tint}"
    textColor: "{colors.red-ink}"
  step-tab:
    backgroundColor: "transparent"
    textColor: "{colors.topbar-muted}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "0 0.875rem 0 0.5rem"
    height: "2.5rem"
  step-tab-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  input-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2.5rem"
  line-editor:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.editor-text}"
    rounded: "{rounded.md}"
    padding: "0.625rem 0.75rem"
  galley-line-active:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.ink}"
    padding: "0.75rem 1rem 0.875rem"
  pane:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
  menu-panel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "0.375rem"
    width: "16rem"
  block-row:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0.5rem"
  reading-guide-tag:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 0.5rem"
    height: "1.5rem"
---

# Design System: Textgranskning

## Overview

**Creative North Star: "Korrekturavdraget" (the galley proof)**

The transcript is a galley proof. Every line of OCR text sits in a numbered galley column with a margin beside it, and that margin carries the proofreader's marks: what was corrected (red pencil, old struck through, arrow, new) and whether the line is approved (blue pencil tick and the word "Godkänd"). The scan sits beside the galley at all times, with a blue reading band showing exactly which printed line is being proofed. The interface is the proofreader's desk, not a SaaS dashboard: white galley paper on a cool grey ground, ink-black type and top bar, and two pencils, used only for what a proofreader would use them for.

The density is that of a working tool used in long sessions by archive reviewers, genealogists (many of them older) and OCR developers. Targets are large (2.5rem controls, 2.75rem in large-text mode), every action is a word, and only the current step's tools are visible. Five numbered steps (Bild, Områden, Tolka text, Granska, Exportera) carry the user through the job; secondary tools live in labelled "Mer" and "Rensa" menus rather than in an icon toolbar. The rejected category default is an icon toolbar over two undifferentiated panes with a properties sidebar.

Motion is almost absent. The one designed moment is the approval mark landing in the margin (a 320ms slide-in) after Enter approves a line and the editor moves to the next. Everything else is a short state change (120ms colour, 140ms scan zoom), and all motion turns off under reduced motion.

**Key Characteristics:**
- Galley of numbered lines in three columns: Rad | Text | Marginal.
- Proof marks in the margin, set as typeset words with a small SVG glyph; state is never colour alone.
- Red pencil means correction, removal, ignore and reject. Blue pencil means approval, reading order and focus. Nothing else gets colour.
- Transcribed text is always monospaced (Noto Sans Mono) so every character, including ſ and ligatures, is visible and countable.
- One black primary button per context; everything else is outlined or quiet.
- Black top bar with numbered step tabs; a white context bar shows only the active step's tools.
- Swedish by default, English switchable; every visible string comes from the i18n dictionary.

## Colors

A near-monochrome proof desk (cool greys, white paper, ink black) with exactly two pencil colours that carry meaning.

### Primary
- **Blue Pencil** (blue): approval, reading order, focus. The approved-line tick and "Godkänd" mark (in Blue Pencil Ink), the review progress bar, reading-order block numbers and boxes, the active galley line's top and bottom rules, the reading-guide band on the scan, keyboard focus outlines and the text caret. Reading-order blocks step the hue slightly per block (hue 205 + 7 per block, five steps) so neighbouring blocks stay distinguishable while staying in the blue-pencil family.
- **Blue Pencil Ink** (blue-ink): blue used as text on white or on Blue Wash, where the lighter blue would be too faint.
- **Blue Wash** (blue-tint): the background of the active galley line, a toggled Text Order tool, a focused block row and the "Aktuellt block" pill.

### Secondary
- **Proofreader's Red** (red): correction and removal only. Ignore areas on the scan (2px red border plus diagonal red hatch), ignore-area number badges, the red underline under inserted characters in the galley text, the reject button's border, and the hover of delete actions.
- **Red Pencil Ink** (red-ink): red used as text: the struck-through old text and new text in a correction mark, "Underkänd", the edited-line count on a block row ("3 rättade rader"), danger menu items.
- **Red Wash** (red-tint): the hover and on state of reject and ignore tools and the focused ignore-area row.

### Neutral
- **Ink Black** (ink): all primary type, the primary button, the top bar (topbar uses the same #151515), progress bars outside review, checkbox and range accents.
- **Slate** (ink-2): secondary text: labels, helper text, line numbers, the margin's "Ej granskad" mark, quiet buttons.
- **Pewter** (ink-3): placeholder text, disabled text, the text of a rejected line.
- **Cool Ground** (ground): the desk behind the panes; also the pressed state of buttons.
- **Deep Ground** (ground-deep): the well behind the scan image.
- **Galley Paper** (paper): panes, context bar, status bar, buttons, inputs, menus.
- **Paper Shade** (paper-2): hover fill, the block sidebar, the galley column header, menu groups.
- **Hairline** (rule): pane borders, section dividers, galley column rules.
- **Faint Rule** (rule-soft): the rule between galley lines.
- **Strong Rule** (rule-strong): control borders, scrollbars, disabled primary fill.
- **Top Bar Muted** (topbar-muted): inactive step tabs and unselected language on the black bar; also the fill of a completed step's number.

High-contrast mode (body.ui-high-contrast) darkens the same roles rather than adding new ones: ground #dfe3e8, ink-2 #262b31, ink-3 #3a4048, rule #7b8490, rule-soft #b9c0c8, rule-strong #4b525b, red #a50d26, blue #134a87.

### Named Rules
**The Two Pencils Rule.** Red is only ever correction, removal, ignore or reject. Blue is only ever approval, reading order or focus. No third accent, no decorative use of either, no green for success.

**The Never Colour Alone Rule.** Every state that has a colour also has a word or a shape: "Godkänd" with a tick, "Ej granskad" with a ring, "Underkänd" struck through, a correction as struck old text → new text, ignore areas hatched as well as red.

## Typography

**Interface Font:** Public Sans (with Segoe UI, system-ui, sans-serif)
**Text Font:** Noto Sans Mono (with Cascadia Mono, Consolas, monospace)

**Self-hosted:** both families ship in `fonts/` as woff2 (latin + latin-ext subsets, SIL OFL 1.1) and load through `fonts/fonts.css`, so the desktop app renders its own type offline. A small Noto Sans Mono supplement adds the combining ring above (U+030A), the combining small e/o/u above (U+0364–0366, old umlauts in Fraktur) and the double oblique hyphen ⸗ (U+2E17). Coverage checked: ſ, ꝛ, ꝰ, å ä ö æ and combining marks U+0300–0308. Public Sans has no ſ or ꝛ; it is the interface face only, and transcribed text always uses Noto Sans Mono.

**Character:** A plain, sturdy government-grade sans for the desk and its tools, and a monospace for the text being proofed, so the transcription reads as a different material from the chrome and every glyph occupies a countable cell.

### Hierarchy
- **Brand** (800, 1.0625rem, -0.01em): the product name in the top bar only.
- **Headline** (700, 1.25rem): modal titles.
- **Title** (700, 1rem): pane titles ("Källa", "Avdrag").
- **Body** (400, 1rem, 1.45): base text, scan placeholder.
- **Control** (500, 0.9375rem; 600 on primary and selected states): buttons, inputs, step tabs, margin marks.
- **Label** (400, 0.8125rem, 1.4): helper text, block row meta, status bar, line-editor meta row.
- **Column Head** (600, 0.75rem, 0.04em, uppercase): the galley's Rad / Text / Marginal header row only; it labels table columns.
- **Galley Text** (mono 400, 1rem, 1.5rem line): each galley line. Headings marked in the galley step up to 600 at 1.0625rem; subheadings are 500 italic.
- **Editor Text** (mono 500, 1.3125rem, 1.5): the active line's editor, the largest type on screen, because it is the thing being decided.

Numbers that count or align (line numbers, step numbers, progress, block numbers, counts) use tabular figures.

Large-text mode (html.ui-large) sets the root to 18px, so every rem value above scales together.

### Named Rules
**The Character-Exact Rule.** Transcribed text (galley lines, the editor, correction marks, the raw transcript, OCR analysis) is always set in the text font. Interface text is never set in it, except key caps.

## Layout

The body is a four-row grid: black top bar, white context bar, workspace, thin status bar. The workspace is two equal columns with a 1rem gap and 1rem padding on Cool Ground: the source pane (left) and the galley pane (right).

- **Source pane:** an 11.5rem block sidebar (reading-order list, then ignored areas) beside the scan, which sits in a Deep Ground well with a page shadow.
- **Galley pane:** a collapsible OCR-analysis disclosure, a galley head ("Rad 8 / 16" plus keyboard hints as key caps), the column header, then the galley list. Galley columns are a shared token (`--galley-cols`): 3.75rem | 1fr | 15rem, narrowing to 3.25rem | 1fr | 12rem below 1280px, and to 2.75rem | 1fr below 720px, where the margin column drops under the text.
- **Context bar:** only the active step's panel; the Simple-mode step guide ("Steg 4 av 5", one sentence, Föregående / Nästa) aligns to the right and is hidden outside Simple mode. Below 1280px the guide takes its own row.
- **Top bar:** brand, five step tabs, then project name, Projekt menu, Svenska/English switch and Inställningar pushed right. In large-text mode the project name field moves into the Projekt menu so the bar stays one row.
- Below 1100px the panes stack and the page scrolls; below 720px the block sidebar stacks above the scan.

Spacing runs on a quarter-rem rhythm (0.25, 0.5, 0.75, 1, 1.5rem). Control height is a token (2.5rem, 2.75rem in large-text mode) and everything clickable meets it.

## Elevation & Depth

Flat by default. Panes, rows, bars and buttons carry hairline borders and no shadow; depth between surfaces comes from Ground versus Paper and from rules. Shadows exist only for things that physically float above the desk.

### Shadow Vocabulary
- **Menu lift** (`0 10px 28px rgba(21,21,21,0.16), 0 2px 6px rgba(21,21,21,0.08)`): dropdown menu panels.
- **Page lift** (`0 3px 12px rgba(21,21,21,0.18)`): the scan image, lifting the printed page off its well.
- **Modal lift** (`0 24px 60px rgba(0,0,0,0.28), 0 4px 12px rgba(0,0,0,0.12)`): modal cards over a 50% ink scrim.

Selection and focus are rings, not shadows: an inset 1px blue rule pair on the active galley line, a 1px blue ring on an active block row (red for an ignore row), a 4px translucent blue ring on a focused scan box.

### Named Rules
**The Floating Things Only Rule.** A shadow means the element floats (menu, modal, the scan page). Panes, cards, rows and buttons never get one.

## Shapes

Square-ish and quiet. Controls, inputs, block rows and the editor use a 6px corner; panes, menus and modals use 10px; key caps and scan-box labels use 4px. Full pills are reserved for small counters and tags: the "Rad N" reading-guide tag, the "Aktuellt block" pill, progress bars. Circles are reserved for numbers: step numbers (1.5rem, 1.5px outline, filled when active or done) and block and ignore-area badges (1.625rem, filled blue or red).

Borders are hairlines throughout. Scan annotations use line style as meaning: solid red with hatch for ignore areas, solid blue for reading-order blocks while marking, dashed ink for the work area, and in the review step reading-order boxes recede to a 1px dashed translucent blue outline with their labels and handles hidden.

Icons are a small inline SVG set (chevron, plus, minus, check, x, up, down, ring, play), 1rem, 1.75px round strokes, always in currentColor.

## Components

### Buttons
Labelled, sturdy, one decision per row.
- **Shape:** 6px corners, 2.5rem minimum height (2.75rem in large text), 0.875rem side padding, 1px Strong Rule border.
- **Primary:** Ink Black fill, white 600 text. One per context: "Ladda bild eller PDF", "Tolka text (OCR)", "Godkänn rad" (with a check icon). Hover lifts to #2c2c2c.
- **Secondary:** Galley Paper with Strong Rule border; hover Paper Shade with a Pewter border; pressed Cool Ground.
- **Quiet:** transparent, Slate text; hover gains Paper Shade and a hairline. Used for Föregående / Nästa, menu triggers inside the context bar and the editor.
- **Reject:** Paper with a red border and Red Pencil Ink text ("Underkänn"); hover and on state fill Red Wash.
- **Tool toggles:** the Ignore tool turns Red Wash with a red border when on; the Text Order tool turns Blue Wash with a blue border; the work-area and snip tools turn Cool Ground with an ink border.
- **Focus:** 2px blue outline, 2px offset, on every focusable element.
- **Icon-only buttons** are limited to legible pairs (zoom − / +, move ↑ / ↓, delete ×), each with a title and aria-label.

### Menus
Native details/summary disclosures with a labelled trigger and an SVG chevron that flips when open ("Projekt", "Inställningar", "Mer", "Rensa"). The panel is Galley Paper, 10px corners, hairline border, Menu lift, min 16rem; items are full-width left-aligned buttons; a hairline separates a danger item (Red Pencil Ink) at the end. Menus in the line editor open upward.

### Inputs / Fields
Paper fill, Strong Rule border, 6px corners, control height. Focus turns the border blue with a 2px 25% blue outline. Checkboxes and ranges use an ink accent. On the black top bar the project name field is a dark well (#232323, #3a3a3a border).

### Navigation (top bar and step tabs)
Black bar with white text. Five step tabs, each a numbered circle plus a word. Inactive tabs are Top Bar Muted on transparent; hover #2a2a2a; the selected tab becomes a white paper tab with ink text and a filled ink number; completed steps fill their number with Top Bar Muted. The language switch is a bordered segmented pair, the selected language on white paper.

### Galley (signature component)
A list of numbered proof lines in three columns: right-aligned line number (Slate, blue when approved) | the line in Galley Text | the margin. Lines are separated by Faint Rules; hover is Paper Shade.

The margin holds proof marks set as words:
- **Correction:** struck-through old text (1.5px line-through) → new text, in Red Pencil Ink, text font, truncated with an ellipsis and a full title.
- **Approved:** blue check icon + "Godkänd", Blue Pencil Ink 600.
- **Not reviewed:** ring icon + "Ej granskad", Slate.
- **Rejected:** "Underkänd" struck through in Red Pencil Ink; the line's own text drops to Pewter with a red strike.
- **Kind:** "Rubrik" / "Underrubrik" in ink 600 when a line is marked as a heading.

Inserted characters are underlined in red (2px, 4px offset) inside the galley text itself.

### Active line editor (signature component)
The active line expands in place across the text and margin columns: Blue Wash, blue rules above and below, bold blue line number. Inside, a meta row (block / line position, kind, status), the editor (Editor Text, 1.5px Strong Rule border, grows with content), and the action row: Godkänn rad (primary), Underkänn (reject), Föregående, Nästa (quiet), Mer ▾ (insert, heading marks, sync, delete). Enter approves and advances; the approval mark lands with a 320ms slide from 0.5rem left (cubic-bezier(0.2, 0.8, 0.2, 1)), disabled under reduced motion.

### Reading guide (signature component)
On the scan, a translucent blue band (13% blue) exactly one mapped line high, with 2px blue rules top and bottom, and a blue "Rad N" pill in the left gutter (moved inside the band when there is no gutter room). It never intercepts the pointer.

### Block list rows
In the source sidebar, each reading-order block is a paper row with a filled number badge in its block colour, a text label ("Block 1"; ignore areas "Område 1") and, when lines were edited, a worded count in Red Pencil Ink ("3 rättade rader"). Below sit a full-height bordered move pair (↑ ↓) and, kept apart on the right, a delete (× in Red Pencil Ink, Red Wash on hover). Active rows get a 1px blue (or red) ring; the focused row takes the matching wash.

### Status bar
A 2.25rem paper strip with a hairline top: one line of status in Label size, ellipsised, and an OCR progress bar when running.

## Do's and Don'ts

### Do:
- **Do** keep red for correction, removal, ignore and reject, and blue for approval, reading order and focus (The Two Pencils Rule).
- **Do** pair every coloured state with a word or shape: "Godkänd" + tick, "Ej granskad" + ring, "Underkänd" struck, old → new struck (The Never Colour Alone Rule).
- **Do** set every piece of transcribed text in Noto Sans Mono and every piece of interface in Public Sans.
- **Do** give each context exactly one black primary button, and label every action with a word; secondary actions go in a labelled "Mer ▾" menu.
- **Do** show only the active step's tools in the context bar.
- **Do** keep every target at the control height token (2.5rem, 2.75rem in large text) and let large-text mode scale the whole interface through the root size.
- **Do** use the red diagonal hatch for ignore areas on the scan; it is a proofreader's delete mark and carries meaning.
- **Do** make scan annotations passive in the review step: 1px dashed outlines, no labels or handles over the print.
- **Do** route every visible string through t(), Swedish first.
- **Do** keep high-contrast mode a darkening of the same roles, not a new palette.

### Don't:
- **Don't** add a third accent colour, a success green, or decorative tints of red or blue.
- **Don't** put shadows on panes, rows, bars or buttons; shadows are for menus, modals and the scan page only.
- **Don't** build an icon toolbar; primary and step actions are never unlabeled icons.
- **Don't** set interface chrome in the monospace or the transcription in the sans.
- **Don't** let the reading guide, labels or handles cover the printed line being proofed.
- **Don't** animate anything beyond the approval mark landing, the scan zoom and short (120–140ms) state transitions, and never ignore reduced motion.
