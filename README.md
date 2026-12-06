# Newspaper Transcriber

A browser-based transcription tool for old scanned newspapers with side-by-side source viewing and manual + AI-assisted editing.

## Current Interface
- Type: Vanilla web app (`HTML + CSS + JavaScript`), not Gradio.
- Layout:
  - Left panel: source viewer (images/PDF first page), zoom controls, snip tool.
  - Right panel: transcript editor, OCR assist, line-by-line mode, AI cleanup, export tools.
  - API key/model settings are in transcript `Settings` (not shown inline by default).
- Core workflow:
  - `Load Text Image`
  - Mark red `Ignore Area`
  - Mark green `Text Order` blocks for reading order
  - Run OCR
- Guided UX:
  - `Simple Mode: ON` by default for a cleaner interface.
  - 5-step guide panel (`Previous` / `Next`) helps users through load -> ignore -> order -> OCR -> edit.
  - `Setup` button opens first-time setup: interface text size (UI only), high contrast, and simple mode defaults.
  - When a new image/PDF is loaded, app asks for OCR language per document (`Swedish`, `English`, or `Mixed`).
  - UI text now uses a centralized i18n dictionary in `app.js` (`translations` + `t(key)`), ready for additional languages later.

## Supported Import Formats
- Image: `.jpg`, `.jpeg`, `.gif`, `.png`
- Document: `.pdf` (first page is rendered for OCR and snipping)
- Recognised text: PAGE XML (2010, 2013, 2017, 2019), e.g. a Transkribus export. In step 3 choose
  "Importera PAGE XML" after loading the page image. Each TextRegion becomes a reading-order block and each
  TextLine a galley line, in ReadingOrder order. Text is kept exactly as written (ſ, ꝛ, combining marks are
  never normalised); line Coords and Baseline are stored with the project for later ground-truth export, and the
  engine that produced the text (e.g. "Transkribus · SWE Fraktur v1.9.2") is recorded as the text source.

## Supported Export Formats
- `.txt`
- `.md`
- `.doc`
- `.pdf`
- `.json` project export

## Features
- OCR assist using `tesseract.js`.
- Manual transcript editing.
- OCR analysis panel:
  - Shows confidence/sanity diagnostics per OCR run and per block.
  - Flags likely issues and suggests next actions when quality is low.
  - If OCR returns no text, app performs an automatic pre-analysis + recovery OCR pass with adjusted image/OCR settings.
- Image preprocessing for OCR:
  - Invert
  - Grayscale
  - Brightness slider
  - Contrast slider
  - Threshold slider (applies to OCR processing)
  - Auto OCR Prep (auto-upscale + auto-threshold for weak scans)
- OCR quality controls:
  - OCR Language (`English + Swedish`, `Swedish`, `English`)
  - OCR Layout Mode (`Newspaper Columns`, `Single Text Block`, `Sparse Text`)
  - `OCR Uses Image Tools`: when enabled, OCR variants use current visual adjustments (brightness/contrast/threshold/invert/grayscale) as OCR input.
  - Auto Straighten OCR:
    - `Detect Straighten` auto-detects skew angle
    - `Straighten Angle` slider allows manual fine adjustment
    - Applied during OCR (not as destructive image rewrite)
  - Language sanity check:
    - If OCR text looks linguistically implausible, app retries with `English + Swedish` profile and keeps the better result.
- OCR targeting tools to reduce noise:
  - `Ignore Area`: red blocks = ignored by OCR.
  - `Undo Ignore`: remove last ignore box.
  - `Mark Work Area`: draw one blue box to OCR only the selected area (e.g., a single column).
  - `Text Order Mode`: green blocks (varied shades) = OCR reading order (1, 2, 3...).
  - Adjust existing boxes: click a box to select, drag to move, drag corner handle to resize.
  - Remove box directly with the `x` button on each box, or right-click the box.
  - Keyboard still works: remove selected box with `Delete` or `Backspace`.

## Simple Workflow (Recommended)
1. Mark everything OCR should ignore with red `Ignore Area` blocks (ads, handwritten notes, stains).
2. Mark green `Text Order` blocks only to define reading order of valid text.
3. Run OCR.

Important behavior:
- Red `Ignore Area` masks always override reading blocks.
- If a green block overlaps a red ignore mask, OCR still skips the red part.
- Green blocks are primarily for ordering text flow in complex newspaper layouts.
- Left block panel:
  - Text-order blocks appear as small cubes beside the source image.
  - Drag cubes to reorder reading sequence.
  - Click cube to jump/zoom to that block in source.
  - Each cube can be moved up/down or deleted.
  - Ignore blocks are listed in a separate red section below, with quick jump and delete.
