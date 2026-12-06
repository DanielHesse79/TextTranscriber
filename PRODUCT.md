# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

Primarily shipped as a Windows desktop app through an Electron wrapper (`electron/`); the same HTML/CSS/JS also runs in a browser. Design for a large screen with mouse and keyboard.

## Users

Three groups, in one tool:

- **Genealogists and hobbyists:** review and transcribe individual pages for their own research. Often older, not used to advanced tools; need large text, clear steps and a forgiving workflow (Simple Mode, large text, high contrast already exist for them).
- **Archives, libraries and researchers:** review OCR text in larger volumes and quality-assure digitised material. Work in long sessions; need efficiency and keyboard flow.
- **OCR/ML developers:** create and correct ground truth to measure OCR engines and, later, train model weights on manually produced examples. Need exact, line-level, image-aligned text and clean exports.

## Product Purpose

A text-review tool for scanned printed material: put the source image and its text side by side, correct the text line by line, and produce trustworthy ground truth.

The project was revived to build a way to **measure GLM-OCR** (and possibly other engines) against manually verified text, and possibly to **train weights** on those examples later. Success means a reviewer can turn a scanned page into verified, line-aligned text quickly, and that text can be used both as a readable transcript and as OCR ground truth.

Previous scope was "Newspaper Transcriber", a transcription aid for old newspapers. The purpose is now broader; the product name is an open decision.

## Positioning

Review-first rather than OCR-first: the human-verified line, tied to its exact place in the source image, is the product. OCR (Tesseract today, other engines such as GLM-OCR as the thing being measured) only proposes text. Runs locally on the desktop and stays format-agnostic about where the ground truth goes.

## Operating Context

- Source material: printed text, including **Fraktur** (long s `ſ`, ligatures, historical spelling) and antiqua; newspapers, books and documents. Handwriting is out of scope for now.
- Languages in the material: Swedish and English (OCR profiles `swe`, `eng`, `eng+swe`).
- Workflow today: load image/PDF page → mark ignore areas → mark text blocks in reading order → run OCR → correct line by line in Line Mode → export.
- Ground truth workflow (target): page → regions → lines with coordinates → verified transcription per line → export.

## Capabilities and Constraints

Existing:
- Vanilla HTML + CSS + JavaScript, no build step; Tesseract.js, pdf.js and jsPDF loaded from CDN (desktop app currently needs internet).
- Image/PDF import (PDF: first page only), image enhancement, deskew, ignore/work/reading-order regions, multi-variant OCR with quality diagnostics, Line Mode with block mapping, heading marking, optional OpenAI cleanup, projects in `localStorage`, export to txt/md/doc/pdf/json.
- UI strings centralised in an i18n dictionary in `app.js`; only English exists today.

Required going forward:
- **UI language: Swedish and English**, switchable; Swedish as default.
- **Ground truth export, format-agnostic** at the core, with **Tesseract/tesstrain** (line image + `.gt.txt`) and **PAGE XML** as the first targets.
- **Combine the engines:** searchable PDFs get GLM-OCR's text placed using Tesseract's word positions. Palmemordet already implements this in `tools/wpu-ocr/src/bin/wpu-merge.rs` (DP alignment of Tesseract TSV word boxes with GLM-OCR words; similar words become anchors, words between anchors are distributed in order, unplaceable GLM words go invisibly at the page bottom so they stay searchable). The same alignment can propose each line's text (GLM-OCR text in Tesseract's line box) for a human to verify.
- Measuring OCR output (e.g. GLM-OCR) against verified ground truth.

OCR engines with proven results on Swedish text (from the sibling project `Palmemordet`, `docs/ocr-modelljamforelse.md`):
- **GLM-OCR** (Zhipu AI, 0.9B), run locally through Ollama as `glm-ocr:latest`; lowest character error rate of the engines tested there, about 1 s per page on an RTX 5070 Ti.
- **Tesseract 5.4 with `swe.traineddata`** (tessdata); fast CPU baseline.
- Lesson that motivates this tool: proofread reference text that normalises spelling, strikes pre-printed text or fills in masked text is not verbatim, so every engine scores too high an error rate against it. Against the first page reviewed verbatim, all engines had 0.1–1.3 % character errors. Ground truth here must be verbatim (diplomatic).

Open decisions:
- Product name.
- Transcription rules for ground truth (diplomatic, character-exact including `ſ` and ligatures, is the likely requirement but not yet confirmed).
- Evaluation metrics and how engine output is imported.
- Storage beyond `localStorage` (IndexedDB or files on disk via Electron).

## Evidence on Hand

No sample scans, ground truth sets, benchmark results or user testimonials are in the repository. Do not invent accuracy figures, CER/WER results or user quotes.

## Product Principles

1. **The verified line is the unit of truth.** Every piece of text should be traceable to its exact place in the source image.
2. **Show the source, always.** Reviewing means comparing; the image and the text the user is correcting must be visible together.
3. **Machines propose, people decide.** OCR and AI output are suggestions until a human has reviewed them, and the interface makes that state visible.
4. **Simple by default, deep on demand.** Hobbyists get a calm, guided path; experts get the full toolset and keyboard flow without the simple path getting in their way.
5. **Formats are outputs, not the model.** Keep one internal page/region/line model and export to whatever the downstream tool needs.

## Accessibility & Inclusion

- Older users are a core audience: large interface text option, high-contrast mode and Simple Mode must remain first-class, not afterthoughts.
- Long review sessions: keyboard-complete line workflow, low visual fatigue.
- Text must render Fraktur-relevant characters (`ſ`, `æ`, `ꝛ`, combining marks) correctly in editors and exports.
