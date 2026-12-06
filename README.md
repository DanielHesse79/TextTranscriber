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

1. **Bild / Image:** load a scanned image or a PDF (first page). The page is straightened visibly when it loads; the angle can be adjusted by hand.
2. **Områden / Areas:** mark areas to ignore (ads, stains, notes) and text blocks in reading order.
3. **Tolka text / Read text:** get a first text proposal, either by running OCR or by importing text recognised elsewhere.
4. **Granska / Review:** go through the text line by line against the scan.
5. **Exportera / Export:** save the transcript and the project.

### OCR engines

Run the app with `server.py` (see below) and it uses the engines installed on your computer, fully offline:

- **GLM-OCR** through Ollama (`glm-ocr:latest`) reads the text. **Tesseract** then places each line on the scan: GLM-OCR's lines are matched to Tesseract's line boxes in reading order (the approach of `wpu-merge` in the sibling project Palmemordet), so the reading band sits on the printed line.
- **Tesseract (installed)** with Swedish, English and Fraktur models (`swe`, `eng`, `frk`).
- **Tesseract in the browser** (`tesseract.js`) is a fallback when the app is not served by `server.py`. It needs an internet connection.

Pick the engine in step 3. Also in step 3:

- **Automatic typeface detection:** the app reads a sample of the page with both a roman and a Fraktur model, decides whether the page is Fraktur style, antiqua or mixed, and preselects the OCR model. You can override it and set the finer style (for example Fraktur, Schwabacher or Didone) by hand.
- Image preparation for weak scans (invert, grayscale, brightness, contrast, threshold, automatic upscaling), quality diagnostics per run and per block, and an automatic recovery pass when Tesseract returns no text.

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

The app is plain HTML, CSS and JavaScript with no build step. Start it with the local server (Python 3, standard library only):

```
python server.py
```

Then open `http://127.0.0.1:8791`. The server listens only on this computer and finds:

- **Tesseract** at `C:\Program Files\Tesseract-OCR	esseract.exe` (or on `PATH`, or `--tesseract`). Language data is read from `./tessdata` first, then from Tesseract's own folder (`--tessdata` overrides). Put `swe.traineddata`, `eng.traineddata` and `frk.traineddata` in `./tessdata`; the files are not committed.
- **GLM-OCR** in Ollama at `http://127.0.0.1:11434` (`--ollama`, `--glm-model`). Install it with `ollama pull glm-ocr`.

The console shows which engines were found. Projects are saved in the browser (`localStorage`).

Any static server also works (`python -m http.server 8791`), but then only Tesseract in the browser is available.

Parser test: with the server running, open `http://127.0.0.1:8791/tests/page-xml.test.html`. It reads the synthetic fixture in `tests/fixtures/` (hand-written text and coordinates, not a real export).

## Desktop app (Windows)

An Electron wrapper is in `electron/`:

```
cd electron
npm install
npm run start
npm run build:win
```

The interface fonts (Public Sans and Noto Sans Mono, SIL Open Font License) are bundled in `fonts/`, and pdf.js and jsPDF in `vendor/`. The desktop wrapper still opens the page directly from disk, so it does not yet reach the local engines in `server.py`; use the browser with `server.py` for OCR for now.

## Project documents

- [PRODUCT.md](PRODUCT.md): purpose, users, principles and open decisions.
- [DESIGN.md](DESIGN.md): the design system ("Korrekturavdraget", a galley proof with red and blue pencil).

## Notes

- OCR quality depends on scan quality. For difficult pages, mark ignore areas first, use reading-order blocks for columns, and keep automatic image preparation on.
- Ground truth should be verbatim: keep original spelling, ſ and ligatures as printed.
- Large embedded clip images can exceed browser storage limits; export projects regularly.