- Typing assist:
  - `Auto-focus source while typing` follows the active text line and zooms to matching source block.
  - Right panel shows `Current Block` so you always see where you are in sequence.
  - Left panel highlights active source block with a pulsing focus frame and reading guide line.
  - Reading guide shows:
    - `Row x/y` = line index within current block
    - `Lx` = global line index in the editor
- Heading support:
  - OCR line classification supports `heading`, `subheading`, and `normal body text`.
  - `Structure Assist` emphasizes likely headings/subheadings after OCR.
  - AI cleanup prompt now preserves heading structure better.
- Line Mode for focused line-by-line correction.
  - Line Mode is now the default workflow when transcript text exists.
  - OCR completion opens Line Mode automatically.
  - In Line Mode, the lower transcript/clips area is hidden to maximize editor space.
  - Active line shows mapped source block (`Block X / Y`).
  - Active block overlay shows estimated line span (`Lx-y`) in the source view.
  - You can mark current line as heading/subheading directly in Line Mode.
  - You can insert missing lines above/below and delete the current line (with confirmation).
  - Source block cubes show edit badges (`E#`) for manually corrected lines per block.
- Keyboard shortcuts in Line Mode:
  - `Enter`: save current line + next line
  - `Shift+Enter`: insert a new line below current line
  - `Alt+Shift+Enter`: insert a new line above current line
  - `Alt+Down`: next line
  - `Alt+Up`: previous line
- Auto-save and restore using browser `localStorage`.
- Project workflow:
  - Name each document as a project in the top bar.
  - `Save Project` stores the full working state locally.
  - `Load Project` restores a saved project.
  - `Export Project` / `Import Project` moves projects as `.json`.
  - The app remembers the last active project.
- Optional AI cleanup:
  - If OpenAI API key is present, uses model cleanup via Responses API.
  - Without key, applies a local cleanup fallback (whitespace + common OCR break fixes).
- Snip Tool:
  - Drag over source image/PDF render.
  - Inserts clipped region into transcript as Markdown image block.
  - Shows clip preview thumbnails under transcript.
- Safety:
  - `Clear` now asks for confirmation before deleting workspace content.

## Run Locally
1. Open a terminal in this folder.
2. Start a local server:
   - `python -m http.server 8000`
3. Open:
   - `http://localhost:8000`

Parser test: with the server running, open `http://localhost:8000/tests/page-xml.test.html`. It reads the
synthetic fixture in `tests/fixtures/` (hand-written text and coordinates, not a real export).

## Notes
- OCR quality depends on scan quality and preprocessing (de-skew, contrast, denoise).
- PDF import currently renders page 1.
- OCR best-practice in this app:
  - If OCR returns no text: reduce `Threshold`, try turning off `Auto OCR Prep`, and use `Text Order Mode`.
  - Use `Ignore Area` first on ad-heavy sections.
  - Use `Text Order Mode` for multiple columns/paragraph blocks.
  - Keep `OCR Language` on `English + Swedish` for mixed historical material.
  - Keep `Auto OCR Prep` enabled for faded or low-contrast scans.
  - Then run OCR and optionally AI cleanup.
- Large embedded clip images can exceed browser autosave storage limits; export regularly.

## Senior-Friendly Usage Ideas
1. Add a first-run setup wizard (`Language`, `Text size`, `High contrast`, `Simple Mode`) and save profile defaults.
2. Add a one-click `Guided OCR` button that runs: auto-straighten -> OCR -> open Line Mode on first uncertain line.
3. Add "large target" mode: bigger buttons, higher spacing, and stronger active-line highlighting.
4. Add inline coaching text beside each tool (one sentence each) instead of only status messages.
5. Add a visible completion checklist (`Loaded`, `Ignore marked`, `Order set`, `OCR done`, `Reviewed`).

## Path to `install.exe`
For Windows packaging after features are finalized:
1. Wrap this web app with Electron (recommended easiest path).
2. Use `electron-builder` to generate an installer `.exe`.
3. Later optimization option: migrate wrapper to Tauri for smaller binaries.

## Electron Wrapper (Scaffolded)
Electron files are in `electron/`:
- `electron/package.json`
- `electron/main.js`
- `electron/preload.js`

### Build Desktop App (Windows)
1. Install Node.js LTS (if not already installed).
2. In terminal:
   - `cd electron`
   - `npm install`
   - `npm run start` (launch desktop app)
   - `npm run build:win` (create installer `.exe`)

Notes:
- This wrapper currently loads `../index.html` directly.
- OCR/PDF libraries are loaded from CDN in `index.html`; internet connection is required unless those scripts are vendored locally later.
