# Textgranskning (TextTranscriber)

A text review tool for scanned printed material, including Fraktur. Put the source image and its text side by side, verify the text line by line, and build trustworthy OCR ground truth.

*Svenska:* Ett granskningsverktyg för skannat tryck, även fraktur. Bild och text visas sida vid sida, texten rättas och godkänns rad för rad, och resultatet blir både en läsbar avskrift och ground truth för att mäta och träna OCR-motorer. Gränssnittet finns på svenska och engelska.

## Who it is for

- **Genealogists and hobbyists** who read and transcribe single pages. Simple Mode, large text and high contrast are built in.
- **Archives, libraries and researchers** who quality-check digitised material in long sessions with a keyboard-driven workflow.
- **OCR and ML developers** who need exact, line-level, image-aligned text to measure engines and, later, train models.

The principle: machines propose, people decide. OCR output is a suggestion until a person has approved each line.

## How it works

The app follows five steps, shown as tabs in the top bar:

1. **Bild / Image:** load a scanned image or a PDF (first page).
2. **Områden / Areas:** mark areas to ignore (ads, stains, notes) and text blocks in reading order.
3. **Tolka text / Read text:** get a first text proposal, either by running OCR or by importing text recognised elsewhere.
4. **Granska / Review:** go through the text line by line against the scan.
5. **Exportera / Export:** save the transcript and the project.

### First OCR pass with Tesseract

Tesseract (via `tesseract.js`) still does the first OCR screening of the page. It runs in the browser and supports:

- Swedish, English and mixed language models (`swe`, `eng`, `eng+swe`).
- Fraktur models (`frk+swe`, and `swe+frk` for mixed pages).
- **Automatic typeface detection:** the app reads a sample of the page with both a roman and a Fraktur model, decides whether the page is Fraktur style, antiqua or mixed, and preselects the OCR model. You can override it and set the finer style (for example Fraktur, Schwabacher or Didone) by hand.
- Image preparation for weak scans: invert, grayscale, brightness, contrast, threshold, automatic upscaling and deskew.
- Quality diagnostics per run and per block, with an automatic recovery pass when OCR returns no text.

### Import text from other engines (PAGE XML)

Text recognised elsewhere can be reviewed the same way. Import a PAGE XML file (2010, 2013, 2017 or 2019 schema), for example an export from Transkribus. Regions become reading-order blocks and lines become review lines. Text is kept exactly as written (ſ, ꝛ and combining marks are never normalised), line coordinates and baselines are stored, and the engine that produced the text is recorded as its source.

### Reviewing

The text is shown as a numbered galley with a proofreader's margin:

- Corrections show in red in the margin as old → new.
- Approved lines get a blue tick. Every line is *not reviewed*, *approved* or *rejected*, and the status is saved with the project.
- The scan shows a reading band over the printed line you are working on.
- Keyboard: `Enter` approves the line and moves to the next, `Alt+↓` / `Alt+↑` move without approving, `Shift+Enter` inserts a line below.
- Lines can be marked as headings or subheadings, inserted or deleted.
- Optional AI cleanup through the OpenAI API. The key is stored locally and is never included in exported project files.

## Import and export

- **Import:** `.jpg`, `.jpeg`, `.png`, `.gif`, `.pdf` (first page), PAGE XML, and `.json` projects.
- **Export:** `.txt`, `.md`, `.doc`, `.pdf`, and `.json` projects.
- **Planned:** ground truth export (PAGE XML and Tesseract tesstrain line images with `.gt.txt`), and measuring engines such as GLM-OCR against verified text.

## Run locally

The app is plain HTML, CSS and JavaScript with no build step.

```
python -m http.server 8000
```

Then open `http://localhost:8000`. Projects are saved in the browser (`localStorage`).

Parser test: with the server running, open `http://localhost:8000/tests/page-xml.test.html`. It reads the synthetic fixture in `tests/fixtures/` (hand-written text and coordinates, not a real export).

## Desktop app (Windows)

An Electron wrapper is in `electron/`:

```
cd electron
npm install
npm run start
npm run build:win
```

The interface fonts (Public Sans and Noto Sans Mono, SIL Open Font License) are bundled in `fonts/`. Tesseract, pdf.js and jsPDF, and Tesseract's language models, are still loaded from a CDN, so OCR needs an internet connection.

## Project documents

- [PRODUCT.md](PRODUCT.md): purpose, users, principles and open decisions.
- [DESIGN.md](DESIGN.md): the design system ("Korrekturavdraget", a galley proof with red and blue pencil).

## Notes

- OCR quality depends on scan quality. For difficult pages, mark ignore areas first, use reading-order blocks for columns, and keep automatic image preparation on.
- Ground truth should be verbatim: keep original spelling, ſ and ligatures as printed.
- Large embedded clip images can exceed browser storage limits; export projects regularly.
