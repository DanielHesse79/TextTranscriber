// The tests (tests/review.test.html) run the app in a frame as index.html?storage=<name>:
// every stored key then gets that prefix, so a test run never touches real work.
const STORAGE_NAMESPACE = (() => {
  try {
    const name = new URLSearchParams(window.location.search).get("storage");
    return name && /^[\w-]{1,40}$/.test(name) ? `${name}:` : "";
  } catch {
    return "";
  }
})();
const STORAGE_KEY = `${STORAGE_NAMESPACE}newspaperTranscriberSessionV4`;
const PROJECTS_KEY = `${STORAGE_NAMESPACE}newspaperTranscriberProjectsV1`;
const ACTIVE_PROJECT_KEY = `${STORAGE_NAMESPACE}newspaperTranscriberActiveProjectV1`;
const UI_PROFILE_KEY = `${STORAGE_NAMESPACE}newspaperTranscriberUiProfileV1`;
// The API key is stored on its own, never inside session/project state, so it
// is not duplicated into every saved project or written into exported .json files.
const API_KEY_STORAGE_KEY = `${STORAGE_NAMESPACE}newspaperTranscriberApiKeyV1`;
const DEFAULT_LINE_MODE = true;
const OCR_QUALITY_FIRST = true;
const OCR_SWEDISH_BIAS = true;

const imageInput = document.getElementById("imageInput");
const imageFrame = document.getElementById("imageFrame");
const scanImage = document.getElementById("scanImage");
const placeholderText = document.getElementById("placeholderText");
const annotationLayer = document.getElementById("annotationLayer");
const readingGuide = document.getElementById("readingGuide");
const readingGuideArrow = document.getElementById("readingGuideArrow");
const readingGuideLineNo = document.getElementById("readingGuideLineNo");
const readingGuideLabel = document.getElementById("readingGuideLabel");
const dragRect = document.getElementById("dragRect");

const runOcrBtn = document.getElementById("runOcrBtn");
const structureAssistBtn = document.getElementById("structureAssistBtn");
const toggleLineModeBtn = document.getElementById("toggleLineModeBtn");
const runAiCleanupBtn = document.getElementById("runAiCleanupBtn");
const openEditorSettingsBtn = document.getElementById("openEditorSettingsBtn");
const toggleSnipBtn = document.getElementById("toggleSnipBtn");
const toggleExcludeBtn = document.getElementById("toggleExcludeBtn");
const undoExcludeBtn = document.getElementById("undoExcludeBtn");
const clearExcludeBtn = document.getElementById("clearExcludeBtn");
const toggleRegionBtn = document.getElementById("toggleRegionBtn");
const clearRegionBtn = document.getElementById("clearRegionBtn");
const toggleSequenceBtn = document.getElementById("toggleSequenceBtn");
const clearSequenceBtn = document.getElementById("clearSequenceBtn");

const invertToggle = document.getElementById("invertToggle");
const grayscaleToggle = document.getElementById("grayscaleToggle");
const brightnessRange = document.getElementById("brightnessRange");
const contrastRange = document.getElementById("contrastRange");
const thresholdRange = document.getElementById("thresholdRange");
const resetEnhanceBtn = document.getElementById("resetEnhanceBtn");
const ocrLangSelect = document.getElementById("ocrLangSelect");
const psmSelect = document.getElementById("psmSelect");
const typefaceSelect = document.getElementById("typefaceSelect");
const typefaceStatus = document.getElementById("typefaceStatus");
const typefaceSubclassSelect = document.getElementById("typefaceSubclassSelect");
const detectTypefaceBtn = document.getElementById("detectTypefaceBtn");
const autoPrepToggle = document.getElementById("autoPrepToggle");
const ocrUseVisualToolsToggle = document.getElementById("ocrUseVisualToolsToggle");
const autoDeskewToggle = document.getElementById("autoDeskewToggle");
const ocrEngineSelect = document.getElementById("ocrEngineSelect");
const deskewAngleRange = document.getElementById("deskewAngleRange");
const deskewAngleLabel = document.getElementById("deskewAngleLabel");
const autoStraightenBtn = document.getElementById("autoStraightenBtn");
const blockList = document.getElementById("blockList");
const blockCount = document.getElementById("blockCount");
const ignoreList = document.getElementById("ignoreList");
const ignoreCount = document.getElementById("ignoreCount");
const projectNameInput = document.getElementById("projectNameInput");
const newProjectBtn = document.getElementById("newProjectBtn");
const saveProjectBtn = document.getElementById("saveProjectBtn");
const projectSelect = document.getElementById("projectSelect");
const loadProjectBtn = document.getElementById("loadProjectBtn");
const exportProjectBtn = document.getElementById("exportProjectBtn");
const importProjectBtn = document.getElementById("importProjectBtn");
const importProjectInput = document.getElementById("importProjectInput");
const openSetupBtn = document.getElementById("openSetupBtn");
const simpleModeToggleBtn = document.getElementById("simpleModeToggleBtn");
const guideStepTitle = document.getElementById("guideStepTitle");
const guideStepText = document.getElementById("guideStepText");
const guidePrevBtn = document.getElementById("guidePrevBtn");
const guideNextBtn = document.getElementById("guideNextBtn");
const toolRowEnhance = document.getElementById("toolRowEnhance");
const toolRowMark = document.getElementById("toolRowMark");
const toolRowOcr = document.getElementById("toolRowOcr");

const transcriptArea = document.getElementById("transcriptArea");
const statusText = document.getElementById("statusText");
const ocrProgress = document.getElementById("ocrProgress");
const ocrInsights = document.getElementById("ocrInsights");
const ocrInsightsText = document.getElementById("ocrInsightsText");

const clearBtn = document.getElementById("clearBtn");
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const resetZoomBtn = document.getElementById("resetZoomBtn");

const downloadTxtBtn = document.getElementById("downloadTxtBtn");
const downloadMdBtn = document.getElementById("downloadMdBtn");
const downloadDocBtn = document.getElementById("downloadDocBtn");
const downloadPdfBtn = document.getElementById("downloadPdfBtn");

const apiKeyInput = document.getElementById("apiKeyInput");
const modelInput = document.getElementById("modelInput");
const autoFollowToggle = document.getElementById("autoFollowToggle");
const activeBlockIndicator = document.getElementById("activeBlockIndicator");
const clipsContainer = document.getElementById("clipsContainer");

const lineModePanel = document.getElementById("lineModePanel");
const sourceLinesList = document.getElementById("sourceLinesList");
const lineEditArea = document.getElementById("lineEditArea");
const clipsSection = document.getElementById("clipsSection");
const prevLineBtn = document.getElementById("prevLineBtn");
const nextLineBtn = document.getElementById("nextLineBtn");
const saveNextLineBtn = document.getElementById("saveNextLineBtn");
const syncLinesBtn = document.getElementById("syncLinesBtn");
const insertLineBtn = document.getElementById("insertLineBtn");
const insertLineAboveBtn = document.getElementById("insertLineAboveBtn");
const deleteLineBtn = document.getElementById("deleteLineBtn");
const lineModeCount = document.getElementById("lineModeCount");
const lineBlockMap = document.getElementById("lineBlockMap");
const lineTypeIndicator = document.getElementById("lineTypeIndicator");
const toggleHeadingBtn = document.getElementById("toggleHeadingBtn");
const toggleSubheadingBtn = document.getElementById("toggleSubheadingBtn");

const setupModal = document.getElementById("setupModal");
const setupTitle = document.getElementById("setupTitle");
const setupTextSizeSelect = document.getElementById("setupTextSizeSelect");
const setupHighContrastToggle = document.getElementById("setupHighContrastToggle");
const setupSimpleModeToggle = document.getElementById("setupSimpleModeToggle");
const setupSaveBtn = document.getElementById("setupSaveBtn");
const setupTextSizeLabel = document.getElementById("setupTextSizeLabel");
const setupTextSizeLargeOption = document.getElementById("setupTextSizeLargeOption");
const setupTextSizeNormalOption = document.getElementById("setupTextSizeNormalOption");
const setupHighContrastLabel = document.getElementById("setupHighContrastLabel");
const setupSimpleModeLabel = document.getElementById("setupSimpleModeLabel");
const docLangModal = document.getElementById("docLangModal");
const docLangTitle = document.getElementById("docLangTitle");
const docLangHelpText = document.getElementById("docLangHelpText");
const docLangLabel = document.getElementById("docLangLabel");
const docLangSelect = document.getElementById("docLangSelect");
const docLangMixedOption = document.getElementById("docLangMixedOption");
const docLangSweOption = document.getElementById("docLangSweOption");
const docLangEngOption = document.getElementById("docLangEngOption");
const docLangApplyBtn = document.getElementById("docLangApplyBtn");
const editorSettingsModal = document.getElementById("editorSettingsModal");
const editorSettingsTitle = document.getElementById("editorSettingsTitle");
const editorSettingsHelpText = document.getElementById("editorSettingsHelpText");
const closeEditorSettingsBtn = document.getElementById("closeEditorSettingsBtn");
const appTitle = document.getElementById("appTitle");
const workflowText = document.getElementById("workflowText");
const sourceTitle = document.getElementById("sourceTitle");
const transcriptTitle = document.getElementById("transcriptTitle");
const ocrInsightsSummary = document.getElementById("ocrInsightsSummary");
const typingIndicatorLabel = document.getElementById("typingIndicatorLabel");
const lineShortcutsText = document.getElementById("lineShortcutsText");
const clipsTitle = document.getElementById("clipsTitle");
const clipsHelpText = document.getElementById("clipsHelpText");
const setupHelpText = document.getElementById("setupHelpText");
const stepTabs = Array.from(document.querySelectorAll("[data-step-tab]"));
const stepPanels = Array.from(document.querySelectorAll("[data-step-panel]"));
const approveLineBtn = document.getElementById("approveLineBtn");
const rejectLineBtn = document.getElementById("rejectLineBtn");
const reviewProgressText = document.getElementById("reviewProgressText");
const reviewProgressBar = document.getElementById("reviewProgressBar");
const langSvBtn = document.getElementById("langSvBtn");
const langEnBtn = document.getElementById("langEnBtn");
const lineEditorEl = document.getElementById("lineEditor");
const lineStatusIndicator = document.getElementById("lineStatusIndicator");
const importPageXmlBtn = document.getElementById("importPageXmlBtn");
const pageXmlInput = document.getElementById("pageXmlInput");
const textSourceNote = document.getElementById("textSourceNote");
const textSourceEngine = document.getElementById("textSourceEngine");
const textSourceFile = document.getElementById("textSourceFile");
const textSourceNotes = document.getElementById("textSourceNotes");

let currentImageUrl = "";
let currentImageName = "";
let zoomLevel = 1;
// Once the user zooms, following a line only scrolls; it never zooms over their choice.
let zoomChosenByUser = false;
let saveTimer = null;
let clipCount = 0;
let dragState = null;
let activeTool = "none";
let excludeRects = [];
let ocrRegion = null;
let sequenceRects = [];
let selectedAnnotation = null;
let annotationDrag = null;
let ocrWorker = null;
let ocrWorkerLang = "";
let draggingBlockIndex = null;
let currentFocusAnnotation = null;
let deskewAngle = 0;
// The scan is straightened visibly: the displayed image is the source rotated by
// deskewAngle. sourceOriginalSrc holds the image as loaded (with sourceBaseAngle
// already baked in, 0 for a fresh load), so every new angle is rendered from it
// instead of rotating an already rotated copy again.
let sourceOriginalSrc = null;
let sourceBaseAngle = 0;

let lineModeActive = false;
// One object per printed line, in reading order (see createLine). The review
// text, what each engine read and the line's place on the scan travel together,
// so an insert, delete or merge can never put them out of step.
let reviewLines = [];
// Where the line text came from, e.g. { kind: "page-xml", engine: "Transkribus · ..." }.
let textSource = null;
let lastApprovedIndex = -1;
let activeStep = 1;
let currentLineIndex = 0;
let currentFocusLineIndex = null;
// Lines an OCR run produced, waiting for line mode (an array of line objects).
let pendingLineModeInit = null;
let simpleMode = true;
let guidedStep = 1;
let ocrRunReport = null;
// Typeface class of the scan (Fraktur, antiqua or mixed), see detectTypeface().
let typefaceState = null;
let typefaceDetectionPromise = null;
let uiProfile = {
  configured: false,
  textSize: "large",
  highContrast: false,
  simpleMode: true,
  language: "sv",
};

const translations = {
  en: {
    "app.title": "Text Review",
    "app.workflow": "Load an image, mark areas, read the text with OCR, review line by line, export.",
    "nav.steps": "Work steps",
    "step.image": "Image",
    "step.areas": "Areas",
    "step.ocr": "Read text",
    "step.review": "Review",
    "step.export": "Export",
    "menu.project": "Project",
    "menu.settings": "Settings",
    "menu.clear": "Clear",
    "menu.more": "More",
    "panel.source": "Source",
    "panel.transcript": "Galley",
    "btn.newProject": "New project",
    "btn.saveProject": "Save project",
    "btn.loadProject": "Open project",
    "btn.exportProject": "Export project (.json)",
    "btn.importProject": "Import project (.json)",
    "btn.setup": "Display and accessibility",
    "btn.settings": "AI and editing",
    "btn.loadTextImage": "Load image or PDF",
    "btn.fitWidth": "Fit to page width",
    "btn.zoomGroup": "Zoom",
    "btn.resetZoom": "100 %",
    "btn.zoomIn": "Zoom in",
    "btn.zoomOut": "Zoom out",
    "btn.snipTool": "Snip",
    "btn.snipOn": "Snip: on",
    "btn.ignoreArea": "Ignore area",
    "btn.ignoreOn": "Ignore area: on",
    "btn.undoIgnore": "Undo ignore",
    "btn.clearExclusions": "Clear ignored areas",
    "btn.markWorkArea": "Work area",
    "btn.workAreaOn": "Work area: on",
    "btn.clearRegion": "Clear work area",
    "btn.textOrderMode": "Reading order",
    "btn.textOrderOn": "Reading order: on",
    "btn.clearTextOrder": "Clear reading order",
    "btn.resetImageTools": "Reset adjustments",
    "btn.detectStraighten": "Straighten page",
    "btn.runOcrAssist": "Read text (OCR)",
    "btn.importPageXml": "Import PAGE XML",
    "source.label": "Text from",
    "source.unknownEngine": "unknown engine (PAGE XML)",
    "pagexml.needImage": "Load the page image first, then import its PAGE XML.",
    "pagexml.failed": "Could not read the PAGE XML file: {reason}",
    "pagexml.err.xml": "the file is not well-formed XML.",
    "pagexml.err.notPage": "it has no PAGE Page element.",
    "pagexml.noLines": "The PAGE XML file contains no text lines.",
    "pagexml.done": "Imported {lines} lines in {blocks} blocks from {engine}.",
    "pagexml.note.size": "The PAGE file describes a {pw} × {ph} px image; the loaded image is {iw} × {ih} px. Line positions were scaled to fit.",
    "pagexml.note.aspect": "The proportions differ as well, so line positions may be off. Check that this is the right image.",
    "pagexml.note.noSize": "The PAGE file gives no image size; line positions are used as they are.",
    "pagexml.note.filename": "The PAGE file belongs to the image {expected}; the loaded image is {loaded}.",
    "pagexml.note.wordsJoined": "{count} lines had text only at word level; the words were joined with single spaces.",
    "pagexml.note.emptyLines": "{count} lines have no text.",
    "pagexml.note.noCoords": "{count} lines have no coordinates; the reading band shows their block instead.",
    "pagexml.note.wordsJoined.one": "1 line had text only at word level; the words were joined with single spaces.",
    "pagexml.note.emptyLines.one": "1 line has no text.",
    "pagexml.note.noCoords.one": "1 line has no coordinates; the reading band shows its block instead.",
    "confirm.importPageXml": "Replace the current lines and text order blocks with the lines from the PAGE XML file? Review marks on the current lines will be lost.",
    "btn.structureAssist": "Find headings",
    "btn.lineMode": "Line view",
    "btn.exitLineMode": "Show full text",
    "btn.aiCleanup": "AI cleanup",
    "btn.clear": "Clear text",
    "btn.approve": "Approve line",
    "btn.reject": "Reject",
    "btn.unreject": "Undo reject",
    "btn.markHeading": "Mark as heading",
    "btn.markSubheading": "Mark as subheading",
    "btn.insertAbove": "Insert line above",
    "btn.insertLine": "Insert line below",
    "btn.deleteLine": "Delete line",
    "btn.markNormal": "Mark as body text",
    "btn.previous": "Previous",
    "btn.next": "Next",
    "btn.done": "Done",
    "btn.saveNext": "Save + next",
    "btn.syncTranscript": "Sync to full text",
    "btn.saveSetup": "Save",
    "btn.useLanguage": "Use language",
    "btn.moveUp": "Move up",
    "btn.moveDown": "Move down",
    "btn.deleteBlock": "Delete block",
    "btn.deleteIgnore": "Delete ignored area",
    "label.projectName": "Project name",
    "label.untitled": "Untitled project",
    "label.openProject": "Open saved project",
    "label.selectProject": "Select…",
    "label.currentBlock": "Current block",
    "label.none": "None",
    "label.markedTextArea": "Work area",
    "label.textArea": "Work area",
    "label.focus": "Focus",
    "label.ocrAnalysis": "OCR analysis",
    "label.ocrInsightsEmpty": "Read text with OCR to see quality diagnostics.",
    "label.blockNone": "No blocks yet. Use Reading order in step 2.",
    "label.ignoreNone": "Nothing ignored.",
    "label.blockMapEmpty": "No block",
    "label.blockMap": "Block {block} / {blocks} · row {row} / {rows}",
    "label.blockMapShort": "Block {block} / {blocks}",
    "label.blockN": "Block {n}",
    "label.ignoreN": "Area {n}",
    "label.lineN": "Line {n}",
    "tool.ocrEngine": "Engine",
    "engine.glm": "GLM-OCR (Ollama)",
    "engine.tesseractLocal": "Tesseract (installed)",
    "engine.tesseractBrowser": "Tesseract in the browser",
    "engine.missing": "not found",
    "engine.needServer": "start server.py",
    "btn.components": "OCR engines",
    "btn.manageEngines": "Manage engines",
    "btn.cancel": "Cancel",
    "comp.title": "OCR engines",
    "comp.help": "The engines read the text in the image. Everything runs on this computer.",
    "comp.lang.swe": "Swedish",
    "comp.lang.eng": "English",
    "comp.lang.frk": "Fraktur",
    "comp.tessReady": "Ready · {langs}",
    "comp.tessBundled": "included with the app",
    "comp.tessMissing": "Not found",
    "comp.ollamaRunning": "Installed and running",
    "comp.ollamaStopped": "Installed, not running",
    "comp.ollamaMissing": "Not installed. Runs GLM-OCR on this computer.",
    "comp.ollamaUnknown": "Not reached",
    "comp.ollamaInstall": "Install Ollama",
    "comp.ollamaStart": "Start Ollama",
    "comp.glmReady": "Ready · reads the text, Tesseract places the lines",
    "comp.glmMissing": "Not downloaded (about 2.7 GB)",
    "comp.glmNeedsOllama": "Needs Ollama",
    "comp.glmPull": "Download GLM-OCR",
    "comp.phase.download": "Downloading Ollama: {done} of {total}",
    "comp.phase.downloadUnknown": "Downloading Ollama: {done}",
    "comp.phase.verify": "Checking that the installer is signed by Ollama...",
    "comp.phase.install": "Follow the Ollama installer in its own window.",
    "comp.phase.start": "Starting Ollama...",
    "comp.phase.pull": "Downloading GLM-OCR: {done} of {total}",
    "comp.phase.pullStatus": "GLM-OCR: {status}",
    "comp.done": "Done. GLM-OCR is ready.",
    "comp.ollamaReady": "Ollama is running. Download GLM-OCR next.",
    "comp.failed": "Did not work: {error}",
    "comp.cancelled": "Cancelled.",
    "comp.desktopNote": "Tesseract is always there. GLM-OCR is optional and reads difficult pages better; it needs about 3 GB of disk space.",
    "comp.serverNote": "The engines are reached through server.py. GLM-OCR is installed with Ollama: ollama pull glm-ocr.",
    "comp.browserNote": "In the browser, start the app with server.py to use the engines on this computer. GLM-OCR is installed with Ollama: ollama pull glm-ocr.",
    "galley.colLine": "Line",
    "galley.colText": "Text",
    "galley.colMargin": "Margin",
    "label.blockShort": "Block {block} / {blocks}",
    "label.lineOf": "Line {n} / {total}",
    "label.reviewProgress": "{done} of {total} lines approved",
    "label.simpleMode": "Simple mode: {state}",
    "label.simpleOn": "on",
    "label.simpleOff": "off",
    "label.stepOf": "Step {step} of 5",
    "label.typePrefix": "Type: {type}",
    "label.editedLines": "{count} corrected line(s)",
    "status.todo": "Not reviewed",
    "status.ok": "Approved",
    "status.rejected": "Rejected",
    "kind.heading": "Heading",
    "kind.subheading": "Subheading",
    "kind.normal": "Body text",
    "blocks.title": "Reading order",
    "blocks.help": "Red areas are always skipped. Blue blocks are read in number order.",
    "blocks.ignoreTitle": "Ignored",
    "tool.invert": "Invert",
    "tool.grayscale": "Grayscale",
    "tool.brightness": "Brightness",
    "tool.contrast": "Contrast",
    "tool.threshold": "Threshold",
    "tool.ocrLanguage": "OCR language",
    "tool.layout": "Layout",
    "tool.layoutColumns": "Newspaper columns",
    "tool.layoutBlock": "Single text block",
    "tool.layoutSparse": "Sparse text",
    "tool.autoPrep": "Automatic preprocessing",
    "tool.useImageTools": "Use image adjustments",
    "tool.autoDeskew": "Straighten on load",
    "tool.deskewAngle": "Angle",
    "export.transcript": "Transcript",
    "export.gtNote": "Ground truth (PAGE XML, tesstrain) and searchable PDF with GLM-OCR text come in the next step.",
    "settings.apiKey": "OpenAI API key (optional)",
    "settings.model": "Model",
    "settings.autoFollow": "Follow along in the source image while I type",
    "confirm.newProject": "Start a new project and clear the current workspace?",
    "confirm.newImage": "Load a new image? The text, line positions and approvals from the current image are cleared so they cannot end up on the wrong page. Save the project first if you want to keep them.",
    "status.newImageCancelled": "Kept the current image and its text.",
    "confirm.deleteLine": "Delete this line? This cannot be undone.",
    "confirm.clear": "Clear all text and clips from the workspace? This cannot be undone.",
    "galley.empty": "No text yet. Read the text with OCR in step 3.",
    "guide.step1": "Load a scanned page or PDF to begin.",
    "guide.step2": "Mark red Ignore areas over ads and noise, then blue Reading order blocks in the order the text is read.",
    "guide.step3": "Read the text with OCR. It can take a minute.",
    "guide.step4": "Check each line against the scan. Press Enter to approve.",
    "guide.step5": "Export the text when the lines are reviewed.",
    "placeholder.source": "Load a scanned page or PDF to begin.",
    "placeholder.transcript": "The full text appears here after OCR. You can also type or paste text.",
    "placeholder.lineEditor": "Type the line exactly as printed…",
    "setup.title": "Display and accessibility",
    "setup.help": "Choose how the interface looks. This does not change the scanned page.",
    "setup.language": "Document language",
    "setup.textSize": "Interface text size",
    "setup.highContrast": "High contrast",
    "setup.simpleMode": "Simple mode (fewer tools visible)",
    "setup.sizeLarge": "Large (recommended)",
    "setup.sizeNormal": "Normal",
    "docLang.title": "Language of this document",
    "docLang.help": "Choose the OCR language for this document. You can choose again for every new file.",
    "docLang.label": "OCR language",
    "docLang.mixed": "English + Swedish",
    "docLang.swe": "Swedish",
    "docLang.eng": "English",
    "docLang.fraktur": "Fraktur + Swedish",
    "docLang.mixedTypeface": "Swedish + Fraktur (mixed)",
    "typeface.label": "Typeface",
    "typeface.auto": "Automatic",
    "typeface.autoWith": "Automatic: {typeface}",
    "typeface.blackletter": "Fraktur style (blackletter)",
    "typeface.antiqua": "Antiqua (roman)",
    "typeface.mixed": "Mixed (Fraktur style and antiqua)",
    "typeface.unknown": "Not determined",
    "typeface.short.blackletter": "Fraktur style",
    "typeface.short.antiqua": "Antiqua",
    "typeface.short.mixed": "Mixed",
    "typeface.subclassLabel": "Style",
    "typeface.subclassNone": "Not specified",
    "typeface.sub.fraktur": "Fraktur",
    "typeface.sub.schwabacher": "Schwabacher",
    "typeface.sub.textura": "Textura",
    "typeface.sub.rotunda": "Rotunda",
    "typeface.sub.renaissance": "Renaissance antiqua (Garamond, Caslon)",
    "typeface.sub.transitional": "Transitional antiqua (Baskerville)",
    "typeface.sub.didone": "Didone (Bodoni, Didot, Walbaum)",
    "typeface.sub.egyptienne": "Egyptienne (slab serif)",
    "typeface.sub.grotesk": "Grotesque (sans serif)",
    "typeface.sub.script": "Printed script",
    "typeface.reportSubclass": "Style, chosen by hand: {name}",
    "typeface.detect": "Detect typeface",
    "typeface.detecting": "Detecting typeface…",
    "typeface.waiting": "Waiting for the typeface detection to finish…",
    "typeface.notAnalysed": "Not analysed yet",
    "typeface.detected.blackletter": "Fraktur style detected",
    "typeface.detected.antiqua": "Antiqua detected",
    "typeface.detected.mixed": "Mixed: Fraktur style and antiqua detected",
    "typeface.detected.unknown": "Typeface could not be determined",
    "typeface.manual": "Chosen by hand · detected: {typeface}",
    "typeface.blockCount": "{blackletter} of {total} blocks in Fraktur style",
    "typeface.failed": "Typeface detection failed: {message}",
    "typeface.report": "Typeface: {typeface} ({source})",
    "typeface.sourceAuto": "detected automatically",
    "typeface.sourceManual": "chosen by hand",
    "typeface.reportSample": "{label}: {typeface} · confidence roman {roman} / Fraktur {fraktur} · ſ {longS}",
    "typeface.sampleBand": "Page band {n}",
    "typeface.sampleBlock": "Block {n}",
    "typeface.samplePage": "Page",
    "editorSettings.title": "AI and editing",
    "editorSettings.help": "The API key is stored only on this computer and is never included in exported projects.",
    "clips.title": "Clips",
    "clips.help": "The Snip tool inserts image clips into the full text. Previews appear here.",
    "shortcuts.lineMode":
      "<kbd>Enter</kbd> approve and next · <kbd>Alt</kbd>+<kbd>↓</kbd> next · <kbd>Alt</kbd>+<kbd>↑</kbd> previous · <kbd>Shift</kbd>+<kbd>Enter</kbd> new line",
  },
  sv: {
    "app.title": "Textgranskning",
    "app.workflow": "Ladda en bild, markera områden, tolka texten med OCR, granska rad för rad, exportera.",
    "nav.steps": "Arbetssteg",
    "step.image": "Bild",
    "step.areas": "Områden",
    "step.ocr": "Tolka text",
    "step.review": "Granska",
    "step.export": "Exportera",
    "menu.project": "Projekt",
    "menu.settings": "Inställningar",
    "menu.clear": "Rensa",
    "menu.more": "Mer",
    "panel.source": "Källa",
    "panel.transcript": "Avdrag",
    "btn.newProject": "Nytt projekt",
    "btn.saveProject": "Spara projekt",
    "btn.loadProject": "Öppna projekt",
    "btn.exportProject": "Exportera projekt (.json)",
    "btn.importProject": "Importera projekt (.json)",
    "btn.setup": "Visning och tillgänglighet",
    "btn.settings": "AI och redigering",
    "btn.loadTextImage": "Ladda bild eller PDF",
    "btn.fitWidth": "Anpassa till sidbredden",
    "btn.zoomGroup": "Zoom",
    "btn.resetZoom": "100 %",
    "btn.zoomIn": "Zooma in",
    "btn.zoomOut": "Zooma ut",
    "btn.snipTool": "Klipp ut",
    "btn.snipOn": "Klipp ut: på",
    "btn.ignoreArea": "Ignorera område",
    "btn.ignoreOn": "Ignorera område: på",
    "btn.undoIgnore": "Ångra ignorering",
    "btn.clearExclusions": "Rensa ignorerade områden",
    "btn.markWorkArea": "Arbetsyta",
    "btn.workAreaOn": "Arbetsyta: på",
    "btn.clearRegion": "Rensa arbetsyta",
    "btn.textOrderMode": "Läsordning",
    "btn.textOrderOn": "Läsordning: på",
    "btn.clearTextOrder": "Rensa läsordning",
    "btn.resetImageTools": "Återställ justeringar",
    "btn.detectStraighten": "Räta upp sidan",
    "btn.runOcrAssist": "Tolka text (OCR)",
    "btn.importPageXml": "Importera PAGE XML",
    "source.label": "Text från",
    "source.unknownEngine": "okänd motor (PAGE XML)",
    "pagexml.needImage": "Ladda sidans bild först och importera sedan dess PAGE XML.",
    "pagexml.failed": "Kunde inte läsa PAGE XML-filen: {reason}",
    "pagexml.err.xml": "filen är inte giltig XML.",
    "pagexml.err.notPage": "den saknar PAGE-elementet Page.",
    "pagexml.noLines": "PAGE XML-filen innehåller inga textrader.",
    "pagexml.done": "Importerade {lines} rader i {blocks} block från {engine}.",
    "pagexml.note.size": "PAGE-filen beskriver en bild på {pw} × {ph} px; inladdad bild är {iw} × {ih} px. Radernas lägen har skalats om.",
    "pagexml.note.aspect": "Proportionerna skiljer sig också, så radernas lägen kan hamna fel. Kontrollera att det är rätt bild.",
    "pagexml.note.noSize": "PAGE-filen anger ingen bildstorlek; radernas lägen används som de är.",
    "pagexml.note.filename": "PAGE-filen hör till bilden {expected}; inladdad bild är {loaded}.",
    "pagexml.note.wordsJoined": "{count} rader hade text bara på ordnivå; orden fogades ihop med ett mellanslag.",
    "pagexml.note.emptyLines": "{count} rader saknar text.",
    "pagexml.note.noCoords": "{count} rader saknar koordinater; läsbandet visar deras block i stället.",
    "pagexml.note.wordsJoined.one": "1 rad hade text bara på ordnivå; orden fogades ihop med ett mellanslag.",
    "pagexml.note.emptyLines.one": "1 rad saknar text.",
    "pagexml.note.noCoords.one": "1 rad saknar koordinater; läsbandet visar dess block i stället.",
    "confirm.importPageXml": "Ersätta nuvarande rader och textordningsblock med raderna från PAGE XML-filen? Granskningsmarkeringar på nuvarande rader går förlorade.",
    "btn.structureAssist": "Hitta rubriker",
    "btn.lineMode": "Radvy",
    "btn.exitLineMode": "Visa hela texten",
    "btn.aiCleanup": "AI-städning",
    "btn.clear": "Rensa text",
    "btn.approve": "Godkänn rad",
    "btn.reject": "Underkänn",
    "btn.unreject": "Ångra underkänd",
    "btn.markHeading": "Markera som rubrik",
    "btn.markSubheading": "Markera som underrubrik",
    "btn.insertAbove": "Infoga rad ovanför",
    "btn.insertLine": "Infoga rad nedanför",
    "btn.deleteLine": "Ta bort rad",
    "btn.markNormal": "Markera som brödtext",
    "btn.previous": "Föregående",
    "btn.next": "Nästa",
    "btn.done": "Klar",
    "btn.saveNext": "Spara + nästa",
    "btn.syncTranscript": "Synka till hela texten",
    "btn.saveSetup": "Spara",
    "btn.useLanguage": "Använd språk",
    "btn.moveUp": "Flytta upp",
    "btn.moveDown": "Flytta ned",
    "btn.deleteBlock": "Ta bort block",
    "btn.deleteIgnore": "Ta bort ignorerat område",
    "label.projectName": "Projektnamn",
    "label.untitled": "Namnlöst projekt",
    "label.openProject": "Öppna sparat projekt",
    "label.selectProject": "Välj…",
    "label.currentBlock": "Aktuellt block",
    "label.none": "Inget",
    "label.markedTextArea": "Arbetsyta",
    "label.textArea": "Arbetsyta",
    "label.focus": "Fokus",
    "label.ocrAnalysis": "OCR-analys",
    "label.ocrInsightsEmpty": "Tolka texten med OCR för att se kvalitetsanalys.",
    "label.blockNone": "Inga block än. Använd Läsordning i steg 2.",
    "label.ignoreNone": "Inget ignoreras.",
    "label.blockMapEmpty": "Inget block",
    "label.blockMap": "Block {block} / {blocks} · rad {row} / {rows}",
    "label.blockMapShort": "Block {block} / {blocks}",
    "label.blockN": "Block {n}",
    "label.ignoreN": "Område {n}",
    "label.lineN": "Rad {n}",
    "tool.ocrEngine": "Motor",
    "engine.glm": "GLM-OCR (Ollama)",
    "engine.tesseractLocal": "Tesseract (installerad)",
    "engine.tesseractBrowser": "Tesseract i webbläsaren",
    "engine.missing": "hittades inte",
    "engine.needServer": "starta server.py",
    "btn.components": "OCR-motorer",
    "btn.manageEngines": "Hantera motorer",
    "btn.cancel": "Avbryt",
    "comp.title": "OCR-motorer",
    "comp.help": "Motorerna läser texten i bilden. Allt körs på den här datorn.",
    "comp.lang.swe": "svenska",
    "comp.lang.eng": "engelska",
    "comp.lang.frk": "fraktur",
    "comp.tessReady": "Klar · {langs}",
    "comp.tessBundled": "ingår i appen",
    "comp.tessMissing": "Hittades inte",
    "comp.ollamaRunning": "Installerat och igång",
    "comp.ollamaStopped": "Installerat, inte igång",
    "comp.ollamaMissing": "Inte installerat. Kör GLM-OCR på den här datorn.",
    "comp.ollamaUnknown": "Nås inte",
    "comp.ollamaInstall": "Installera Ollama",
    "comp.ollamaStart": "Starta Ollama",
    "comp.glmReady": "Klar · läser texten, Tesseract placerar raderna",
    "comp.glmMissing": "Inte hämtad (ca 2,7 GB)",
    "comp.glmNeedsOllama": "Kräver Ollama",
    "comp.glmPull": "Hämta GLM-OCR",
    "comp.phase.download": "Laddar ner Ollama: {done} av {total}",
    "comp.phase.downloadUnknown": "Laddar ner Ollama: {done}",
    "comp.phase.verify": "Kontrollerar att installationsfilen är signerad av Ollama...",
    "comp.phase.install": "Följ Ollamas installation i dess eget fönster.",
    "comp.phase.start": "Startar Ollama...",
    "comp.phase.pull": "Hämtar GLM-OCR: {done} av {total}",
    "comp.phase.pullStatus": "GLM-OCR: {status}",
    "comp.done": "Klart. GLM-OCR är redo.",
    "comp.ollamaReady": "Ollama är igång. Hämta GLM-OCR härnäst.",
    "comp.failed": "Det gick inte: {error}",
    "comp.cancelled": "Avbrutet.",
    "comp.desktopNote": "Tesseract finns alltid. GLM-OCR är valfri och läser svåra sidor bättre; den behöver ungefär 3 GB diskutrymme.",
    "comp.serverNote": "Motorerna nås genom server.py. GLM-OCR installeras med Ollama: ollama pull glm-ocr.",
    "comp.browserNote": "I webbläsaren startar du appen med server.py för att använda motorerna på den här datorn. GLM-OCR installeras med Ollama: ollama pull glm-ocr.",
    "galley.colLine": "Rad",
    "galley.colText": "Text",
    "galley.colMargin": "Marginal",
    "label.blockShort": "Block {block} / {blocks}",
    "label.lineOf": "Rad {n} / {total}",
    "label.reviewProgress": "{done} av {total} rader godkända",
    "label.simpleMode": "Enkelt läge: {state}",
    "label.simpleOn": "på",
    "label.simpleOff": "av",
    "label.stepOf": "Steg {step} av 5",
    "label.typePrefix": "Typ: {type}",
    "label.editedLines": "{count} rättade rader",
    "status.todo": "Ej granskad",
    "status.ok": "Godkänd",
    "status.rejected": "Underkänd",
    "kind.heading": "Rubrik",
    "kind.subheading": "Underrubrik",
    "kind.normal": "Brödtext",
    "blocks.title": "Läsordning",
    "blocks.help": "Röda områden hoppas alltid över. Blå block läses i nummerordning.",
    "blocks.ignoreTitle": "Ignoreras",
    "tool.invert": "Invertera",
    "tool.grayscale": "Gråskala",
    "tool.brightness": "Ljusstyrka",
    "tool.contrast": "Kontrast",
    "tool.threshold": "Tröskel",
    "tool.ocrLanguage": "OCR-språk",
    "tool.layout": "Layout",
    "tool.layoutColumns": "Tidningsspalter",
    "tool.layoutBlock": "Ett textblock",
    "tool.layoutSparse": "Gles text",
    "tool.autoPrep": "Automatisk förbehandling",
    "tool.useImageTools": "Använd bildjusteringar",
    "tool.autoDeskew": "Räta upp vid inläsning",
    "tool.deskewAngle": "Vinkel",
    "export.transcript": "Avskrift",
    "export.gtNote": "Ground truth (PAGE XML, tesstrain) och sökbar PDF med GLM-OCR-text byggs i nästa steg.",
    "settings.apiKey": "OpenAI API-nyckel (valfri)",
    "settings.model": "Modell",
    "settings.autoFollow": "Följ med i källbilden medan jag skriver",
    "confirm.newProject": "Starta ett nytt projekt och rensa nuvarande arbetsyta?",
    "confirm.newImage": "Ladda en ny bild? Texten, radpositionerna och godkännandena från nuvarande bild rensas så att de inte hamnar på fel sida. Spara projektet först om du vill behålla dem.",
    "status.newImageCancelled": "Behöll nuvarande bild och dess text.",
    "confirm.deleteLine": "Ta bort den här raden? Det går inte att ångra.",
    "confirm.clear": "Rensa all text och alla urklipp från arbetsytan? Det går inte att ångra.",
    "galley.empty": "Ingen text än. Tolka texten med OCR i steg 3.",
    "guide.step1": "Ladda en skannad sida eller PDF för att börja.",
    "guide.step2": "Markera röda ignoreringsområden över annonser och brus, sedan blå block i den ordning texten läses.",
    "guide.step3": "Tolka texten med OCR. Det kan ta en stund.",
    "guide.step4": "Jämför varje rad med bilden. Tryck Enter för att godkänna.",
    "guide.step5": "Exportera texten när raderna är granskade.",
    "placeholder.source": "Ladda en skannad sida eller PDF för att börja.",
    "placeholder.transcript": "Hela texten visas här efter OCR. Du kan också skriva eller klistra in text.",
    "placeholder.lineEditor": "Skriv raden exakt som den står i trycket…",
    "setup.title": "Visning och tillgänglighet",
    "setup.help": "Välj hur gränssnittet ska se ut. Det ändrar inte den skannade sidan.",
    "setup.language": "Dokumentets språk",
    "setup.textSize": "Textstorlek i gränssnittet",
    "setup.highContrast": "Hög kontrast",
    "setup.simpleMode": "Enkelt läge (färre verktyg synliga)",
    "setup.sizeLarge": "Stor (rekommenderas)",
    "setup.sizeNormal": "Normal",
    "docLang.title": "Dokumentets språk",
    "docLang.help": "Välj OCR-språk för det här dokumentet. Du kan välja på nytt för varje fil.",
    "docLang.label": "OCR-språk",
    "docLang.mixed": "Engelska + svenska",
    "docLang.swe": "Svenska",
    "docLang.eng": "Engelska",
    "docLang.fraktur": "Fraktur + svenska",
    "docLang.mixedTypeface": "Svenska + fraktur (blandat)",
    "typeface.label": "Typsnitt",
    "typeface.auto": "Automatiskt",
    "typeface.autoWith": "Automatiskt: {typeface}",
    "typeface.blackletter": "Frakturstil",
    "typeface.antiqua": "Antikva",
    "typeface.mixed": "Blandat (frakturstil och antikva)",
    "typeface.unknown": "Inte avgjort",
    "typeface.short.blackletter": "Frakturstil",
    "typeface.short.antiqua": "Antikva",
    "typeface.short.mixed": "Blandat",
    "typeface.subclassLabel": "Stil",
    "typeface.subclassNone": "Inte angiven",
    "typeface.sub.fraktur": "Fraktur",
    "typeface.sub.schwabacher": "Schwabacher",
    "typeface.sub.textura": "Textura",
    "typeface.sub.rotunda": "Rotunda",
    "typeface.sub.renaissance": "Renässansantikva (Garamond, Caslon)",
    "typeface.sub.transitional": "Övergångsantikva (Baskerville)",
    "typeface.sub.didone": "Nyantikva (Bodoni, Didot, Walbaum)",
    "typeface.sub.egyptienne": "Egyptienne",
    "typeface.sub.grotesk": "Grotesk",
    "typeface.sub.script": "Tryckt skrivstil",
    "typeface.reportSubclass": "Stil, valt för hand: {name}",
    "typeface.detect": "Analysera typsnitt",
    "typeface.detecting": "Analyserar typsnitt…",
    "typeface.waiting": "Väntar på att typsnittsanalysen blir klar…",
    "typeface.notAnalysed": "Inte analyserat än",
    "typeface.detected.blackletter": "Frakturstil upptäckt",
    "typeface.detected.antiqua": "Antikva upptäckt",
    "typeface.detected.mixed": "Blandat: frakturstil och antikva upptäckt",
    "typeface.detected.unknown": "Typsnittet gick inte att avgöra",
    "typeface.manual": "Valt för hand · upptäckt: {typeface}",
    "typeface.blockCount": "{blackletter} av {total} block i frakturstil",
    "typeface.failed": "Typsnittsanalysen misslyckades: {message}",
    "typeface.report": "Typsnitt: {typeface} ({source})",
    "typeface.sourceAuto": "upptäckt automatiskt",
    "typeface.sourceManual": "valt för hand",
    "typeface.reportSample": "{label}: {typeface} · säkerhet antikva {roman} / fraktur {fraktur} · ſ {longS}",
    "typeface.sampleBand": "Sidband {n}",
    "typeface.sampleBlock": "Block {n}",
    "typeface.samplePage": "Sidan",
    "editorSettings.title": "AI och redigering",
    "editorSettings.help": "API-nyckeln sparas bara på den här datorn och följer aldrig med i exporterade projekt.",
    "clips.title": "Urklipp",
    "clips.help": "Klipp ut-verktyget lägger in bildurklipp i hela texten. Förhandsvisningar visas här.",
    "shortcuts.lineMode":
      "<kbd>Enter</kbd> godkänn och nästa · <kbd>Alt</kbd>+<kbd>↓</kbd> nästa · <kbd>Alt</kbd>+<kbd>↑</kbd> föregående · <kbd>Shift</kbd>+<kbd>Enter</kbd> ny rad",
  },
};

// Status messages are written in English at the call site; this table gives
// the Swedish text for each, with patterns for the templated ones.
const STATUS_SV = {
  "Ready.": "Klar.",
  "Add transcript text before cleanup.": "Det finns ingen text att städa än.",
  "Add transcript text before structure assist.": "Det finns ingen text att söka rubriker i än.",
  "AI cleanup complete.": "AI-städningen är klar.",
  "All exclusion boxes removed.": "Alla ignorerade områden är borttagna.",
  "Applied local cleanup (no API key detected).": "Lokal städning gjord (ingen API-nyckel angiven).",
  "Autosave data was invalid and was ignored.": "Den autosparade datan var trasig och hoppades över.",
  "Autosave storage limit reached. Consider exporting your work.": "Lagringsutrymmet för autosparning är fullt. Exportera ditt arbete.",
  "Could not save project. Local storage may be full.": "Projektet kunde inte sparas. Lagringsutrymmet kan vara fullt.",
  "Could not store API key locally.": "API-nyckeln kunde inte sparas lokalt.",
  "Deleted current line.": "Raden är borttagen.",
  "Deleted line. Line mode closed because no lines remain.": "Raden är borttagen. Inga rader finns kvar.",
  "Draw mode disabled.": "Markering avslutad.",
  "Exported transcript.doc": "Exporterade transcript.doc",
  "Exported transcript.md": "Exporterade transcript.md",
  "Exported transcript.pdf": "Exporterade transcript.pdf",
  "Exported transcript.txt": "Exporterade transcript.txt",
  "Ignore Area enabled. These red masks are always ignored by OCR.": "Dra över det som ska ignoreras. Röda områden hoppas alltid över av OCR.",
  "Image enhancement controls reset.": "Bildjusteringarna är återställda.",
  "Inserted a new line above.": "Ny rad infogad ovanför.",
  "Inserted a new line below.": "Ny rad infogad nedanför.",
  "Last ignore area removed.": "Senaste ignorerade området är borttaget.",
  "Line edits synced to transcript.": "Radändringarna är synkade till hela texten.",
  "Line mode disabled. Transcript synced.": "Visar hela texten. Ändringarna är synkade.",
  "Line mode enabled.": "Radvy.",
  "Line mode must be active to delete a line.": "Öppna radvyn för att ta bort en rad.",
  "Line mode must be active to insert a line.": "Öppna radvyn för att infoga en rad.",
  "Line mode must be active to mark heading.": "Öppna radvyn för att markera en rubrik.",
  "Line mode must be active to mark subheading.": "Öppna radvyn för att markera en underrubrik.",
  "Line mode needs transcript text first (OCR or manual).": "Radvyn behöver text först, från OCR eller inskriven.",
  "Load an image first before straighten detection.": "Ladda en bild innan du letar vinkel.",
  "Load an image or PDF first.": "Ladda en bild eller PDF först.",
  "Low language sanity detected. Retrying OCR with English + Swedish profile...": "Texten ser osannolik ut. Försöker igen med engelska + svenska…",
  "Mark Work Area enabled. Drag the area you want OCR to read.": "Dra över det område som OCR ska läsa.",
  "New project created.": "Nytt projekt skapat.",
  "No ignore areas to undo.": "Det finns inga ignorerade områden att ångra.",
  "No text detected. Try Text Order Mode, lower threshold, or disable Auto OCR Prep.": "Ingen text hittades. Prova läsordningsblock, lägre tröskel eller stäng av automatisk förbehandling.",
  "No text found. Running pre-analysis recovery OCR...": "Ingen text hittades. Analyserar bilden och försöker igen…",
  "Nothing to export yet.": "Det finns inget att exportera än.",
  "OCR complete. You can now edit manually.": "OCR klar. Granska raderna mot bilden.",
  "OCR library not available.": "OCR-biblioteket kunde inte laddas.",
  "OCR recovered after pre-analysis retry.": "Texten hittades vid andra försöket.",
  "OCR region cleared.": "Arbetsytan är borttagen.",
  "OCR region set.": "Arbetsytan är satt.",
  "PDF export library not available.": "PDF-biblioteket kunde inte laddas.",
  "Please upload an image or PDF first.": "Ladda en bild eller PDF först.",
  "Project could not be loaded.": "Projektet kunde inte öppnas.",
  "Project exported.": "Projektet är exporterat.",
  "Project name is required.": "Projektet behöver ett namn.",
  "Quality mode picked English OCR profile.": "Kvalitetsläget valde engelsk OCR-profil.",
  "Quality mode picked Swedish OCR profile.": "Kvalitetsläget valde svensk OCR-profil.",
  "Quality mode: validating Swedish OCR profile...": "Kvalitetsläge: kontrollerar svensk OCR-profil…",
  "Rendering first PDF page...": "Läser in första PDF-sidan…",
  "Running cleanup...": "Städar texten…",
  "Saved current line.": "Raden är sparad.",
  "Select a project first.": "Välj ett projekt först.",
  "Selected area too small.": "Området är för litet.",
  "Session restored from local autosave.": "Arbetet är återställt från autosparningen.",
  "Setup saved.": "Inställningarna är sparade.",
  "Snip mode enabled. Drag to insert image clips into transcript.": "Dra över ett område för att klippa ut det som bild.",
  "Starting OCR with text-order blocks and ignore masks (ignore masks override overlaps).": "Startar OCR med läsordningsblock och ignorerade områden…",
  "Starting OCR...": "Startar OCR…",
  "State loaded.": "Projektet är inläst.",
  "Structure assist applied (headings emphasized).": "Troliga rubriker är markerade.",
  "Text block order updated.": "Läsordningen är uppdaterad.",
  "Text order map cleared.": "Läsordningen är rensad.",
  "Text Order mode enabled. Mark green blocks in reading order. Ignore Areas still win on overlap.": "Dra block i den ordning texten ska läsas. Röda områden hoppas ändå över.",
  "Transcript and clips cleared.": "Texten och urklippen är rensade.",
  "Line approved.": "Raden är godkänd.",
  "Line rejected.": "Raden är underkänd.",
  "Line restored to not reviewed.": "Raden är återställd till ej granskad.",
  "All lines approved.": "Alla rader är godkända.",
};

const STATUS_SV_PATTERNS = [
  [/^Project saved: (.*)$/, "Projektet är sparat: $1"],
  [/^Project loaded: (.*)$/, "Projektet är öppnat: $1"],
  [/^Project imported: (.*)$/, "Projektet är importerat: $1"],
  [/^Import failed: (.*)$/, "Importen misslyckades: $1"],
  [/^Clip (\d+) inserted into transcript\.$/, "Urklipp $1 är inlagt i texten."],
  [/^Loaded source: (.*)\. OCR language: (.*)$/, "Inläst: $1. OCR-språk: $2"],
  [/^Failed to load file: (.*)$/, "Filen kunde inte läsas: $1"],
  [/^Added exclusion area \((\d+)\)\.$/, "Ignorerat område tillagt ($1)."],
  [/^Added text block (\d+)\.$/, "Block $1 tillagt i läsordningen."],
  [/^Detected straighten angle: (.*)\. This is applied during OCR\.$/, "Hittad vinkel: $1. Den används vid OCR."],
  [/^Page straightened by (.*)\.$/, "Sidan är upprätad med $1."],
  [/^Page is already straight\.$/, "Sidan är redan rak."],
  [/^GLM-OCR block (\d+)\/(\d+)\.\.\.$/, "GLM-OCR block $1/$2 …"],
  [/^GLM-OCR page\.\.\.$/, "GLM-OCR läser sidan …"],
  [/^Placing lines with Tesseract (\d+)\/(\d+)\.\.\.$/, "Tesseract placerar raderna $1/$2 …"],
  [/^GLM-OCR complete: (\d+) lines, (\d+) placed on the scan\.$/, "GLM-OCR klar: $1 rader, $2 placerade på skanningen."],
  [/^GLM-OCR complete: (\d+) lines, (\d+) placed on the scan; (\d+) paragraphs split into printed lines\.$/, "GLM-OCR klar: $1 rader, $2 placerade på skanningen; $3 stycken delade i tryckta rader."],
  [/^Local engine failed: (.*)$/, "Den lokala motorn misslyckades: $1"],
  [/^Straightening page\.\.\.$/, "Rätar upp sidan …"],
  [/^Rotation reset\.$/, "Vridningen är återställd."],
  [/^OCR straighten angle: (.*)$/, "OCR-vinkel: $1"],
  [/^OCR in progress: (\d+)%$/, "OCR pågår: $1 %"],
  [/^OCR block (\d+)\/(\d+)\.\.\.$/, "OCR block $1 av $2…"],
  [/^OCR sanity improved \((.*)\)\.$/, "Textkvaliteten förbättrades ($1)."],
  [/^OCR failed: (.*)$/, "OCR misslyckades: $1"],
  [/^Cleanup failed: (.*)$/, "Städningen misslyckades: $1"],
];

function translateStatus(text) {
  if (currentUiLanguage !== "sv" || typeof text !== "string") {
    return text;
  }
  if (STATUS_SV[text]) {
    return STATUS_SV[text];
  }
  for (const [pattern, replacement] of STATUS_SV_PATTERNS) {
    if (pattern.test(text)) {
      return text.replace(pattern, replacement);
    }
  }
  return text;
}

let currentUiLanguage = "sv";

function t(key, vars = {}) {
  const dict = translations[currentUiLanguage] || translations.en;
  let text = dict[key] || translations.en[key] || key;
  Object.entries(vars).forEach(([name, value]) => {
    text = text.replace(new RegExp(`\\{${name}\\}`, "g"), String(value));
  });
  return text;
}

function setStatus(text) {
  statusText.textContent = translateStatus(text);
}

function svgIcon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", `#i-${name}`);
  svg.appendChild(use);
  return svg;
}

function setUiLanguage(lang) {
  currentUiLanguage = translations[lang] ? lang : "sv";
  uiProfile.language = currentUiLanguage;
  saveUiProfile();
  applyI18n();
  applySimpleModeUI();
  updateGuideUI();
  refreshToolLabels();
  updateActiveBlockIndicator();
  renderAnnotations();
  if (lineModeActive) {
    renderLineMode();
  } else {
    toggleLineModeBtn.textContent = t("btn.lineMode");
  }
  updateReviewProgress();
  setOcrReport(ocrRunReport);
}

function applyI18n() {
  document.documentElement.lang = currentUiLanguage;
  document.title = t("app.title");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
    el.setAttribute("aria-label", t(el.dataset.i18nTitle));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  if (langSvBtn) langSvBtn.setAttribute("aria-pressed", String(currentUiLanguage === "sv"));
  if (langEnBtn) langEnBtn.setAttribute("aria-pressed", String(currentUiLanguage === "en"));
  if (projectSelect && projectSelect.options[0]) projectSelect.options[0].textContent = t("label.selectProject");
  if (approveLineBtn) approveLineBtn.querySelector("span").textContent = t("btn.approve");
  if (scanImage) scanImage.alt = t("panel.source");

  if (appTitle) appTitle.textContent = t("app.title");
  if (workflowText) workflowText.textContent = t("app.workflow");
  if (sourceTitle) sourceTitle.textContent = t("panel.source");
  if (transcriptTitle) transcriptTitle.textContent = t("panel.transcript");
  if (ocrInsightsSummary) ocrInsightsSummary.textContent = t("label.ocrAnalysis");
  if (ocrInsightsText && !ocrRunReport) ocrInsightsText.textContent = t("label.ocrInsightsEmpty");
  if (typingIndicatorLabel) typingIndicatorLabel.textContent = t("label.currentBlock");
  if (lineShortcutsText) lineShortcutsText.innerHTML = t("shortcuts.lineMode");
  if (clipsTitle) clipsTitle.textContent = t("clips.title");
  if (clipsHelpText) clipsHelpText.textContent = t("clips.help");
  if (setupTitle) setupTitle.textContent = t("setup.title");
  if (setupHelpText) setupHelpText.textContent = t("setup.help");
  if (setupTextSizeLabel) setupTextSizeLabel.textContent = t("setup.textSize");
  if (setupTextSizeLargeOption) setupTextSizeLargeOption.textContent = t("setup.sizeLarge");
  if (setupTextSizeNormalOption) setupTextSizeNormalOption.textContent = t("setup.sizeNormal");
  if (setupHighContrastLabel) setupHighContrastLabel.textContent = t("setup.highContrast");
  if (setupSimpleModeLabel) setupSimpleModeLabel.textContent = t("setup.simpleMode");
  if (docLangTitle) docLangTitle.textContent = t("docLang.title");
  if (docLangHelpText) docLangHelpText.textContent = t("docLang.help");
  if (docLangLabel) docLangLabel.textContent = t("docLang.label");
  if (docLangMixedOption) docLangMixedOption.textContent = t("docLang.mixed");
  if (docLangSweOption) docLangSweOption.textContent = t("docLang.swe");
  if (docLangEngOption) docLangEngOption.textContent = t("docLang.eng");

  if (newProjectBtn) newProjectBtn.textContent = t("btn.newProject");
  if (saveProjectBtn) saveProjectBtn.textContent = t("btn.saveProject");
  if (loadProjectBtn) loadProjectBtn.textContent = t("btn.loadProject");
  if (exportProjectBtn) exportProjectBtn.textContent = t("btn.exportProject");
  if (importProjectBtn) importProjectBtn.textContent = t("btn.importProject");
  if (openSetupBtn) openSetupBtn.textContent = t("btn.setup");
  if (openEditorSettingsBtn) openEditorSettingsBtn.textContent = t("btn.settings");
  if (resetZoomBtn) resetZoomBtn.textContent = `${Math.round(zoomLevel * 100)} %`;
  if (resetEnhanceBtn) resetEnhanceBtn.textContent = t("btn.resetImageTools");
  if (toggleExcludeBtn) toggleExcludeBtn.textContent = t("btn.ignoreArea");
  if (undoExcludeBtn) undoExcludeBtn.textContent = t("btn.undoIgnore");
  if (clearExcludeBtn) clearExcludeBtn.textContent = t("btn.clearExclusions");
  if (toggleRegionBtn) toggleRegionBtn.textContent = t("btn.markWorkArea");
  if (clearRegionBtn) clearRegionBtn.textContent = t("btn.clearRegion");
  if (toggleSequenceBtn) toggleSequenceBtn.textContent = t("btn.textOrderMode");
  if (clearSequenceBtn) clearSequenceBtn.textContent = t("btn.clearTextOrder");
  if (autoStraightenBtn) autoStraightenBtn.textContent = t("btn.detectStraighten");
  if (runOcrBtn) runOcrBtn.textContent = t("btn.runOcrAssist");
  if (structureAssistBtn) structureAssistBtn.textContent = t("btn.structureAssist");
  if (runAiCleanupBtn) runAiCleanupBtn.textContent = t("btn.aiCleanup");
  if (clearBtn) clearBtn.textContent = t("btn.clear");
  if (toggleHeadingBtn) toggleHeadingBtn.textContent = t("btn.markHeading");
  if (toggleSubheadingBtn) toggleSubheadingBtn.textContent = t("btn.markSubheading");
  if (insertLineAboveBtn) insertLineAboveBtn.textContent = t("btn.insertAbove");
  if (insertLineBtn) insertLineBtn.textContent = t("btn.insertLine");
  if (deleteLineBtn) deleteLineBtn.textContent = t("btn.deleteLine");
  if (prevLineBtn) prevLineBtn.textContent = t("btn.previous");
  if (nextLineBtn) nextLineBtn.textContent = t("btn.next");
  if (saveNextLineBtn) saveNextLineBtn.textContent = t("btn.saveNext");
  if (syncLinesBtn) syncLinesBtn.textContent = t("btn.syncTranscript");
  if (setupSaveBtn) setupSaveBtn.textContent = t("btn.saveSetup");
  if (docLangApplyBtn) docLangApplyBtn.textContent = t("btn.useLanguage");
  if (editorSettingsTitle) editorSettingsTitle.textContent = t("editorSettings.title");
  if (editorSettingsHelpText) editorSettingsHelpText.textContent = t("editorSettings.help");
  if (closeEditorSettingsBtn) closeEditorSettingsBtn.textContent = t("btn.done");
  if (guidePrevBtn) guidePrevBtn.textContent = t("btn.previous");
  if (guideNextBtn && guidedStep < 5) guideNextBtn.textContent = t("btn.next");

  const loadImageLabel = document.querySelector('label[for="imageInput"]');
  if (loadImageLabel) loadImageLabel.textContent = t("btn.loadTextImage");

  if (placeholderText) placeholderText.textContent = t("placeholder.source");
  if (transcriptArea) transcriptArea.placeholder = t("placeholder.transcript");
  if (lineEditArea) lineEditArea.placeholder = t("placeholder.lineEditor");
  updateTypefaceUI();
  renderTextSourceNote();
  updateEngineOptions();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getAutoGuidedStep() {
  if (!scanImage.src) {
    return 1;
  }
  if (!excludeRects.length) {
    return 2;
  }
  if (!sequenceRects.length) {
    return 3;
  }
  if (!transcriptArea.value.trim()) {
    return 4;
  }
  return 5;
}

function applySimpleModeUI() {
  if (simpleModeToggleBtn) {
    simpleModeToggleBtn.textContent = t("label.simpleMode", {
      state: simpleMode ? t("label.simpleOn") : t("label.simpleOff"),
    });
  }
  const hidden = Boolean(simpleMode);
  document.body.classList.toggle("is-simple", hidden);
  if (toolRowEnhance) {
    toolRowEnhance.classList.toggle("simple-hidden", hidden);
  }
  if (toolRowOcr) {
    toolRowOcr.classList.toggle("simple-hidden", hidden);
  }
  if (structureAssistBtn) {
    structureAssistBtn.classList.toggle("simple-hidden", hidden);
  }
  if (runAiCleanupBtn) {
    runAiCleanupBtn.classList.toggle("simple-hidden", hidden);
  }
}

function updateGuideUI() {
  guidedStep = Math.max(guidedStep, getAutoGuidedStep());
  guidedStep = clamp(guidedStep, 1, 5);

  const steps = {
    1: t("guide.step1"),
    2: t("guide.step2"),
    3: t("guide.step3"),
    4: t("guide.step4"),
    5: t("guide.step5"),
  };

  if (guideStepTitle) {
    guideStepTitle.textContent = t("label.stepOf", { step: activeStep });
  }
  if (guideStepText) {
    guideStepText.textContent = steps[activeStep];
  }
  if (guidePrevBtn) {
    guidePrevBtn.disabled = activeStep <= 1;
  }
  if (guideNextBtn) {
    guideNextBtn.textContent = activeStep >= 5 ? t("btn.done") : t("btn.next");
    guideNextBtn.disabled = activeStep >= 5;
  }
}

function applyUiProfile() {
  const large = uiProfile.textSize === "large";
  document.documentElement.classList.toggle("ui-large", large);
  document.body.classList.toggle("ui-large", large);
  document.body.classList.toggle("ui-high-contrast", Boolean(uiProfile.highContrast));
  placeProjectNameField(large);
}

// Large text has no room for the name field in the top bar; it moves into the Project menu.
function placeProjectNameField(inMenu) {
  const field = projectNameInput?.closest(".project-name");
  const menu = document.getElementById("projectMenu");
  const panel = menu?.querySelector(".menu-panel");
  if (!field || !menu || !panel) {
    return;
  }
  if (inMenu && field.parentElement !== panel) {
    panel.prepend(field);
  } else if (!inMenu && field.parentElement === panel) {
    menu.before(field);
  }
  field.classList.toggle("in-menu", inMenu);
}

function openSetupModal() {
  if (!setupModal) {
    return;
  }
  setupTextSizeSelect.value = uiProfile.textSize || "large";
  setupHighContrastToggle.checked = Boolean(uiProfile.highContrast);
  setupSimpleModeToggle.checked = uiProfile.simpleMode !== false;
  setupModal.classList.remove("hidden");
}

function closeSetupModal() {
  if (!setupModal) {
    return;
  }
  setupModal.classList.add("hidden");
}

function openEditorSettingsModal() {
  if (!editorSettingsModal) {
    return;
  }
  editorSettingsModal.classList.remove("hidden");
}

function closeEditorSettingsModal() {
  if (!editorSettingsModal) {
    return;
  }
  editorSettingsModal.classList.add("hidden");
}

function saveUiProfile() {
  localStorage.setItem(UI_PROFILE_KEY, JSON.stringify(uiProfile));
}

function loadUiProfile() {
  try {
    const raw = localStorage.getItem(UI_PROFILE_KEY);
    if (!raw) {
      return;
    }
    const parsed = JSON.parse(raw);
    uiProfile = {
      configured: parsed.configured === true,
      textSize: parsed.textSize || "large",
      highContrast: Boolean(parsed.highContrast),
      simpleMode: parsed.simpleMode !== false,
      language: translations[parsed.language] ? parsed.language : "sv",
    };
  } catch {
    uiProfile = {
      configured: false,
      textSize: "large",
      highContrast: false,
      simpleMode: true,
      language: "sv",
    };
  }
  currentUiLanguage = uiProfile.language || "sv";
}

function applyUiProfileToControls() {
  simpleMode = uiProfile.simpleMode !== false;
  applySimpleModeUI();
  applyUiProfile();
}

function askDocumentLanguage(defaultLang = "eng+swe") {
  if (!docLangModal || !docLangSelect || !docLangApplyBtn) {
    return Promise.resolve(defaultLang || "eng+swe");
  }

  docLangSelect.value = defaultLang || "eng+swe";
  docLangModal.classList.remove("hidden");

  return new Promise((resolve) => {
    const onApply = () => {
      const value = docLangSelect.value || "eng+swe";
      docLangModal.classList.add("hidden");
      docLangApplyBtn.removeEventListener("click", onApply);
      resolve(value);
    };
    docLangApplyBtn.addEventListener("click", onApply, { once: true });
  });
}

function formatOcrReport(report) {
  if (!report) {
    return t("label.ocrInsightsEmpty");
  }
  const lines = [];
  lines.push(`Run: ${report.timestamp}`);
  lines.push(
    `Settings: lang=${report.language}, psm=${report.psm}, visualTools=${report.ocrUseVisualTools ? "on" : "off"}, autoPrep=${report.autoPrep ? "on" : "off"}, autoDeskew=${report.autoDeskew ? "on" : "off"}, angle=${report.angle.toFixed(1)}`
  );
  lines.push(
    `Input: textBlocks=${report.blockCount}, ignoreBlocks=${report.ignoreCount}, chars=${report.charCount}, sanity=${report.sanity.toFixed(1)}, avgConf=${report.avgConfidence.toFixed(1)}`
  );
  if (report.preAnalysis) {
    lines.push(
      `Pre-analysis: contrast=${Math.round(report.preAnalysis.contrastSpan)}, dark=${Math.round(report.preAnalysis.darkRatio * 100)}%, light=${Math.round(report.preAnalysis.lightRatio * 100)}%`
    );
  }
  if (report.recoveryUsed) {
    lines.push("Recovery pass: used");
  }
  if (report.qualityMode) {
    lines.push("Quality mode: ON (exhaustive OCR variants)");
  }
  if (OCR_SWEDISH_BIAS && (report.language || "").includes("swe") && !isFrakturLanguage(report.language)) {
    lines.push("Swedish bias: ON");
  }

  if (report.blocks.length) {
    lines.push("");
    lines.push("Per block:");
    report.blocks.forEach((block) => {
      lines.push(
        `B${block.index}: conf=${block.confidence.toFixed(1)}, sanity=${block.sanity.toFixed(1)}, chars=${block.chars}, pick=psm${block.psm}/${block.mode}`
      );
    });
  }

  if (report.issues.length) {
    lines.push("");
    lines.push("Detected issues:");
    report.issues.forEach((issue) => lines.push(`- ${issue}`));
  }

  if (report.tips.length) {
    lines.push("");
    lines.push("Tips:");
    report.tips.forEach((tip) => lines.push(`- ${tip}`));
  }

  return lines.join("\n");
}

function setOcrReport(report) {
  ocrRunReport = report;
  if (!ocrInsightsText) {
    return;
  }
  const typefaceText = formatTypefaceReport();
  const reportText = formatOcrReport(report);
  ocrInsightsText.textContent = typefaceText ? `${typefaceText}\n\n${reportText}` : reportText;
  // The analysis stays folded after a run: in review the lines need the room.
}

// ---------- Typeface detection (Fraktur / antiqua / mixed) ----------
//
// Detection runs in the browser with the OCR engine already in use: the same
// sample crops are read once with a roman model (tessdata "swe") and once with
// a Fraktur model (tessdata "frk"), and the model that reads the crop with a
// clearly lower error (100 minus mean word confidence) names the typeface. The
// error ratio is used rather than a fixed confidence gap because the two
// models are not symmetric: the Fraktur model reads clean antiqua almost as
// well as the roman model, while the roman model loses much more on Fraktur.
// Long-s hits (ſ) in the Fraktur reading break near-ties. No extra library or
// server is needed; the cost is two recognitions per sample.
//
// With reading-order blocks marked, each block is classified on its own;
// otherwise up to three horizontal bands of the page (or work area) are, so a
// page whose bands disagree is reported as mixed.
//
// Classes are hierarchical. Level 1 is what picks the OCR model and is what
// gets detected: "blackletter" (Fraktur style: Fraktur, Schwabacher, Textura,
// Rotunda; a Fraktur model), "antiqua" (all roman faces including grotesque
// and printed script; the roman model) and "mixed". Level 2, the subclass
// (TYPEFACE_SUBCLASSES), is only set by hand for now: detecting it needs
// labelled examples, which reviewed pages will provide later. Handwriting
// (latinsk kursiv, nygotisk kursiv) is out of scope; "handwriting" is reserved
// as a level-1 value, but nothing detects or offers it.

// OCR language preselected in step 3 for each typeface class. Antiqua (and an
// undetermined result) falls back to the document language the user chose.
// The first model named is Tesseract's primary model for the page.
const TYPEFACE_OCR_LANGUAGE = { blackletter: "frk+swe", mixed: "swe+frk" };
// ISO 15924 codes for PAGE XML primaryScript ("Latf - Latin (Fraktur variant)",
// "Latn - Latin") and ground-truth metadata.
const TYPEFACE_SCRIPT = { blackletter: "Latf", antiqua: "Latn", mixed: "Latf+Latn" };
// Level-2 subclasses; fontFamily is the value for PAGE XML TextStyle/@fontFamily.
const TYPEFACE_SUBCLASSES = [
  { id: "fraktur", family: "blackletter", fontFamily: "Fraktur" },
  { id: "schwabacher", family: "blackletter", fontFamily: "Schwabacher" },
  { id: "textura", family: "blackletter", fontFamily: "Textura" },
  { id: "rotunda", family: "blackletter", fontFamily: "Rotunda" },
  { id: "renaissance", family: "antiqua", fontFamily: "Renaissance antiqua" },
  { id: "transitional", family: "antiqua", fontFamily: "Transitional antiqua" },
  { id: "didone", family: "antiqua", fontFamily: "Didone" },
  { id: "egyptienne", family: "antiqua", fontFamily: "Egyptienne" },
  { id: "grotesk", family: "antiqua", fontFamily: "Grotesque" },
  { id: "script", family: "antiqua", fontFamily: "Script" },
];
const TYPEFACE_MODELS = { roman: "swe", fraktur: "frk" };
// One model's error must be at least this many times the other's for a call,
// and the confidences must differ by at least TYPEFACE_MIN_CONF_DIFF points.
const TYPEFACE_ERROR_RATIO = 1.4;
const TYPEFACE_MIN_CONF_DIFF = 3;
// Share of letters read as long s (ſ) by the Fraktur model that settles a near-tie.
const TYPEFACE_LONG_S_RATE = 0.012;
const TYPEFACE_MAX_SAMPLE_PIXELS = 3000000;
// Below three bands of this height the page is read as one sample.
const TYPEFACE_MIN_BAND_HEIGHT = 200;
const TYPEFACE_MAX_BLOCKS = 8;

function isFrakturLanguage(lang) {
  return /(^|\+)frk(\+|$)/.test(lang || "");
}

function getEffectiveTypeface() {
  if (!typefaceState) {
    return "unknown";
  }
  return typefaceState.choice && typefaceState.choice !== "auto" ? typefaceState.choice : typefaceState.detected || "unknown";
}

function getTypefaceScript(typeface = getEffectiveTypeface()) {
  return TYPEFACE_SCRIPT[typeface] || "";
}

function typefaceName(typeface) {
  return t(`typeface.${typeface || "unknown"}`);
}

function getTypefaceSubclass() {
  const id = typefaceState?.subclass;
  return TYPEFACE_SUBCLASSES.find((item) => item.id === id) || null;
}

// Drop a hand-set subclass that no longer fits the level-1 class (a mixed or
// undetermined page accepts any subclass).
function reconcileTypefaceSubclass() {
  const subclass = getTypefaceSubclass();
  const effective = getEffectiveTypeface();
  if (subclass && (effective === "blackletter" || effective === "antiqua") && subclass.family !== effective) {
    typefaceState.subclass = "";
  }
}

// Older saved state used "fraktur" as the level-1 class.
function normalizeTypefaceState(state) {
  if (!state || typeof state !== "object") {
    return null;
  }
  const level1 = (value) => (value === "fraktur" ? "blackletter" : value);
  return {
    ...state,
    detected: level1(state.detected) || "unknown",
    choice: level1(state.choice) || "auto",
    subclass: typeof state.subclass === "string" ? state.subclass : "",
    samples: Array.isArray(state.samples) ? state.samples.map((sample) => ({ ...sample, typeface: level1(sample.typeface) })) : [],
  };
}

function renderTypefaceSubclassOptions() {
  if (!typefaceSubclassSelect) {
    return;
  }
  const effective = getEffectiveTypeface();
  const families = effective === "blackletter" || effective === "antiqua" ? [effective] : ["blackletter", "antiqua"];
  typefaceSubclassSelect.innerHTML = "";
  const none = document.createElement("option");
  none.value = "";
  none.textContent = t("typeface.subclassNone");
  typefaceSubclassSelect.appendChild(none);
  families.forEach((family) => {
    const group = document.createElement("optgroup");
    group.label = t(`typeface.short.${family}`);
    TYPEFACE_SUBCLASSES.filter((item) => item.family === family).forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = t(`typeface.sub.${item.id}`);
      group.appendChild(option);
    });
    typefaceSubclassSelect.appendChild(group);
  });
  typefaceSubclassSelect.value = getTypefaceSubclass()?.id || "";
}

function sameRect(a, b) {
  return Boolean(a && b) && a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h;
}

// Per-block result for the block at this index, matched on geometry so a
// reordered block keeps its result and a moved or resized one loses it.
function getBlockTypeface(index) {
  const rect = sequenceRects[index];
  if (!rect || !typefaceState || !Array.isArray(typefaceState.samples)) {
    return null;
  }
  const sample = typefaceState.samples.find((item) => item.kind === "block" && sameRect(item.blockRect, rect));
  return sample ? sample.typeface : null;
}

function blocksNeedTypefaceDetection() {
  if (!sequenceRects.length) {
    return false;
  }
  return sequenceRects.slice(0, TYPEFACE_MAX_BLOCKS).some((_, index) => getBlockTypeface(index) === null);
}

// Keep a sample crop within a pixel budget by taking a centred horizontal
// strip, so a large block or page band stays quick to read twice.
function limitTypefaceSampleRect(rect) {
  if (rect.w * rect.h <= TYPEFACE_MAX_SAMPLE_PIXELS) {
    return { ...rect };
  }
  const h = Math.max(40, Math.floor(TYPEFACE_MAX_SAMPLE_PIXELS / Math.max(1, rect.w)));
  return { x: rect.x, y: Math.round(rect.y + (rect.h - h) / 2), w: rect.w, h: Math.min(rect.h, h) };
}

function getTypefaceSampleRegions() {
  if (sequenceRects.length) {
    return sequenceRects.slice(0, TYPEFACE_MAX_BLOCKS).map((rect, index) => ({
      kind: "block",
      index: index + 1,
      blockRect: { x: rect.x, y: rect.y, w: rect.w, h: rect.h },
      rect: limitTypefaceSampleRect(rect),
    }));
  }
  const area = ocrRegion || { x: 0, y: 0, w: scanImage.naturalWidth, h: scanImage.naturalHeight };
  if (area.h < TYPEFACE_MIN_BAND_HEIGHT * 3) {
    return [{ kind: "page", index: 1, rect: limitTypefaceSampleRect(area) }];
  }
  // Three contiguous bands (top, middle, bottom), each trimmed to a centred
  // strip within the pixel budget; bands that disagree make the page mixed.
  const bandH = Math.floor(area.h / 3);
  return [0, 1, 2].map((band) => ({
    kind: "band",
    index: band + 1,
    rect: limitTypefaceSampleRect({ x: area.x, y: area.y + band * bandH, w: area.w, h: band === 2 ? area.h - 2 * bandH : bandH }),
  }));
}

// Mean word confidence weighted by letters, over words with at least two
// letters, so stray marks and punctuation do not decide the result.
function measureTypefaceReading(result) {
  const words = (result?.data?.words || [])
    .map((word) => ({ letters: (String(word.text || "").match(/\p{L}/gu) || []).length, confidence: Number(word.confidence) || 0 }))
    .filter((word) => word.letters >= 2);
  const letters = words.reduce((sum, word) => sum + word.letters, 0);
  const weighted = words.reduce((sum, word) => sum + word.confidence * word.letters, 0);
  const text = String(result?.data?.text || "");
  return {
    words: words.length,
    letters,
    confidence: letters ? weighted / letters : 0,
    longS: (text.match(/ſ/g) || []).length,
  };
}

function classifyTypefaceSample(roman, fraktur) {
  if (Math.max(roman.words, fraktur.words) < 3) {
    return "unknown";
  }
  const diff = fraktur.confidence - roman.confidence;
  const ratio = Math.max(1, 100 - roman.confidence) / Math.max(1, 100 - fraktur.confidence);
  if (ratio >= TYPEFACE_ERROR_RATIO && diff >= TYPEFACE_MIN_CONF_DIFF) {
    return "blackletter";
  }
  if (ratio <= 1 / TYPEFACE_ERROR_RATIO && -diff >= TYPEFACE_MIN_CONF_DIFF) {
    return "antiqua";
  }
  const longSRate = fraktur.longS / Math.max(1, fraktur.letters);
  if (longSRate >= TYPEFACE_LONG_S_RATE && ratio > 1 / TYPEFACE_ERROR_RATIO) {
    return "blackletter";
  }
  return "unknown";
}

function combineTypefaces(classes) {
  const found = new Set(classes.filter((item) => item === "blackletter" || item === "antiqua"));
  if (found.size > 1) {
    return "mixed";
  }
  return found.size ? [...found][0] : "unknown";
}

function hasOcrLanguageOption(lang) {
  return Array.from(ocrLangSelect.options).some((option) => option.value === lang);
}

// Preselect the OCR language for the effective typeface (step 3).
function applyTypefaceLanguage() {
  if (!typefaceState) {
    return;
  }
  const typeface = getEffectiveTypeface();
  const lang = TYPEFACE_OCR_LANGUAGE[typeface] || typefaceState.baseLanguage || "eng+swe";
  if (hasOcrLanguageOption(lang) && ocrLangSelect.value !== lang) {
    ocrLangSelect.value = lang;
  }
}

function updateTypefaceUI() {
  if (!typefaceSelect || !typefaceStatus) {
    return;
  }
  const detected = typefaceState?.detected || "unknown";
  const analysed = Boolean(typefaceState && typefaceState.timestamp);
  const autoOption = typefaceSelect.querySelector('option[value="auto"]');
  if (autoOption) {
    autoOption.textContent = analysed && detected !== "unknown" ? t("typeface.autoWith", { typeface: t(`typeface.short.${detected}`) }) : t("typeface.auto");
  }
  typefaceSelect.value = typefaceState?.choice || "auto";
  renderTypefaceSubclassOptions();

  let status;
  if (typefaceDetectionPromise) {
    status = t("typeface.detecting");
  } else if (!analysed) {
    status = t("typeface.notAnalysed");
  } else if (typefaceState.choice && typefaceState.choice !== "auto") {
    status = t("typeface.manual", { typeface: typefaceName(detected) });
  } else {
    status = t(`typeface.detected.${detected}`);
    const blocks = (typefaceState.samples || []).filter((item) => item.kind === "block");
    if (detected === "mixed" && blocks.length) {
      status += ` · ${t("typeface.blockCount", {
        blackletter: blocks.filter((item) => item.typeface === "blackletter").length,
        total: blocks.length,
      })}`;
    }
  }
  typefaceStatus.textContent = status;
  if (detectTypefaceBtn) {
    detectTypefaceBtn.disabled = Boolean(typefaceDetectionPromise) || !scanImage.src;
  }
}

function formatTypefaceReport() {
  if (!typefaceState || !typefaceState.timestamp) {
    return "";
  }
  const manual = typefaceState.choice && typefaceState.choice !== "auto";
  const lines = [
    t("typeface.report", {
      typeface: typefaceName(getEffectiveTypeface()),
      source: manual ? t("typeface.sourceManual") : t("typeface.sourceAuto"),
    }),
  ];
  const subclass = getTypefaceSubclass();
  if (subclass) {
    lines.push(t("typeface.reportSubclass", { name: t(`typeface.sub.${subclass.id}`) }));
  }
  (typefaceState.samples || []).forEach((sample) => {
    const labelKey = sample.kind === "block" ? "typeface.sampleBlock" : sample.kind === "band" ? "typeface.sampleBand" : "typeface.samplePage";
    lines.push(
      `- ${t("typeface.reportSample", {
        label: t(labelKey, { n: sample.index }),
        typeface: sample.typeface === "unknown" ? typefaceName("unknown") : t(`typeface.short.${sample.typeface}`),
        roman: Math.round(sample.roman.confidence),
        fraktur: Math.round(sample.fraktur.confidence),
        longS: sample.fraktur.longS,
      })}`
    );
  });
  return lines.join("\n");
}

async function createTypefaceWorker(lang) {
  if (localTesseractHas(lang)) {
    const local = createLocalTesseractWorker(lang);
    await local.setParameters({ tessedit_pageseg_mode: 3 });
    return local;
  }
  if (!window.Tesseract) {
    throw new Error(`Tesseract with ${lang} is not available.`);
  }
  const worker = await window.Tesseract.createWorker(lang, 1);
  await worker.setParameters({ tessedit_pageseg_mode: 3 });
  return worker;
}

// Classify the scan's typeface and preselect the OCR language. Concurrent
// calls share one run; runOcr waits for it so the preselection lands first.
function canDetectTypeface() {
  return Boolean(window.Tesseract) || (localTesseractHas(TYPEFACE_MODELS.roman) && localTesseractHas(TYPEFACE_MODELS.fraktur));
}

function detectTypeface() {
  if (!scanImage.src || !canDetectTypeface()) {
    return Promise.resolve(null);
  }
  if (typefaceDetectionPromise) {
    return typefaceDetectionPromise;
  }
  const imageAtStart = scanImage.src;
  typefaceDetectionPromise = (async () => {
    const workers = [];
    await Promise.resolve();
    try {
      setStatus(t("typeface.detecting"));
      const regions = getTypefaceSampleRegions();
      const [roman, fraktur] = await Promise.all([
        createTypefaceWorker(TYPEFACE_MODELS.roman),
        createTypefaceWorker(TYPEFACE_MODELS.fraktur),
      ]);
      workers.push(roman, fraktur);
      const samples = [];
      for (const region of regions) {
        const canvas = buildOcrCanvas(region.rect, autoPrepToggle.checked);
        const [romanResult, frakturResult] = await Promise.all([roman.recognize(canvas), fraktur.recognize(canvas)]);
        const romanReading = measureTypefaceReading(romanResult);
        const frakturReading = measureTypefaceReading(frakturResult);
        samples.push({
          kind: region.kind,
          index: region.index,
          rect: region.rect,
          ...(region.blockRect ? { blockRect: region.blockRect } : {}),
          typeface: classifyTypefaceSample(romanReading, frakturReading),
          roman: romanReading,
          fraktur: frakturReading,
        });
      }
      if (scanImage.src !== imageAtStart) {
        return null;
      }
      const detected = combineTypefaces(samples.map((sample) => sample.typeface));
      const previous = typefaceState || {};
      typefaceState = {
        detected,
        choice: previous.choice || "auto",
        subclass: previous.subclass || "",
        baseLanguage: previous.baseLanguage || (isFrakturLanguage(ocrLangSelect.value) ? "swe" : ocrLangSelect.value),
        scope: sequenceRects.length ? "blocks" : "page",
        method: `tesseract ${TYPEFACE_MODELS.roman} vs ${TYPEFACE_MODELS.fraktur}, word-confidence error ratio`,
        samples,
        timestamp: new Date().toISOString(),
      };
      reconcileTypefaceSubclass();
      applyTypefaceLanguage();
      setStatus(t(`typeface.detected.${getEffectiveTypeface()}`));
      return typefaceState;
    } catch (error) {
      setStatus(t("typeface.failed", { message: error?.message || String(error) }));
      return null;
    } finally {
      await Promise.all(workers.map((worker) => worker.terminate().catch(() => {})));
      typefaceDetectionPromise = null;
      updateTypefaceUI();
      setOcrReport(ocrRunReport);
      renderBlockList();
      scheduleSave();
    }
  })();
  updateTypefaceUI();
  return typefaceDetectionPromise;
}

// Reading-order blocks are drawn in the blue-pencil family, stepping the hue a
// little per block so neighbouring blocks stay distinguishable.
function getSequencePalette(index) {
  const hue = 205 + (index % 5) * 7;
  return {
    border: `hsl(${hue} 70% 38%)`,
    fill: `hsl(${hue} 75% 45% / 0.14)`,
    label: `hsl(${hue} 72% 32%)`,
  };
}

function getEnhancementState() {
  return {
    invert: invertToggle.checked,
    grayscale: grayscaleToggle.checked,
    brightness: Number(brightnessRange.value),
    contrast: Number(contrastRange.value),
    threshold: Number(thresholdRange.value),
  };
}

function getCssFilterString() {
  const state = getEnhancementState();
  const filters = [];

  if (state.grayscale) {
    filters.push("grayscale(100%)");
  }
  if (state.invert) {
    filters.push("invert(100%)");
  }

  filters.push(`brightness(${state.brightness}%)`);
  filters.push(`contrast(${state.contrast}%)`);

  if (state.threshold > 0) {
    filters.push("saturate(0%)");
    filters.push("contrast(220%)");
  }

  return filters.join(" ");
}

function getCanvasFilterString() {
  const state = getEnhancementState();
  const filters = [];

  if (state.grayscale) {
    filters.push("grayscale(100%)");
  }
  if (state.invert) {
    filters.push("invert(100%)");
  }

  filters.push(`brightness(${state.brightness}%)`);
  filters.push(`contrast(${state.contrast}%)`);
  return filters.join(" ");
}

function applyThreshold(canvas, threshold) {
  if (threshold <= 0) {
    return;
  }

  const context = canvas.getContext("2d");
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  const data = image.data;

  for (let index = 0; index < data.length; index += 4) {
    const luminance = 0.299 * data[index] + 0.587 * data[index + 1] + 0.114 * data[index + 2];
    const value = luminance >= threshold ? 255 : 0;
    data[index] = value;
    data[index + 1] = value;
    data[index + 2] = value;
  }

  context.putImageData(image, 0, 0);
}

function applyImageFilters() {
  scanImage.style.filter = getCssFilterString();
}

let zoomSettleTimer = null;

function applyZoom() {
  scanImage.style.transform = `scale(${zoomLevel})`;
  if (resetZoomBtn) resetZoomBtn.textContent = `${Math.round(zoomLevel * 100)} %`;
  renderAnnotations();
  // The zoom is animated; boxes and the reading band are measured again once it has settled.
  clearTimeout(zoomSettleTimer);
  zoomSettleTimer = setTimeout(renderAnnotations, 220);
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveSession, 250);
}

function getCurrentProjectName() {
  return (projectNameInput?.value || "Untitled Project").trim() || "Untitled Project";
}

function getAppState() {
  syncLineEdits();
  return {
    transcript: transcriptArea.value,
    zoomLevel,
    lineModeActive,
    // One object per line (see createLine). Older saves kept parallel arrays
    // (sourceLines, editedLines, ...); applyAppState still reads those.
    lineStateVersion: LINE_STATE_VERSION,
    lines: reviewLines,
    textSource,
    currentLineIndex,
    currentImageName,
    sourceImageData: scanImage.src && scanImage.src.startsWith("data:") ? scanImage.src : "",
    apiModel: modelInput.value,
    clipCount,
    enhancements: getEnhancementState(),
    excludeRects,
    ocrRegion,
    sequenceRects,
    ocrLanguage: ocrLangSelect.value,
    ocrEngine: ocrEngineSelect ? ocrEngineSelect.value : "",
    psmMode: psmSelect.value,
    autoPrep: autoPrepToggle.checked,
    ocrUseVisualTools: ocrUseVisualToolsToggle.checked,
    autoDeskew: autoDeskewToggle.checked,
    deskewAngle,
    // The saved image already carries deskewAngle (older saves only applied it during OCR).
    imageRotationBaked: true,
    autoFollow: autoFollowToggle.checked,
    simpleMode,
    guidedStep,
    ocrRunReport,
    // Typeface class (detected and/or chosen), with its ISO 15924 script code
    // for PAGE XML primaryScript and ground-truth metadata.
    typeface: typefaceState
      ? {
          ...typefaceState,
          effective: getEffectiveTypeface(),
          script: getTypefaceScript(),
          fontFamily: getTypefaceSubclass()?.fontFamily || "",
        }
      : null,
  };
}

function applyAppState(state) {
  transcriptArea.value = state.transcript || "";
  zoomLevel = Number(state.zoomLevel) || 1;
  clipCount = Number(state.clipCount) || 0;

  modelInput.value = state.apiModel || "gpt-4.1-mini";
  // Legacy state (older autosaves/projects) may still carry a key: adopt it once
  // into the dedicated storage, but never let a project overwrite or clear the key.
  if (typeof state.apiKey === "string" && state.apiKey.trim() && !apiKeyInput.value.trim()) {
    apiKeyInput.value = state.apiKey.trim();
    saveApiKey();
  }

  if (state.enhancements) {
    invertToggle.checked = Boolean(state.enhancements.invert);
    grayscaleToggle.checked = Boolean(state.enhancements.grayscale);
    brightnessRange.value = String(Number(state.enhancements.brightness) || 100);
    contrastRange.value = String(Number(state.enhancements.contrast) || 100);
    thresholdRange.value = String(Number(state.enhancements.threshold) || 0);
    applyImageFilters();
  }

  ocrLangSelect.value = state.ocrLanguage || "eng+swe";
  if (ocrEngineSelect && state.ocrEngine) {
    ocrEngineSelect.dataset.saved = state.ocrEngine;
    updateEngineOptions();
  }
  if (!ocrLangSelect.value) {
    ocrLangSelect.value = "eng+swe";
  }
  psmSelect.value = state.psmMode || "4";
  typefaceState = normalizeTypefaceState(state.typeface);
  updateTypefaceUI();
  autoPrepToggle.checked = state.autoPrep !== false;
  ocrUseVisualToolsToggle.checked = state.ocrUseVisualTools !== false;
  autoDeskewToggle.checked = state.autoDeskew !== false;
  deskewAngle = state.imageRotationBaked ? Number(state.deskewAngle) || 0 : 0;
  deskewAngleRange.value = String(deskewAngle);
  deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
  autoFollowToggle.checked = state.autoFollow !== false;
  simpleMode = state.simpleMode !== false;
  guidedStep = Number(state.guidedStep) || 1;
  ocrRunReport = state.ocrRunReport || null;

  excludeRects = Array.isArray(state.excludeRects) ? state.excludeRects : [];
  ocrRegion = state.ocrRegion || null;
  sequenceRects = Array.isArray(state.sequenceRects) ? state.sequenceRects : [];

  textSource = state.textSource && typeof state.textSource === "object" ? state.textSource : null;
  reviewLines = readLinesFromState(state);
  pendingLineModeInit = null;
  renderTextSourceNote();
  currentLineIndex = clamp(Number(state.currentLineIndex) || 0, 0, Math.max(0, reviewLines.length - 1));
  currentImageName = state.currentImageName || "";

  sourceOriginalSrc = null;
  sourceBaseAngle = 0;
  if (state.sourceImageData && typeof state.sourceImageData === "string") {
    scanImage.src = state.sourceImageData;
    scanImage.style.display = "block";
    placeholderText.style.display = "none";
  }

  lineModeActive = false;
  if (state.lineModeActive && reviewLines.length) {
    lineModeActive = true;
    openLineMode();
    renderLineMode();
  } else {
    closeLineMode();
  }

  applyZoom();
  renderAnnotations();
  setOcrReport(ocrRunReport);
  if (state.transcript) {
    setStatus("State loaded.");
  }
}

function saveApiKey() {
  try {
    const key = apiKeyInput.value.trim();
    if (key) {
      localStorage.setItem(API_KEY_STORAGE_KEY, key);
    } else {
      localStorage.removeItem(API_KEY_STORAGE_KEY);
    }
  } catch {
    setStatus("Could not store API key locally.");
  }
}

function loadApiKey() {
  apiKeyInput.value = localStorage.getItem(API_KEY_STORAGE_KEY) || "";
  migrateLegacyApiKeys();
}

// Older versions stored the key inside the autosave and every saved project.
// Move it to the dedicated key and strip it from all stored state.
function migrateLegacyApiKeys() {
  let legacyKey = "";
  try {
    const rawSession = localStorage.getItem(STORAGE_KEY);
    if (rawSession) {
      const session = JSON.parse(rawSession);
      if (session && typeof session === "object" && "apiKey" in session) {
        legacyKey = legacyKey || String(session.apiKey || "").trim();
        delete session.apiKey;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      }
    }
  } catch {
    // Invalid autosave is handled by restoreSession().
  }

  const store = getProjectStore();
  let storeChanged = false;
  Object.values(store).forEach((project) => {
    if (project && project.state && typeof project.state === "object" && "apiKey" in project.state) {
      legacyKey = legacyKey || String(project.state.apiKey || "").trim();
      delete project.state.apiKey;
      storeChanged = true;
    }
  });
  if (storeChanged) {
    try {
      setProjectStore(store);
    } catch {
      // Leave the store as is if it cannot be rewritten.
    }
  }

  if (legacyKey && !apiKeyInput.value.trim()) {
    apiKeyInput.value = legacyKey;
    saveApiKey();
  }
}

function saveSession() {
  const state = getAppState();

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    setStatus("Autosave storage limit reached. Consider exporting your work.");
  }
}

function restoreSession() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return false;
  }

  try {
    const state = JSON.parse(raw);
    applyAppState(state);
    if (state.transcript) {
      setStatus("Session restored from local autosave.");
    }
    return true;
  } catch {
    setStatus("Autosave data was invalid and was ignored.");
    return false;
  }
}

function getProjectStore() {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function setProjectStore(store) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(store));
}

function refreshProjectSelect() {
  if (!projectSelect) {
    return;
  }
  const store = getProjectStore();
  const names = Object.keys(store).sort((a, b) => a.localeCompare(b));
  const current = projectSelect.value;
  projectSelect.innerHTML = '<option value="">Select...</option>';
  names.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    projectSelect.appendChild(option);
  });
  if (current && names.includes(current)) {
    projectSelect.value = current;
  }
}

function saveProjectByName(name) {
  const projectName = (name || "").trim();
  if (!projectName) {
    setStatus("Project name is required.");
    return;
  }
  const store = getProjectStore();
  store[projectName] = {
    name: projectName,
    updatedAt: new Date().toISOString(),
    state: getAppState(),
  };
  try {
    setProjectStore(store);
    localStorage.setItem(ACTIVE_PROJECT_KEY, projectName);
    refreshProjectSelect();
    if (projectSelect) {
      projectSelect.value = projectName;
    }
    setStatus(`Project saved: ${projectName}`);
  } catch {
    setStatus("Could not save project. Local storage may be full.");
  }
}

function loadProjectByName(name) {
  const projectName = (name || "").trim();
  if (!projectName) {
    setStatus("Select a project first.");
    return;
  }
  const store = getProjectStore();
  const project = store[projectName];
  if (!project || !project.state) {
    setStatus("Project could not be loaded.");
    return;
  }
  applyAppState(project.state);
  if (projectNameInput) {
    projectNameInput.value = projectName;
  }
  if (projectSelect) {
    projectSelect.value = projectName;
  }
  localStorage.setItem(ACTIVE_PROJECT_KEY, projectName);
  setStatus(`Project loaded: ${projectName}`);
}

function createNewProject() {
  const hasData = Boolean(transcriptArea.value.trim() || sequenceRects.length || excludeRects.length || ocrRegion);
  if (hasData && !window.confirm(t("confirm.newProject"))) {
    return;
  }

  const blank = {
    transcript: "",
    zoomLevel: 1,
    lineModeActive: false,
    lineStateVersion: LINE_STATE_VERSION,
    lines: [],
    textSource: null,
    currentLineIndex: 0,
    currentImageName: "",
    sourceImageData: "",
    apiModel: modelInput.value || "gpt-4.1-mini",
    clipCount: 0,
    enhancements: { invert: false, grayscale: false, brightness: 100, contrast: 100, threshold: 0 },
    excludeRects: [],
    ocrRegion: null,
    sequenceRects: [],
    ocrLanguage: ocrLangSelect.value || "eng+swe",
    psmMode: psmSelect.value || "4",
    autoPrep: autoPrepToggle.checked,
    ocrUseVisualTools: ocrUseVisualToolsToggle.checked,
    autoDeskew: autoDeskewToggle.checked,
    deskewAngle: 0,
    autoFollow: autoFollowToggle.checked,
    simpleMode: uiProfile.simpleMode !== false,
    guidedStep: 1,
    ocrRunReport: null,
    typeface: null,
  };
  applyAppState(blank);
  scanImage.removeAttribute("src");
  scanImage.style.display = "none";
  placeholderText.style.display = "grid";
  clipsContainer.innerHTML = "";
  if (projectNameInput) {
    projectNameInput.value = t("label.untitled");
  }
  if (projectSelect) {
    projectSelect.value = "";
  }
  localStorage.removeItem(ACTIVE_PROJECT_KEY);
  saveSession();
  setStatus("New project created.");
}

function splitLines(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0);
}

function parseLineKind(line) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("### ")) {
    return {
      kind: "subheading",
      text: trimmed.slice(4).trimStart(),
    };
  }
  if (trimmed.startsWith("## ")) {
    return {
      kind: "heading",
      text: trimmed.slice(3).trimStart(),
    };
  }
  return {
    kind: "normal",
    text: line,
  };
}

function buildLineOutput(lineText, kind) {
  const clean = lineText.trim();
  if (kind === "heading") {
    return clean ? `## ${clean}` : "##";
  }
  if (kind === "subheading") {
    return clean ? `### ${clean}` : "###";
  }
  return lineText;
}

function classifyLineKindHeuristic(line) {
  const value = (line || "").trim();
  if (!value) {
    return "normal";
  }
  if (/^!\[.*\]\(.*\)$/.test(value)) {
    return "normal";
  }

  const words = value.split(/\s+/).filter(Boolean);
  if (!words.length) {
    return "normal";
  }

  const hasTerminalPunctuation = /[.!?;:]$/.test(value);
  const letters = value.replace(/[^A-Za-zÅÄÖåäö]/g, "");
  if (!letters.length) {
    return "normal";
  }
  const upper = letters.split("").filter((ch) => ch === ch.toUpperCase()).length;
  const upperRatio = upper / letters.length;
  const titleStarts = words.filter((word) => /^[A-ZÅÄÖ]/.test(word)).length / words.length;

  if (
    words.length >= 2 &&
    words.length <= 10 &&
    !hasTerminalPunctuation &&
    (upperRatio >= 0.78 || titleStarts >= 0.8)
  ) {
    return "heading";
  }

  if (
    words.length >= 3 &&
    words.length <= 14 &&
    !hasTerminalPunctuation &&
    (titleStarts >= 0.55 || upperRatio >= 0.45)
  ) {
    return "subheading";
  }

  return "normal";
}

function getKindLabel(kind) {
  if (kind === "heading") {
    return t("kind.heading");
  }
  if (kind === "subheading") {
    return t("kind.subheading");
  }
  return t("kind.normal");
}

// ---------- Line model ----------
// Each printed line is one object:
// {
//   id,          stable for the line's life (insert, delete, re-entering line
//                mode, cleanup, saving and loading); NCName-safe, so it can be a
//                PAGE XML TextLine id. A PAGE XML import keeps the file's own id.
//   block,       index into sequenceRects (the reading-order blocks), or null
//   regionId,    the PAGE XML TextRegion id the line came from, or null
//   type,        "normal" | "heading" | "subheading"
//   geometry,    { bbox, baseline, polygon, estimated } or null. bbox is in the
//                loaded image's pixels; baseline and polygon are PAGE points
//                strings kept verbatim (PAGE image space, see textSource.scaleX/Y);
//                estimated marks a box shared out between placed neighbours.
//   origin,      the recognition key the review started from (null for a line
//                added by hand); its text is what corrections are measured against
//   recognition, { <engine>: { text, confidence, ... } }: what each source read,
//                never overwritten by the review. Keys: "tesseract", "glm-ocr",
//                "page-xml", and "transcript" for text typed or pasted before line
//                mode. For GLM-OCR, "tesseract" is the line that placed it, with
//                matchScore from alignLinesToBoxes.
//   review,      { text, status: "todo" | "ok" | "rejected", reviewedAt }
// }
// Review text is ground truth: it is kept exactly as typed (spaces, ſ, ꝛ and
// combining marks included) and never normalised here.

const LINE_STATE_VERSION = 2;
const LINE_TYPES = ["normal", "heading", "subheading"];
const LINE_STATUSES = ["todo", "ok", "rejected"];
const LINE_ID_PATTERN = /^[A-Za-z_][A-Za-z0-9_.-]{0,63}$/;

function newLineId(taken = null) {
  let id = "";
  do {
    const bytes = new Uint8Array(6);
    window.crypto.getRandomValues(bytes);
    id = `l${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
  } while ((taken && taken.has(id)) || reviewLines.some((line) => line.id === id));
  return id;
}

// An id from elsewhere (a PAGE file, an older save) when it is usable and free.
function claimLineId(wanted, taken) {
  const id = typeof wanted === "string" && LINE_ID_PATTERN.test(wanted) && !taken.has(wanted) ? wanted : newLineId(taken);
  taken.add(id);
  return id;
}

function normalizeBbox(box) {
  if (!box || typeof box !== "object") {
    return null;
  }
  const values = [box.x, box.y, box.w, box.h].map(Number);
  return values.every(Number.isFinite) ? { x: values[0], y: values[1], w: values[2], h: values[3] } : null;
}

function normalizeGeometry(geometry) {
  if (!geometry || typeof geometry !== "object") {
    return null;
  }
  const bbox = normalizeBbox(geometry.bbox);
  const baseline = typeof geometry.baseline === "string" && geometry.baseline ? geometry.baseline : null;
  const polygon = typeof geometry.polygon === "string" && geometry.polygon ? geometry.polygon : null;
  if (!bbox && !baseline && !polygon) {
    return null;
  }
  return { bbox, baseline, polygon, estimated: Boolean(geometry.estimated) };
}

function normalizeRecognition(recognition) {
  const out = {};
  if (!recognition || typeof recognition !== "object") {
    return out;
  }
  Object.entries(recognition).forEach(([engine, reading]) => {
    if (reading && typeof reading === "object" && typeof reading.text === "string") {
      const confidence = Number(reading.confidence);
      out[engine] = { ...reading, confidence: reading.confidence === null || !Number.isFinite(confidence) ? null : confidence };
    }
  });
  return out;
}

function createLine({
  id = null,
  text = "",
  type = "normal",
  block = null,
  regionId = null,
  geometry = null,
  recognition = {},
  origin = null,
  status = "todo",
  reviewedAt = null,
} = {}) {
  const readings = normalizeRecognition(recognition);
  const reviewStatus = LINE_STATUSES.includes(status) ? status : "todo";
  return {
    id: id || newLineId(),
    block: Number.isInteger(block) && block >= 0 ? block : null,
    regionId: typeof regionId === "string" && regionId ? regionId : null,
    type: LINE_TYPES.includes(type) ? type : "normal",
    geometry: normalizeGeometry(geometry),
    origin: origin && readings[origin] ? origin : null,
    recognition: readings,
    review: {
      text: String(text ?? ""),
      status: reviewStatus,
      reviewedAt: reviewStatus !== "todo" && typeof reviewedAt === "string" ? reviewedAt : null,
    },
  };
}

// A line read by one source: its reading is kept and the review starts from it.
function createRecognizedLine(engine, reading, options = {}) {
  return createLine({
    ...options,
    text: reading.text,
    recognition: { [engine]: reading, ...(options.recognition || {}) },
    origin: engine,
  });
}

function setReviewStatus(line, status) {
  if (!line) {
    return;
  }
  line.review.status = LINE_STATUSES.includes(status) ? status : "todo";
  line.review.reviewedAt = line.review.status === "todo" ? null : new Date().toISOString();
}

function getOriginalText(line) {
  return line && line.origin && line.recognition[line.origin] ? line.recognition[line.origin].text : "";
}

function lineText(index) {
  return reviewLines[index]?.review.text ?? "";
}

function lineType(index) {
  return reviewLines[index]?.type || "normal";
}

function lineReviewStatus(index) {
  return reviewLines[index]?.review.status || "todo";
}

function lineBlock(index) {
  const block = reviewLines[index]?.block;
  return block === undefined ? null : block;
}

function buildTranscriptText() {
  return reviewLines.map((line) => buildLineOutput(line.review.text, line.type)).join("\n");
}

// Saved lines: the current form, or the parallel arrays older saves used.
function readLinesFromState(state) {
  if (Array.isArray(state.lines)) {
    const taken = new Set();
    return state.lines
      .filter((line) => line && typeof line === "object")
      .map((line) =>
        createLine({
          id: claimLineId(line.id, taken),
          text: line.review?.text,
          type: line.type,
          block: line.block,
          regionId: line.regionId,
          geometry: line.geometry,
          recognition: line.recognition,
          origin: line.origin,
          status: line.review?.status,
          reviewedAt: line.review?.reviewedAt,
        })
      );
  }
  if (Array.isArray(state.editedLines)) {
    return convertLegacyLineArrays(state);
  }
  return [];
}

// Older saves: sourceLines, editedLines, lineKinds, lineBlockRefs, lineStatus and
// lineGeometry, one entry per line. The source line becomes the reading of the
// engine the text came from; PAGE ids and coordinates are kept.
function convertLegacyLineArrays(state) {
  const edited = state.editedLines;
  const source = Array.isArray(state.sourceLines) ? state.sourceLines : [];
  const kinds = Array.isArray(state.lineKinds) && state.lineKinds.length === edited.length ? state.lineKinds : [];
  const blocks = Array.isArray(state.lineBlockRefs) && state.lineBlockRefs.length === edited.length ? state.lineBlockRefs : [];
  const statuses = Array.isArray(state.lineStatus) ? state.lineStatus : [];
  const geometry = Array.isArray(state.lineGeometry) && state.lineGeometry.length === edited.length ? state.lineGeometry : [];
  const sourceInfo = state.textSource && typeof state.textSource === "object" ? state.textSource : null;
  const engine =
    sourceInfo?.kind === "page-xml"
      ? "page-xml"
      : sourceInfo?.kind === "ocr"
        ? /glm/i.test(sourceInfo.engine || "") ? "glm-ocr" : "tesseract"
        : "transcript";
  const taken = new Set();
  return edited.map((text, index) => {
    const oldGeometry = geometry[index] && typeof geometry[index] === "object" ? geometry[index] : null;
    const rawSource = typeof source[index] === "string" ? source[index] : "";
    // PAGE text is used as the file gave it; other sources may carry "## " heading marks.
    const original = engine === "page-xml" ? rawSource : parseLineKind(rawSource).text;
    return createLine({
      id: claimLineId(oldGeometry?.id, taken),
      text: typeof text === "string" ? text : "",
      type: kinds[index],
      block: blocks[index],
      regionId: oldGeometry?.regionId,
      geometry: oldGeometry
        ? { bbox: oldGeometry.bbox, baseline: oldGeometry.baseline, polygon: oldGeometry.coords, estimated: oldGeometry.estimated }
        : null,
      recognition: original ? { [engine]: { text: original, confidence: null } } : {},
      origin: original ? engine : null,
      status: statuses[index],
    });
  });
}

function setLineStateFromTranscript(text) {
  const lines = splitLines(text);
  const taken = new Set();
  reviewLines = lines.map((raw, index) => {
    const parsed = parseLineKind(raw);
    let block = null;
    if (sequenceRects.length) {
      const ratio = index / Math.max(1, lines.length - 1);
      block = clamp(Math.round(ratio * (sequenceRects.length - 1)), 0, sequenceRects.length - 1);
    }
    return createRecognizedLine(
      "transcript",
      { text: parsed.text, confidence: null },
      {
        id: claimLineId(null, taken),
        type: parsed.kind === "normal" ? classifyLineKindHeuristic(parsed.text) : parsed.kind,
        block,
      }
    );
  });
}

// Back into line mode after editing the plain transcript: the review is kept.
// Lines matched unchanged (longest common subsequence) are kept as they are:
// exact text, approval, readings, block and position. A line edited in place
// keeps its id, readings, block and position but has to be reviewed again. New
// lines start unreviewed with no position; removed lines are dropped.
function mergeTranscriptIntoLineState(text) {
  const newLines = splitLines(text);
  const old = reviewLines;
  const oldOut = old.map((line) => buildLineOutput(line.review.text, line.type).trimEnd());
  const n = oldOut.length;
  const m = newLines.length;
  const next = [];
  const taken = new Set(old.map((line) => line.id));
  const lastBlock = () => (next.length ? next[next.length - 1].block : null);
  const pushOld = (i) => {
    next.push(old[i]);
  };
  const pushChanged = (i, j) => {
    const parsed = parseLineKind(newLines[j]);
    const line = old[i];
    line.review.text = parsed.text;
    line.type = parsed.kind;
    setReviewStatus(line, "todo");
    next.push(line);
  };
  const pushNew = (j, blockHint) => {
    const parsed = parseLineKind(newLines[j]);
    next.push(
      createRecognizedLine(
        "transcript",
        { text: parsed.text, confidence: null },
        {
          id: claimLineId(null, taken),
          type: parsed.kind === "normal" ? classifyLineKindHeuristic(parsed.text) : parsed.kind,
          block: blockHint,
        }
      )
    );
  };

  if (n * m > 4000000) {
    // Too large to diff in the browser: pair by position, keep approvals only where nothing changed.
    for (let j = 0; j < m; j += 1) {
      if (j < n && oldOut[j] === newLines[j]) pushOld(j);
      else if (j < n) pushChanged(j, j);
      else pushNew(j, lastBlock());
    }
  } else {
    const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i -= 1) {
      for (let j = m - 1; j >= 0; j -= 1) {
        dp[i][j] = oldOut[i] === newLines[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    let removed = [];
    let added = [];
    const flush = (nextOld) => {
      const paired = Math.min(removed.length, added.length);
      for (let k = 0; k < paired; k += 1) pushChanged(removed[k], added[k]);
      const hint = lastBlock() ?? (nextOld < n ? old[nextOld].block : null);
      for (let k = paired; k < added.length; k += 1) pushNew(added[k], hint);
      removed = [];
      added = [];
    };
    let i = 0;
    let j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && oldOut[i] === newLines[j]) {
        flush(i);
        pushOld(i);
        i += 1;
        j += 1;
      } else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) {
        added.push(j);
        j += 1;
      } else {
        removed.push(i);
        i += 1;
      }
    }
    flush(n);
  }

  reviewLines = next;
}

function getMappedBlockIndex(lineIndex, totalLines) {
  const explicit = lineBlock(lineIndex);
  if (explicit !== null && explicit >= 0 && explicit < sequenceRects.length) {
    return explicit;
  }
  if (!sequenceRects.length) {
    return null;
  }
  const safeTotal = Math.max(1, totalLines);
  const ratio = lineIndex / Math.max(1, safeTotal - 1);
  return clamp(Math.round(ratio * (sequenceRects.length - 1)), 0, sequenceRects.length - 1);
}

function getLineRangeForBlock(blockIndex, totalBlocks, totalLines) {
  if (totalBlocks <= 0 || totalLines <= 0) {
    return null;
  }
  if (reviewLines.length === totalLines && reviewLines.some((line) => line.block !== null)) {
    let start = null;
    let end = null;
    for (let i = 0; i < reviewLines.length; i += 1) {
      if (reviewLines[i].block === blockIndex) {
        if (start === null) {
          start = i + 1;
        }
        end = i + 1;
      }
    }
    if (start !== null && end !== null) {
      return { start, end };
    }
  }
  const start = Math.floor((blockIndex * totalLines) / totalBlocks) + 1;
  const endRaw = Math.floor(((blockIndex + 1) * totalLines) / totalBlocks);
  const end = Math.max(start, endRaw);
  return { start, end };
}

function getBlockLineStats(blockIndex) {
  const indices = [];
  for (let i = 0; i < reviewLines.length; i += 1) {
    if (reviewLines[i].block === blockIndex) {
      indices.push(i);
    }
  }
  if (!indices.length) {
    return null;
  }
  return {
    total: indices.length,
    firstGlobal: indices[0],
    lastGlobal: indices[indices.length - 1],
  };
}

function getLocalLineInfo(globalLineIndex, blockIndex) {
  let local = 0;
  let total = 0;
  for (let i = 0; i < reviewLines.length; i += 1) {
    if (reviewLines[i].block === blockIndex) {
      if (i === globalLineIndex) {
        local = total;
      }
      total += 1;
    }
  }
  if (!total) {
    return null;
  }
  return { localIndex: local, total };
}

function isLineEdited(index) {
  const line = reviewLines[index];
  const source = getOriginalText(line).replace(/\s+/g, " ").trim();
  const edited = (line?.review.text || "").replace(/\s+/g, " ").trim();
  return source !== edited;
}

function getBlockEditedCount(blockIndex) {
  if (!lineModeActive || !reviewLines.length) {
    return 0;
  }
  let count = 0;
  for (let i = 0; i < reviewLines.length; i += 1) {
    if (reviewLines[i].block === blockIndex && isLineEdited(i)) {
      count += 1;
    }
  }
  return count;
}

// The changed stretch between the OCR line and the corrected line, widened to
// whole words so the proof mark reads "ickc → icke" rather than "c → e".
function getLineCorrection(index) {
  const line = reviewLines[index];
  const before = getOriginalText(line).replace(/\s+/g, " ").trim();
  const after = (line?.review.text || "").replace(/\s+/g, " ").trim();
  if (before === after) {
    return null;
  }
  let start = 0;
  while (start < before.length && start < after.length && before[start] === after[start]) {
    start += 1;
  }
  let endBefore = before.length;
  let endAfter = after.length;
  while (endBefore > start && endAfter > start && before[endBefore - 1] === after[endAfter - 1]) {
    endBefore -= 1;
    endAfter -= 1;
  }
  while (start > 0 && after[start - 1] !== " ") {
    start -= 1;
  }
  while (endAfter < after.length && after[endAfter] !== " ") {
    endAfter += 1;
    endBefore += 1;
  }
  endBefore = Math.min(endBefore, before.length);
  return {
    prefix: after.slice(0, start),
    removed: before.slice(start, endBefore),
    inserted: after.slice(start, endAfter),
    suffix: after.slice(endAfter),
  };
}

function renderLineTextWithCorrection(container, index) {
  const correction = getLineCorrection(index);
  const fullText = lineText(index);
  if (!correction || !correction.inserted) {
    container.textContent = fullText;
    return;
  }
  container.append(correction.prefix);
  const ins = document.createElement("ins");
  ins.textContent = correction.inserted;
  container.append(ins, correction.suffix);
}

function truncateMark(text, max = 16) {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function renderLineMargin(container, index) {
  const status = lineReviewStatus(index);
  const kind = lineType(index);
  const correction = getLineCorrection(index);

  if (correction) {
    const fix = document.createElement("span");
    fix.className = "mark mark-fix";
    fix.title = `${correction.removed || "∅"} → ${correction.inserted || "∅"}`;
    const del = document.createElement("del");
    del.textContent = truncateMark(correction.removed || "∅");
    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "→";
    fix.append(del, arrow, truncateMark(correction.inserted || "∅"));
    container.appendChild(fix);
  }

  if (kind !== "normal") {
    const kindMark = document.createElement("span");
    kindMark.className = "mark mark-kind";
    kindMark.textContent = getKindLabel(kind);
    container.appendChild(kindMark);
  }

  const mark = document.createElement("span");
  mark.className = `mark mark-${status}`;
  if (status === "ok") {
    mark.append(svgIcon("check"), t("status.ok"));
  } else if (status === "rejected") {
    mark.textContent = t("status.rejected");
  } else {
    mark.append(svgIcon("ring"), t("status.todo"));
  }
  if (status === "ok" && index === lastApprovedIndex) {
    mark.classList.add("mark-landed");
  }
  container.appendChild(mark);
}

function updateReviewProgress() {
  const total = reviewLines.length;
  const done = reviewLines.filter((line) => line.review.status === "ok").length;
  if (reviewProgressText) {
    reviewProgressText.textContent = t("label.reviewProgress", { done, total });
  }
  if (reviewProgressBar) {
    reviewProgressBar.max = Math.max(1, total);
    reviewProgressBar.value = done;
  }
}

function setCurrentLineStatus(status) {
  if (!lineModeActive || !reviewLines.length) {
    return;
  }
  saveCurrentLineEdit();
  setReviewStatus(reviewLines[currentLineIndex], status);
  buildTranscriptFromLines();
}

function approveCurrentLine() {
  if (!lineModeActive || !reviewLines.length) {
    return;
  }
  setCurrentLineStatus("ok");
  lastApprovedIndex = currentLineIndex;
  const isLast = currentLineIndex >= reviewLines.length - 1;
  if (!isLast) {
    currentLineIndex += 1;
  }
  renderLineMode();
  lastApprovedIndex = -1;
  renderAnnotations();
  scheduleSave();
  const allDone = reviewLines.every((line) => line.review.status === "ok");
  setStatus(allDone ? "All lines approved." : "Line approved.");
}

function toggleRejectCurrentLine() {
  if (!lineModeActive || !reviewLines.length) {
    return;
  }
  const next = lineReviewStatus(currentLineIndex) === "rejected" ? "todo" : "rejected";
  setCurrentLineStatus(next);
  renderLineMode();
  scheduleSave();
  setStatus(next === "rejected" ? "Line rejected." : "Line restored to not reviewed.");
}

function renderLineMode() {
  // Keep the editor's focus across the re-render: it is moved into the active line.
  const editorHadFocus = document.activeElement === lineEditArea;
  lineEditorEl.remove();
  sourceLinesList.innerHTML = "";

  if (!reviewLines.length) {
    const empty = document.createElement("li");
    empty.className = "block-empty galley-empty";
    empty.textContent = t("galley.empty");
    sourceLinesList.appendChild(empty);
  }

  let activeLi = null;
  reviewLines.forEach((line, index) => {
    const li = document.createElement("li");
    const kind = line.type;
    const status = line.review.status;
    li.className = `galley-line status-${status}`;
    li.dataset.lineId = line.id;
    if (kind !== "normal") {
      li.classList.add(kind);
    }

    const no = document.createElement("span");
    no.className = "gl-no";
    no.textContent = String(index + 1);

    const text = document.createElement("span");
    text.className = "gl-text";
    const margin = document.createElement("span");
    margin.className = "gl-margin";

    if (index === currentLineIndex) {
      li.classList.add("active");
      li.setAttribute("aria-current", "true");
      text.appendChild(lineEditorEl);
      activeLi = li;
    } else {
      renderLineTextWithCorrection(text, index);
      li.addEventListener("click", () => {
        saveCurrentLineEdit();
        currentLineIndex = index;
        renderLineMode();
        lineEditArea.focus();
        scheduleSave();
      });
    }
    renderLineMargin(margin, index);

    li.appendChild(no);
    li.appendChild(text);
    li.appendChild(margin);
    sourceLinesList.appendChild(li);
  });

  if (!reviewLines.length) {
    lineModePanel.appendChild(lineEditorEl);
  }

  if (activeLi) {
    activeLi.scrollIntoView({ block: "nearest" });
  }
  if (editorHadFocus) {
    lineEditArea.focus();
  }

  lineModeCount.textContent = t("label.lineOf", {
    n: Math.min(currentLineIndex + 1, reviewLines.length),
    total: reviewLines.length,
  });
  lineEditArea.value = lineText(currentLineIndex);
  const currentKind = lineType(currentLineIndex);
  const currentStatus = lineReviewStatus(currentLineIndex);
  currentFocusLineIndex = currentLineIndex;
  if (lineStatusIndicator) {
    lineStatusIndicator.textContent = t(`status.${currentStatus}`);
    lineStatusIndicator.className = `line-status-indicator ${currentStatus}`;
  }
  if (rejectLineBtn) {
    rejectLineBtn.textContent = currentStatus === "rejected" ? t("btn.unreject") : t("btn.reject");
    rejectLineBtn.classList.toggle("is-on", currentStatus === "rejected");
  }
  updateReviewProgress();
  if (lineTypeIndicator) {
    lineTypeIndicator.textContent = t("label.typePrefix", { type: getKindLabel(currentKind) });
  }
  if (toggleHeadingBtn) {
    toggleHeadingBtn.textContent = currentKind === "heading" ? t("btn.markNormal") : t("btn.markHeading");
  }
  if (toggleSubheadingBtn) {
    toggleSubheadingBtn.textContent = currentKind === "subheading" ? t("btn.markNormal") : t("btn.markSubheading");
  }

  prevLineBtn.disabled = currentLineIndex <= 0;
  nextLineBtn.disabled = currentLineIndex >= reviewLines.length - 1;

  const mapped = getMappedBlockIndex(currentLineIndex, reviewLines.length);
  if (lineBlockMap) {
    if (mapped === null) {
      lineBlockMap.textContent = t("label.blockMapEmpty");
    } else {
      const local = getLocalLineInfo(currentLineIndex, mapped);
      lineBlockMap.textContent = local
        ? t("label.blockMap", {
            block: mapped + 1,
            blocks: sequenceRects.length,
            row: local.localIndex + 1,
            rows: local.total,
          })
        : t("label.blockMapShort", { block: mapped + 1, blocks: sequenceRects.length });
    }
  }

  if (autoFollowToggle.checked) {
    followTypingFocus(currentLineIndex, reviewLines.length);
  }
}

// Ground truth is kept exactly as typed: spaces are never collapsed or trimmed.
// Only a pasted line break becomes a space, since one entry is one printed line.
function saveCurrentLineEdit() {
  const line = reviewLines[currentLineIndex];
  if (!line) {
    return;
  }
  line.review.text = lineEditArea.value.replace(/\r?\n+/g, " ");
}

// Line mode is the source of truth while it is open; the transcript is derived.
function syncLineEdits() {
  if (lineModeActive && reviewLines.length) {
    saveCurrentLineEdit();
    transcriptArea.value = buildTranscriptText();
  }
}

function buildTranscriptFromLines() {
  transcriptArea.value = buildTranscriptText();
  scheduleSave();
}

function openLineMode() {
  lineModePanel.classList.remove("hidden");
  lineModePanel.classList.add("expanded");
  transcriptArea.classList.add("hidden");
  if (clipsSection) {
    clipsSection.classList.add("hidden");
  }
  toggleLineModeBtn.textContent = t("btn.exitLineMode");
}

function closeLineMode() {
  lineModePanel.classList.remove("expanded");
  lineModePanel.classList.add("hidden");
  transcriptArea.classList.remove("hidden");
  if (clipsSection) {
    clipsSection.classList.remove("hidden");
  }
  toggleLineModeBtn.textContent = t("btn.lineMode");
}

function enterLineMode() {
  const usingPending = Array.isArray(pendingLineModeInit) && pendingLineModeInit.length > 0;
  if (usingPending) {
    lineModeActive = true;
    // The OCR run's lines, ids and readings as they were made.
    reviewLines = pendingLineModeInit;
    currentLineIndex = 0;
    pendingLineModeInit = null;
  } else {
    if (!splitLines(transcriptArea.value).length) {
      setStatus("Line mode needs transcript text first (OCR or manual).");
      return;
    }
    lineModeActive = true;
    if (reviewLines.length) {
      mergeTranscriptIntoLineState(transcriptArea.value);
      currentLineIndex = clamp(currentLineIndex, 0, Math.max(0, reviewLines.length - 1));
    } else {
      setLineStateFromTranscript(transcriptArea.value);
      currentLineIndex = 0;
    }
  }
  openLineMode();
  renderLineMode();
  setStatus("Line mode enabled.");
  scheduleSave();
}

function exitLineMode() {
  saveCurrentLineEdit();
  buildTranscriptFromLines();
  lineModeActive = false;
  closeLineMode();
  setStatus("Line mode disabled. Transcript synced.");
  scheduleSave();
}

function goToNextLine() {
  saveCurrentLineEdit();
  if (currentLineIndex < reviewLines.length - 1) {
    currentLineIndex += 1;
  }
  renderLineMode();
  scheduleSave();
}

function goToPrevLine() {
  saveCurrentLineEdit();
  if (currentLineIndex > 0) {
    currentLineIndex -= 1;
  }
  renderLineMode();
  scheduleSave();
}

// A line added by hand: no reading, no position, in the current line's block.
function insertLineAt(insertIndex) {
  const mapped = getMappedBlockIndex(currentLineIndex, reviewLines.length);
  reviewLines.splice(insertIndex, 0, createLine({ block: mapped }));
  currentLineIndex = insertIndex;
  renderLineMode();
  buildTranscriptFromLines();
}

function insertLineAboveCurrent() {
  if (!lineModeActive || !reviewLines.length) {
    setStatus("Line mode must be active to insert a line.");
    return;
  }
  saveCurrentLineEdit();
  insertLineAt(currentLineIndex);
  setStatus("Inserted a new line above.");
}

function insertLineBelowCurrent() {
  if (!lineModeActive || !reviewLines.length) {
    setStatus("Line mode must be active to insert a line.");
    return;
  }
  saveCurrentLineEdit();
  insertLineAt(currentLineIndex + 1);
  setStatus("Inserted a new line below.");
}

function deleteCurrentLine() {
  if (!lineModeActive || !reviewLines.length) {
    setStatus("Line mode must be active to delete a line.");
    return;
  }
  if (!window.confirm(t("confirm.deleteLine"))) {
    return;
  }

  reviewLines.splice(currentLineIndex, 1);

  if (!reviewLines.length) {
    lineModeActive = false;
    closeLineMode();
    transcriptArea.value = "";
    scheduleSave();
    setStatus("Deleted line. Line mode closed because no lines remain.");
    return;
  }

  currentLineIndex = Math.max(0, Math.min(currentLineIndex, reviewLines.length - 1));
  renderLineMode();
  buildTranscriptFromLines();
  scheduleSave();
  setStatus("Deleted current line.");
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportTxt() {
  if (!transcriptArea.value.trim()) {
    setStatus("Nothing to export yet.");
    return;
  }
  downloadFile("transcript.txt", transcriptArea.value, "text/plain");
  setStatus("Exported transcript.txt");
}

function exportMd() {
  if (!transcriptArea.value.trim()) {
    setStatus("Nothing to export yet.");
    return;
  }
  const md = `# Newspaper Transcript\n\n${transcriptArea.value}\n`;
  downloadFile("transcript.md", md, "text/markdown");
  setStatus("Exported transcript.md");
}

function exportDoc() {
  if (!transcriptArea.value.trim()) {
    setStatus("Nothing to export yet.");
    return;
  }

  const paragraphs = transcriptArea.value
    .split(/\r?\n/)
    .map((line) => (line ? `<p>${escapeHtml(line)}</p>` : "<p>&nbsp;</p>"))
    .join("\n");

  const doc = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>Transcript</title></head>
<body>
<h1>Newspaper Transcript</h1>
${paragraphs}
</body>
</html>`;

  downloadFile("transcript.doc", doc, "application/msword");
  setStatus("Exported transcript.doc");
}

function exportPdf() {
  if (!transcriptArea.value.trim()) {
    setStatus("Nothing to export yet.");
    return;
  }

  const jsPdfCtor = window.jspdf?.jsPDF;
  if (!jsPdfCtor) {
    setStatus("PDF export library not available.");
    return;
  }

  const doc = new jsPdfCtor({ unit: "pt", format: "letter" });
  const lines = doc.splitTextToSize(transcriptArea.value, 520);
  let y = 52;

  doc.setFont("times", "normal");
  doc.setFontSize(12);
  doc.text("Newspaper Transcript", 40, 35);

  lines.forEach((line) => {
    if (y > 760) {
      doc.addPage();
      y = 50;
    }
    doc.text(line, 40, y);
    y += 14;
  });

  doc.save("transcript.pdf");
  setStatus("Exported transcript.pdf");
}

function basicCleanup(text) {
  return text
    .replace(/-\n(?=[a-z])/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function isLikelyHeading(line) {
  const value = line.trim();
  if (!value || /^!\[.*\]\(.*\)$/.test(value)) {
    return false;
  }
  if (value.length > 110) {
    return false;
  }
  if (/[.!?;:]$/.test(value)) {
    return false;
  }

  const words = value.split(/\s+/).filter(Boolean);
  if (words.length < 2 || words.length > 12) {
    return false;
  }

  const letters = value.replace(/[^A-Za-zÅÄÖåäö]/g, "");
  if (!letters) {
    return false;
  }

  const uppercase = letters.split("").filter((ch) => ch === ch.toUpperCase()).length;
  const upperRatio = uppercase / letters.length;
  const titleStarts = words.filter((word) => /^[A-ZÅÄÖ]/.test(word)).length / words.length;

  return upperRatio >= 0.75 || titleStarts >= 0.8;
}

function isLikelySubheading(line) {
  const value = line.trim();
  if (!value || /^!\[.*\]\(.*\)$/.test(value)) {
    return false;
  }
  if (value.length > 150) {
    return false;
  }
  if (/[.!?;:]$/.test(value)) {
    return false;
  }

  const words = value.split(/\s+/).filter(Boolean);
  if (words.length < 3 || words.length > 16) {
    return false;
  }

  const letters = value.replace(/[^A-Za-zÅÄÖåäö]/g, "");
  if (!letters) {
    return false;
  }

  const uppercase = letters.split("").filter((ch) => ch === ch.toUpperCase()).length;
  const upperRatio = uppercase / letters.length;
  const titleStarts = words.filter((word) => /^[A-ZÅÄÖ]/.test(word)).length / words.length;
  return upperRatio >= 0.45 || titleStarts >= 0.6;
}

function structureAssistLocal(text) {
  const lines = text.split(/\r?\n/);
  const output = [];

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      output.push("");
      continue;
    }

    if (/^#{1,6}\s/.test(line) || /^!\[.*\]\(.*\)$/.test(line)) {
      output.push(rawLine);
      continue;
    }

    if (isLikelyHeading(line)) {
      if (output.length && output[output.length - 1] !== "") {
        output.push("");
      }
      output.push(`## ${line.replace(/\s+/g, " ")}`);
      if (i < lines.length - 1) {
        output.push("");
      }
      continue;
    }

    if (isLikelySubheading(line)) {
      if (output.length && output[output.length - 1] !== "") {
        output.push("");
      }
      output.push(`### ${line.replace(/\s+/g, " ")}`);
      if (i < lines.length - 1) {
        output.push("");
      }
      continue;
    }

    output.push(rawLine);
  }

  return output.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

async function runLlmCleanup(text) {
  const apiKey = apiKeyInput.value.trim();
  const model = modelInput.value.trim() || "gpt-4.1-mini";

  if (!apiKey) {
    throw new Error("No OpenAI API key provided.");
  }

  const prompt = "Clean OCR errors from a historical newspaper transcript. Preserve meaning, paragraphs, and identify likely headings/subheadings on their own lines. Return plain text only.";

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: prompt }],
        },
        {
          role: "user",
          content: [{ type: "input_text", text }],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Cleanup API failed (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  // output_text is an SDK convenience; the raw Responses API puts the text in
  // output[].content[] parts of type "output_text".
  const outputText =
    typeof data.output_text === "string"
      ? data.output_text
      : (data.output || [])
          .flatMap((item) => (Array.isArray(item?.content) ? item.content : []))
          .filter((part) => part?.type === "output_text" && typeof part.text === "string")
          .map((part) => part.text)
          .join("");
  if (!outputText) {
    throw new Error("The model returned no text.");
  }

  return outputText.trim();
}

async function renderPdfFirstPage(file) {
  if (!window.pdfjsLib) {
    throw new Error("PDF library is not loaded.");
  }

  window.pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("vendor/pdfjs/pdf.worker.min.mjs", document.baseURI).href;

  const bytes = await file.arrayBuffer();
  const loadingTask = window.pdfjsLib.getDocument({ data: bytes });
  const pdfDoc = await loadingTask.promise;
  const page = await pdfDoc.getPage(1);
  const viewport = page.getViewport({ scale: 2 });

  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const context = canvas.getContext("2d");
  await page.render({ canvasContext: context, viewport }).promise;

  return canvas.toDataURL("image/png");
}

function buildProcessedCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = scanImage.naturalWidth;
  canvas.height = scanImage.naturalHeight;

  const context = canvas.getContext("2d");
  context.filter = getCanvasFilterString();
  context.drawImage(scanImage, 0, 0, canvas.width, canvas.height);
  context.filter = "none";

  applyThreshold(canvas, Number(thresholdRange.value));
  return canvas;
}

function applyAutoOcrPrep(canvas, method = "otsu") {
  if (!autoPrepToggle.checked) {
    return canvas;
  }

  const sourceContext = canvas.getContext("2d");
  const scaled = document.createElement("canvas");
  const scaleFactor = OCR_QUALITY_FIRST ? 2.2 : 1.6;
  scaled.width = Math.max(1, Math.round(canvas.width * scaleFactor));
  scaled.height = Math.max(1, Math.round(canvas.height * scaleFactor));
  const scaledContext = scaled.getContext("2d");
  scaledContext.imageSmoothingEnabled = false;
  scaledContext.drawImage(canvas, 0, 0, scaled.width, scaled.height);

  const image = scaledContext.getImageData(0, 0, scaled.width, scaled.height);
  const data = image.data;

  let min = 255;
  let max = 0;
  const grays = new Uint8Array((data.length / 4) | 0);

  for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
    const g = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
    grays[p] = g;
    if (g < min) min = g;
    if (g > max) max = g;
  }

  const range = Math.max(1, max - min);
  const histogram = new Array(256).fill(0);

  for (let p = 0, i = 0; p < grays.length; p += 1, i += 4) {
    const stretched = Math.round(((grays[p] - min) * 255) / range);
    data[i] = stretched;
    data[i + 1] = stretched;
    data[i + 2] = stretched;
    histogram[stretched] += 1;
  }

  if (method === "adaptive") {
    const w = scaled.width;
    const h = scaled.height;
    const integral = new Float64Array((w + 1) * (h + 1));
    for (let y = 1; y <= h; y += 1) {
      let row = 0;
      const base = (y - 1) * w;
      for (let x = 1; x <= w; x += 1) {
        row += grays[base + (x - 1)];
        integral[y * (w + 1) + x] = integral[(y - 1) * (w + 1) + x] + row;
      }
    }

    const window = Math.max(17, Math.min(71, (((Math.min(w, h) * 0.03) | 0) | 1)));
    const radius = Math.floor(window / 2);
    const bias = 11;
    const areaMin = 1;

    for (let y = 0; y < h; y += 1) {
      const y1 = Math.max(0, y - radius);
      const y2 = Math.min(h - 1, y + radius);
      for (let x = 0; x < w; x += 1) {
        const x1 = Math.max(0, x - radius);
        const x2 = Math.min(w - 1, x + radius);
        const a = y1 * (w + 1) + x1;
        const b = y1 * (w + 1) + (x2 + 1);
        const c = (y2 + 1) * (w + 1) + x1;
        const d = (y2 + 1) * (w + 1) + (x2 + 1);
        const area = Math.max(areaMin, (x2 - x1 + 1) * (y2 - y1 + 1));
        const mean = (integral[d] - integral[b] - integral[c] + integral[a]) / area;
        const idx = (y * w + x) * 4;
        const value = data[idx] < mean - bias ? 0 : 255;
        data[idx] = value;
        data[idx + 1] = value;
        data[idx + 2] = value;
      }
    }
  } else {
    const total = grays.length;
    let sum = 0;
    for (let t = 0; t < 256; t += 1) {
      sum += t * histogram[t];
    }

    let sumB = 0;
    let wB = 0;
    let maxVar = 0;
    let threshold = 128;
    for (let t = 0; t < 256; t += 1) {
      wB += histogram[t];
      if (wB === 0) continue;
      const wF = total - wB;
      if (wF === 0) break;

      sumB += t * histogram[t];
      const mB = sumB / wB;
      const mF = (sum - sumB) / wF;
      const variance = wB * wF * (mB - mF) * (mB - mF);
      if (variance > maxVar) {
        maxVar = variance;
        threshold = t;
      }
    }

    for (let i = 0; i < data.length; i += 4) {
      const value = data[i] >= threshold ? 255 : 0;
      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
    }
  }

  scaledContext.putImageData(image, 0, 0);
  return scaled;
}

function rotateCanvas(canvas, angleDegrees) {
  if (!angleDegrees) {
    return canvas;
  }
  const radians = (angleDegrees * Math.PI) / 180;
  const sourceWidth = canvas.width;
  const sourceHeight = canvas.height;
  const target = document.createElement("canvas");
  target.width = sourceWidth;
  target.height = sourceHeight;
  const context = target.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, target.width, target.height);
  context.translate(sourceWidth / 2, sourceHeight / 2);
  context.rotate(radians);
  context.drawImage(canvas, -sourceWidth / 2, -sourceHeight / 2);
  return target;
}

function estimateBestDeskewAngle(canvas) {
  const probe = document.createElement("canvas");
  const maxW = 700;
  const scale = Math.min(1, maxW / Math.max(1, canvas.width));
  probe.width = Math.max(1, Math.round(canvas.width * scale));
  probe.height = Math.max(1, Math.round(canvas.height * scale));
  const probeCtx = probe.getContext("2d");
  probeCtx.filter = "grayscale(100%) contrast(220%)";
  probeCtx.drawImage(canvas, 0, 0, probe.width, probe.height);
  probeCtx.filter = "none";

  const getScore = (angle) => {
    const rotated = rotateCanvas(probe, angle);
    const ctx = rotated.getContext("2d");
    const img = ctx.getImageData(0, 0, rotated.width, rotated.height).data;
    const rowSums = new Float32Array(rotated.height);
    for (let y = 0; y < rotated.height; y += 1) {
      let sum = 0;
      const rowOffset = y * rotated.width * 4;
      for (let x = 0; x < rotated.width; x += 1) {
        const i = rowOffset + x * 4;
        const lum = 0.299 * img[i] + 0.587 * img[i + 1] + 0.114 * img[i + 2];
        sum += 255 - lum;
      }
      rowSums[y] = sum;
    }
    let diffScore = 0;
    for (let y = 1; y < rowSums.length; y += 1) {
      const d = rowSums[y] - rowSums[y - 1];
      diffScore += d * d;
    }
    return diffScore;
  };

  let bestAngle = 0;
  let bestScore = -Infinity;
  for (let a = -6; a <= 6; a += 1) {
    const s = getScore(a);
    if (s > bestScore) {
      bestScore = s;
      bestAngle = a;
    }
  }
  for (let a = bestAngle - 1; a <= bestAngle + 1; a += 0.2) {
    const s = getScore(a);
    if (s > bestScore) {
      bestScore = s;
      bestAngle = a;
    }
  }
  return Math.max(-8, Math.min(8, Number(bestAngle.toFixed(1))));
}

function buildOcrCanvas(regionOverride = null, useAutoPrep = autoPrepToggle.checked, prepMethod = "otsu") {
  const base = useAutoPrep ? applyAutoOcrPrep(buildProcessedCanvas(), prepMethod) : buildProcessedCanvas();
  const context = base.getContext("2d");
  const scaleX = base.width / Math.max(1, scanImage.naturalWidth);
  const scaleY = base.height / Math.max(1, scanImage.naturalHeight);
  const mapRectToBase = (rect) => ({
    x: Math.round(rect.x * scaleX),
    y: Math.round(rect.y * scaleY),
    w: Math.max(1, Math.round(rect.w * scaleX)),
    h: Math.max(1, Math.round(rect.h * scaleY)),
  });

  context.fillStyle = "#ffffff";
  excludeRects.forEach((rect) => {
    const mapped = mapRectToBase(rect);
    context.fillRect(mapped.x, mapped.y, mapped.w, mapped.h);
  });

  const region = regionOverride || ocrRegion;
  if (!region) {
    return base;
  }
  const mappedRegion = mapRectToBase(region);

  const cropped = document.createElement("canvas");
  cropped.width = Math.max(1, Math.round(mappedRegion.w));
  cropped.height = Math.max(1, Math.round(mappedRegion.h));
  const croppedContext = cropped.getContext("2d");
  croppedContext.drawImage(
    base,
    mappedRegion.x,
    mappedRegion.y,
    mappedRegion.w,
    mappedRegion.h,
    0,
    0,
    cropped.width,
    cropped.height
  );

  return cropped;
}

function buildRawOcrCanvas(regionOverride = null) {
  const base = document.createElement("canvas");
  base.width = scanImage.naturalWidth;
  base.height = scanImage.naturalHeight;
  const context = base.getContext("2d");
  context.drawImage(scanImage, 0, 0, base.width, base.height);

  context.fillStyle = "#ffffff";
  excludeRects.forEach((rect) => {
    context.fillRect(rect.x, rect.y, rect.w, rect.h);
  });

  const region = regionOverride || ocrRegion;
  if (!region) {
    return base;
  }

  const cropped = document.createElement("canvas");
  cropped.width = Math.max(1, Math.round(region.w));
  cropped.height = Math.max(1, Math.round(region.h));
  const croppedContext = cropped.getContext("2d");
  croppedContext.drawImage(base, region.x, region.y, region.w, region.h, 0, 0, cropped.width, cropped.height);
  return cropped;
}

function getResultConfidence(result) {
  const words = result?.data?.words || [];
  if (!words.length) {
    return 0;
  }
  const total = words.reduce((sum, word) => sum + (Number(word.confidence) || 0), 0);
  return total / words.length;
}

function scoreOcrResult(result, languageHint = "eng+swe") {
  const text = (result?.data?.text || "").trim();
  const conf = getResultConfidence(result);
  const len = text.length;
  const sanity = getSanityScore(text, languageHint);
  const words = text.split(/\s+/).filter(Boolean).length;
  return conf * 1.05 + Math.min(300, len) * 0.22 + sanity * 1.85 + Math.min(80, words) * 0.28;
}

function getSanityScore(text, languageHint) {
  const sample = (text || "").trim();
  if (!sample) {
    return 0;
  }

  // ſ, ꝛ and other letters common in Fraktur-era Swedish count as letters, so
  // a verbatim Fraktur reading is not scored as noise.
  const letters = (sample.match(/[A-Za-zÅÄÖåäöÆØæøÜüÉéſꝛ]/g) || []).length;
  const digits = (sample.match(/[0-9]/g) || []).length;
  const symbols = (sample.match(/[^A-Za-zÅÄÖåäöÆØæøÜüÉéſꝛ0-9\s.,;:!?'"()\-\n]/g) || []).length;
  const words = (sample.match(/[A-Za-zÅÄÖåäöÆØæøÜüÉéſꝛ]{2,}/g) || []);
  const totalChars = sample.length;
  const letterRatio = letters / Math.max(1, totalChars);
  const symbolPenalty = symbols / Math.max(1, totalChars);
  const digitPenalty = digits / Math.max(1, totalChars);

  const longGarbageTokens = words.filter((w) => /[bcdfghjklmnpqrstvwxz]{6,}/i.test(w)).length;
  const garbagePenalty = longGarbageTokens / Math.max(1, words.length);

  const commonSwe = ["och", "det", "att", "som", "med", "för", "har", "från", "till", "är"];
  const commonEng = ["the", "and", "that", "with", "from", "for", "was", "were", "this", "have"];
  const lowerWords = words.map((w) => w.toLowerCase());
  const sweHits = lowerWords.filter((w) => commonSwe.includes(w)).length;
  const engHits = lowerWords.filter((w) => commonEng.includes(w)).length;
  const hint = (languageHint || "").toLowerCase();
  const langHits =
    hint.includes("swe") && hint.includes("eng")
      ? sweHits + engHits
      : hint.includes("swe")
        ? sweHits
        : engHits;
  const lexBonus = langHits / Math.max(1, Math.min(25, lowerWords.length));

  const raw =
    100 * letterRatio +
    40 * lexBonus -
    120 * symbolPenalty -
    50 * digitPenalty -
    80 * garbagePenalty;

  return Math.max(0, Math.min(100, raw));
}

function getSwedishSignalScore(text) {
  const sample = (text || "").toLowerCase();
  if (!sample) {
    return 0;
  }
  const words = sample.match(/[a-zåäö]{2,}/gi) || [];
  if (!words.length) {
    return 0;
  }
  const commonSwe = [
    "och",
    "det",
    "att",
    "som",
    "med",
    "for",
    "för",
    "har",
    "fran",
    "från",
    "till",
    "ar",
    "är",
    "den",
    "inte",
    "sig",
    "var",
    "av",
  ];
  const diacritics = (sample.match(/[åäö]/g) || []).length;
  const sweHits = words.filter((w) => commonSwe.includes(w)).length;
  const hitRatio = sweHits / Math.max(1, Math.min(35, words.length));
  const diaRatio = diacritics / Math.max(1, sample.length);
  return Math.min(100, hitRatio * 100 + diaRatio * 900);
}

function analyzeOcrInput(regionRect = null) {
  const canvas = buildRawOcrCanvas(regionRect);
  const maxWidth = 900;
  const scale = Math.min(1, maxWidth / Math.max(1, canvas.width));
  const probe = document.createElement("canvas");
  probe.width = Math.max(1, Math.round(canvas.width * scale));
  probe.height = Math.max(1, Math.round(canvas.height * scale));
  const probeCtx = probe.getContext("2d");
  probeCtx.drawImage(canvas, 0, 0, probe.width, probe.height);

  const data = probeCtx.getImageData(0, 0, probe.width, probe.height).data;
  const hist = new Array(256).fill(0);
  let dark = 0;
  let light = 0;

  for (let i = 0; i < data.length; i += 4) {
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
    hist[lum] += 1;
    if (lum < 80) dark += 1;
    if (lum > 210) light += 1;
  }

  const total = Math.max(1, data.length / 4);
  const percentile = (p) => {
    const target = total * p;
    let cumulative = 0;
    for (let i = 0; i < 256; i += 1) {
      cumulative += hist[i];
      if (cumulative >= target) {
        return i;
      }
    }
    return 255;
  };

  const p5 = percentile(0.05);
  const p95 = percentile(0.95);
  return {
    width: probe.width,
    height: probe.height,
    contrastSpan: p95 - p5,
    darkRatio: dark / total,
    lightRatio: light / total,
  };
}

function buildRecoveryProfile(stats) {
  const profile = {
    invert: false,
    grayscale: true,
    brightness: 108,
    contrast: 160,
    threshold: 0,
    autoPrep: true,
    reasons: [],
  };

  if (stats.lightRatio > 0.92 && stats.darkRatio < 0.025) {
    profile.threshold = 140;
    profile.reasons.push("very faint text");
  }
  if (stats.darkRatio > 0.65) {
    profile.invert = true;
    profile.reasons.push("dark background");
  }
  if (stats.contrastSpan < 45) {
    profile.contrast = 200;
    profile.autoPrep = true;
    profile.reasons.push("low contrast");
  }
  if (stats.contrastSpan > 170) {
    profile.threshold = 0;
    profile.reasons.push("already high contrast");
  }

  return profile;
}

function snapshotOcrControls() {
  return {
    invert: invertToggle.checked,
    grayscale: grayscaleToggle.checked,
    brightness: Number(brightnessRange.value),
    contrast: Number(contrastRange.value),
    threshold: Number(thresholdRange.value),
    autoPrep: autoPrepToggle.checked,
    ocrUseVisualTools: ocrUseVisualToolsToggle.checked,
  };
}

function applyOcrControlProfile(profile) {
  invertToggle.checked = Boolean(profile.invert);
  grayscaleToggle.checked = Boolean(profile.grayscale);
  brightnessRange.value = String(Number(profile.brightness) || 100);
  contrastRange.value = String(Number(profile.contrast) || 100);
  thresholdRange.value = String(Number(profile.threshold) || 0);
  autoPrepToggle.checked = profile.autoPrep !== false;
  if (profile.ocrUseVisualTools !== undefined) {
    ocrUseVisualToolsToggle.checked = profile.ocrUseVisualTools !== false;
  }
  applyImageFilters();
}

async function recognizeVariant(worker, regionRect, psm, mode, languageHint = "eng+swe") {
  await worker.setParameters({
    tessedit_pageseg_mode: Number(psm),
    preserve_interword_spaces: "1",
  });

  const base =
    mode === "raw"
      ? (ocrUseVisualToolsToggle.checked ? buildOcrCanvas(regionRect, false) : buildRawOcrCanvas(regionRect))
      : buildOcrCanvas(regionRect, true, mode === "adaptive" ? "adaptive" : "otsu");
  const result = await worker.recognize(base);
  const text = (result?.data?.text || "").trim();
  const sanity = getSanityScore(text, languageHint);
  // How the OCR canvas maps back onto the image, to keep Tesseract's line boxes.
  const region = regionRect || ocrRegion;
  const geometryMap = {
    x: region ? region.x : 0,
    y: region ? region.y : 0,
    sx: base.width / Math.max(1, region ? region.w : scanImage.naturalWidth),
    sy: base.height / Math.max(1, region ? region.h : scanImage.naturalHeight),
  };
  return {
    result,
    geometryMap,
    psm,
    mode,
    score: scoreOcrResult(result, languageHint),
    text,
    confidence: getResultConfidence(result),
    sanity,
  };
}

// ---------- Visible straightening ----------

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not read the image."));
    img.src = src;
  });
}

// Paper colour for the corners a rotation uncovers: the mean of the four corners.
function samplePaperColor(img) {
  const c = document.createElement("canvas");
  const size = 12;
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const spots = [
    [0, 0],
    [c.width - size, 0],
    [0, c.height - size],
    [c.width - size, c.height - size],
  ];
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  for (const [x, y] of spots) {
    const data = ctx.getImageData(Math.max(0, x), Math.max(0, y), size, size).data;
    for (let i = 0; i < data.length; i += 4) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      n += 1;
    }
  }
  return n ? `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})` : "#ffffff";
}

// Rotate around the centre onto a canvas large enough that no print is cut off.
function rotateImageExpanded(img, angleDegrees) {
  const radians = (angleDegrees * Math.PI) / 180;
  const cos = Math.abs(Math.cos(radians));
  const sin = Math.abs(Math.sin(radians));
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * cos + h * sin);
  canvas.height = Math.round(w * sin + h * cos);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = samplePaperColor(img);
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(radians);
  ctx.drawImage(img, -w / 2, -h / 2);
  return canvas;
}

// Move marked areas with the page: each box keeps its size, its centre turns
// with the page around the image centre.
function transformRectsForRotation(deltaDegrees, oldW, oldH, newW, newH) {
  const radians = (deltaDegrees * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const move = (rect) => {
    if (!rect) {
      return rect;
    }
    const cx = rect.x + rect.w / 2 - oldW / 2;
    const cy = rect.y + rect.h / 2 - oldH / 2;
    const nx = cx * cos - cy * sin + newW / 2;
    const ny = cx * sin + cy * cos + newH / 2;
    const w = Math.min(rect.w, newW);
    const h = Math.min(rect.h, newH);
    return {
      ...rect,
      x: Math.round(Math.max(0, Math.min(newW - w, nx - w / 2))),
      y: Math.round(Math.max(0, Math.min(newH - h, ny - h / 2))),
      w,
      h,
    };
  };
  excludeRects = excludeRects.map(move);
  sequenceRects = sequenceRects.map(move);
  ocrRegion = ocrRegion ? move(ocrRegion) : null;
  reviewLines.forEach((line) => {
    if (line.geometry && line.geometry.bbox) {
      line.geometry = { ...line.geometry, bbox: move(line.geometry.bbox) };
    }
  });
}

function updateDeskewControls() {
  deskewAngleRange.value = String(deskewAngle);
  deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
}

async function applySourceRotation(angleDegrees) {
  if (!scanImage.src) {
    return;
  }
  const angle = Math.round((Number(angleDegrees) || 0) * 10) / 10;
  if (!sourceOriginalSrc) {
    sourceOriginalSrc = scanImage.src;
    sourceBaseAngle = deskewAngle;
  }
  const oldW = scanImage.naturalWidth;
  const oldH = scanImage.naturalHeight;
  const original = await loadImageElement(sourceOriginalSrc);
  const turn = angle - sourceBaseAngle;
  let nextSrc = sourceOriginalSrc;
  let newW = original.naturalWidth;
  let newH = original.naturalHeight;
  if (Math.abs(turn) >= 0.05) {
    const canvas = rotateImageExpanded(original, turn);
    const isJpeg = /^data:image\/jpe?g/i.test(sourceOriginalSrc);
    nextSrc = isJpeg ? canvas.toDataURL("image/jpeg", 0.95) : canvas.toDataURL("image/png");
    newW = canvas.width;
    newH = canvas.height;
  }
  transformRectsForRotation(angle - deskewAngle, oldW, oldH, newW, newH);
  deskewAngle = angle;
  updateDeskewControls();
  await new Promise((resolve) => {
    scanImage.addEventListener("load", resolve, { once: true });
    scanImage.addEventListener("error", resolve, { once: true });
    scanImage.src = nextSrc;
  });
  renderAnnotations();
  scheduleSave();
}

// Measure the page's skew on the image as loaded and turn it upright.
async function straightenSource() {
  if (!scanImage.src) {
    return;
  }
  setStatus("Straightening page...");
  const original = await loadImageElement(sourceOriginalSrc || scanImage.src);
  const probe = document.createElement("canvas");
  probe.width = original.naturalWidth;
  probe.height = original.naturalHeight;
  probe.getContext("2d").drawImage(original, 0, 0);
  const skew = estimateBestDeskewAngle(probe);
  const angle = (sourceOriginalSrc ? sourceBaseAngle : deskewAngle) + skew;
  if (Math.abs(skew) < 0.2) {
    setStatus("Page is already straight.");
    return;
  }
  await applySourceRotation(angle);
  setStatus(`Page straightened by ${angle.toFixed(1)}°.`);
}

function pickDeskewProbeRect() {
  if (sequenceRects.length > 0) {
    let best = sequenceRects[0];
    let bestScore = -Infinity;
    for (const rect of sequenceRects) {
      const area = rect.w * rect.h;
      const aspectBonus = rect.h > rect.w ? 1.2 : 1;
      const score = area * aspectBonus;
      if (score > bestScore) {
        bestScore = score;
        best = rect;
      }
    }
    return best;
  }
  return ocrRegion || null;
}

// Tesseract's own line boxes (and line confidence) for the text lines it
// produced, in image coordinates. Matched by text, so a line Tesseract split or
// merged differently in its text output gets no box rather than a neighbour's.
function tesseractLineMatches(textLines, pack) {
  const boxes = (pack?.result?.data?.lines || []).filter((line) => line?.bbox && String(line.text || "").trim());
  const map = pack?.geometryMap;
  if (!map || !boxes.length || !textLines.length) {
    return textLines.map(() => null);
  }
  const matched = alignLinesToBoxes(
    textLines.map((line) => parseLineKind(line).text),
    boxes.map((line) => ({ text: String(line.text).trim(), bbox: line.bbox, confidence: line.confidence }))
  );
  return matched.map((match) =>
    match
      ? {
          confidence: Number.isFinite(Number(match.line.confidence)) ? Number(match.line.confidence) : null,
          geometry: {
            estimated: false,
            bbox: {
              x: Math.round(map.x + match.bbox.x0 / map.sx),
              y: Math.round(map.y + match.bbox.y0 / map.sy),
              w: Math.max(1, Math.round((match.bbox.x1 - match.bbox.x0) / map.sx)),
              h: Math.max(1, Math.round((match.bbox.y1 - match.bbox.y0) / map.sy)),
            },
          },
        }
      : null
  );
}

// Lines of one Tesseract result (a block, or the page) as line objects.
function linesFromTesseract(textLines, pack, block) {
  const matches = tesseractLineMatches(textLines, pack);
  return textLines.map((raw, k) => {
    const parsed = parseLineKind(raw);
    return createRecognizedLine(
      "tesseract",
      { text: parsed.text, confidence: matches[k] ? matches[k].confidence : null },
      {
        type: parsed.kind === "normal" ? classifyLineKindHeuristic(parsed.text) : parsed.kind,
        block,
        geometry: matches[k] ? matches[k].geometry : null,
      }
    );
  });
}

async function recognizeWithFallback(worker, regionRect = null, basePsm = 4, languageHint = "eng+swe") {
  const primaryMode = autoPrepToggle.checked ? "prep" : "raw";
  const primary = await recognizeVariant(worker, regionRect, basePsm, primaryMode, languageHint);
  const candidates = [primary];
  const variants = [
    { psm: basePsm, mode: "raw" },
    { psm: basePsm, mode: "prep" },
    { psm: basePsm, mode: "adaptive" },
    { psm: 4, mode: "adaptive" },
    { psm: 4, mode: "prep" },
    { psm: 4, mode: "raw" },
    { psm: 6, mode: "prep" },
    { psm: 6, mode: "adaptive" },
    { psm: 6, mode: "raw" },
    { psm: 11, mode: "prep" },
    { psm: 11, mode: "adaptive" },
    { psm: 11, mode: "raw" },
  ];

  if (OCR_QUALITY_FIRST) {
    variants.push(
      { psm: 3, mode: "adaptive" },
      { psm: 3, mode: "prep" },
      { psm: 3, mode: "raw" },
      { psm: 12, mode: "adaptive" },
      { psm: 12, mode: "raw" }
    );
  }

  for (const variant of variants) {
    if (variant.psm === primary.psm && variant.mode === primary.mode) {
      continue;
    }
    const candidate = await recognizeVariant(worker, regionRect, variant.psm, variant.mode, languageHint);
    candidates.push(candidate);
  }

  candidates.sort((a, b) => b.score - a.score);
  return {
    result: candidates[0].result,
    best: candidates[0],
    candidates,
  };
}

function getExtractionQualityScore(extractedText, blockReports, languageHint) {
  const text = (extractedText || "").trim();
  const sanity = getSanityScore(text, languageHint);
  const sweSignal = getSwedishSignalScore(text);
  const avgConf = blockReports?.length
    ? blockReports.reduce((sum, item) => sum + (item.confidence || 0), 0) / blockReports.length
    : 0;
  const len = text.length;
  const swedishHint = (languageHint || "").toLowerCase().includes("swe");
  const sweBonus = OCR_SWEDISH_BIAS && swedishHint ? sweSignal * 1.4 : sweSignal * 0.45;
  return sanity * 1.8 + avgConf * 0.9 + Math.min(400, len) * 0.12 + sweBonus;
}

// ---------- Local OCR engines (server.py) ----------
// When the app is served by server.py, the installed Tesseract and GLM-OCR in
// Ollama are used through /api/*. Served any other way, only Tesseract in the
// browser is available.

let localEngines = null;

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `HTTP ${response.status}`);
  }
  return data;
}

async function probeLocalEngines() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const response = await fetch("api/engines", { signal: controller.signal, cache: "no-store" });
    clearTimeout(timer);
    localEngines = response.ok ? await response.json() : null;
  } catch {
    localEngines = null;
  }
  updateEngineOptions();
  return localEngines;
}

function localTesseractHas(language) {
  const langs = localEngines?.tesseract?.available ? localEngines.tesseract.languages || [] : [];
  return String(language || "").split("+").every((code) => langs.includes(code));
}

function isEngineAvailable(engine) {
  if (engine === "glm") return Boolean(localEngines?.glm?.available);
  if (engine === "tesseract-local") return Boolean(localEngines?.tesseract?.available);
  return Boolean(window.Tesseract); // loads from the internet; missing when offline
}

function updateEngineOptions() {
  if (!ocrEngineSelect) {
    return;
  }
  Array.from(ocrEngineSelect.options).forEach((option) => {
    const key = option.value === "glm" ? "engine.glm" : option.value === "tesseract-local" ? "engine.tesseractLocal" : "engine.tesseractBrowser";
    const available = isEngineAvailable(option.value);
    option.disabled = !available;
    option.textContent = available ? t(key) : `${t(key)}: ${localEngines ? t("engine.missing") : t("engine.needServer")}`;
  });
  // An explicit choice wins when that engine is there; otherwise the best one found.
  const wanted = ocrEngineSelect.dataset.saved;
  if (wanted && isEngineAvailable(wanted)) {
    ocrEngineSelect.value = wanted;
  } else {
    ocrEngineSelect.value = ["glm", "tesseract-local", "tesseract-browser"].find(isEngineAvailable);
  }
}

function getSelectedEngine() {
  const engine = ocrEngineSelect?.value || "tesseract-browser";
  return isEngineAvailable(engine) ? engine : "tesseract-browser";
}

// ---------- OCR engines panel ----------
// Shows what is installed. In the desktop app it can also install Ollama and
// download GLM-OCR (window.desktop, from electron/preload.js).

const componentsModal = document.getElementById("componentsModal");
const componentsProgress = document.getElementById("componentsProgress");
const componentsProgressText = document.getElementById("componentsProgressText");
const componentsProgressBar = document.getElementById("componentsProgressBar");
const componentsNote = document.getElementById("componentsNote");
const componentsCancelBtn = document.getElementById("componentsCancelBtn");
const componentsCloseBtn = document.getElementById("componentsCloseBtn");
const COMPONENTS_OFFERED_KEY = `${STORAGE_NAMESPACE}textgranskning.componentsOffered`;
let componentsState = null;
let componentsBusy = false;

function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  const locale = currentUiLanguage === "sv" ? "sv-SE" : "en-GB";
  if (n >= 1e9) return `${(n / 1e9).toLocaleString(locale, { maximumFractionDigits: 1 })} GB`;
  return `${Math.round(n / 1e6).toLocaleString(locale)} MB`;
}

function setComponentRow(id, { ready, text, action, onAction }) {
  const row = document.getElementById(id);
  if (!row) return;
  row.classList.toggle("is-ready", Boolean(ready));
  row.querySelector(".component-mark").innerHTML = `<svg class="icon" aria-hidden="true"><use href="#${ready ? "i-check" : "i-ring"}" /></svg>`;
  row.querySelector(".component-state").textContent = text;
  const button = row.querySelector(".component-action");
  if (!button) return;
  button.classList.toggle("hidden", !action);
  button.textContent = action || "";
  button.disabled = componentsBusy;
  button.onclick = action ? onAction : null;
}

function renderComponents() {
  const desktop = Boolean(window.desktop);
  const state = componentsState || localEngines || {};
  const tess = state.tesseract || {};
  const glm = state.glm || {};
  const ollama = state.ollama || { installed: Boolean(glm.ollamaRunning), running: Boolean(glm.ollamaRunning) };

  const langs = (tess.languages || []).map((code) => t(`comp.lang.${code}`) === `comp.lang.${code}` ? code : t(`comp.lang.${code}`));
  setComponentRow("compTesseract", {
    ready: tess.available,
    text: tess.available ? `${t("comp.tessReady", { langs: langs.join(", ") })}${tess.bundled ? ` · ${t("comp.tessBundled")}` : ""}` : t("comp.tessMissing"),
  });

  if (ollama.running) {
    setComponentRow("compOllama", { ready: true, text: t("comp.ollamaRunning") });
  } else if (!desktop) {
    setComponentRow("compOllama", { ready: false, text: t("comp.ollamaUnknown") });
  } else if (ollama.installed) {
    setComponentRow("compOllama", { ready: false, text: t("comp.ollamaStopped"), action: t("comp.ollamaStart"), onAction: () => runComponentTask(() => window.desktop.startOllama()) });
  } else {
    setComponentRow("compOllama", { ready: false, text: t("comp.ollamaMissing"), action: t("comp.ollamaInstall"), onAction: () => runComponentTask(() => window.desktop.installOllama()) });
  }

  if (glm.available) {
    setComponentRow("compGlm", { ready: true, text: t("comp.glmReady") });
  } else if (desktop && ollama.installed) {
    setComponentRow("compGlm", { ready: false, text: t("comp.glmMissing"), action: t("comp.glmPull"), onAction: () => runComponentTask(() => window.desktop.pullModel()) });
  } else {
    setComponentRow("compGlm", { ready: false, text: ollama.running ? t("comp.glmMissing") : t("comp.glmNeedsOllama") });
  }

  componentsNote.textContent = desktop ? t("comp.desktopNote") : localEngines ? t("comp.serverNote") : t("comp.browserNote");
  componentsCancelBtn.classList.toggle("hidden", !componentsBusy);
}

function showComponentsProgress(text, fraction) {
  componentsProgress.classList.remove("hidden");
  componentsProgressText.textContent = text;
  if (fraction === null || fraction === undefined) {
    componentsProgressBar.removeAttribute("value"); // indeterminate
  } else {
    componentsProgressBar.value = Math.max(0, Math.min(1, fraction));
  }
}

function onComponentsProgress(data) {
  if (!data) return;
  if (data.phase === "download") {
    const text = data.total
      ? t("comp.phase.download", { done: formatBytes(data.completed), total: formatBytes(data.total) })
      : t("comp.phase.downloadUnknown", { done: formatBytes(data.completed) });
    showComponentsProgress(text, data.total ? data.completed / data.total : null);
  } else if (data.phase === "pull") {
    const text = data.total
      ? t("comp.phase.pull", { done: formatBytes(data.completed), total: formatBytes(data.total) })
      : t("comp.phase.pullStatus", { status: data.status || "..." });
    showComponentsProgress(text, data.total ? data.completed / data.total : null);
  } else if (data.phase) {
    showComponentsProgress(t(`comp.phase.${data.phase}`), null);
  }
}

function cleanIpcError(error) {
  return String((error && error.message) || error)
    .replace(/^Error invoking remote method '[^']+': /, "")
    .replace(/^Error: /, "");
}

async function runComponentTask(task) {
  if (componentsBusy) return;
  componentsBusy = true;
  showComponentsProgress("", null);
  renderComponents();
  try {
    componentsState = await task();
    const glmReady = componentsState?.glm?.available;
    componentsProgressText.textContent = glmReady ? t("comp.done") : componentsState?.ollama?.running ? t("comp.ollamaReady") : "";
    componentsProgressBar.value = 1;
  } catch (error) {
    const message = cleanIpcError(error);
    componentsProgressText.textContent = /abort|cancel/i.test(message) ? t("comp.cancelled") : t("comp.failed", { error: message });
    componentsProgressBar.value = 0;
  } finally {
    componentsBusy = false;
    await probeLocalEngines();
    renderComponents();
  }
}

async function refreshComponents() {
  if (window.desktop) {
    try {
      componentsState = await window.desktop.getComponents();
    } catch {
      componentsState = null;
    }
  } else {
    await probeLocalEngines();
  }
  renderComponents();
}

function openComponentsModal() {
  if (!componentsModal) return;
  if (!componentsBusy) componentsProgress.classList.add("hidden");
  renderComponents();
  componentsModal.classList.remove("hidden");
  refreshComponents();
}

function closeComponentsModal() {
  componentsModal?.classList.add("hidden");
}

// Once, in the desktop app: offer GLM-OCR when it is not set up yet.
function maybeOfferComponents() {
  if (!window.desktop || !localEngines || localEngines.glm?.available) return;
  if (!uiProfile.configured || localStorage.getItem(COMPONENTS_OFFERED_KEY)) return;
  if (setupModal && !setupModal.classList.contains("hidden")) return;
  localStorage.setItem(COMPONENTS_OFFERED_KEY, "1");
  openComponentsModal();
}

if (window.desktop) {
  window.desktop.onProgress(onComponentsProgress);
}
document.getElementById("openComponentsBtn")?.addEventListener("click", () => {
  document.getElementById("settingsMenu")?.removeAttribute("open");
  openComponentsModal();
});
document.getElementById("manageEnginesBtn")?.addEventListener("click", openComponentsModal);
componentsCloseBtn?.addEventListener("click", closeComponentsModal);
componentsCancelBtn?.addEventListener("click", () => window.desktop?.cancel());
componentsModal?.addEventListener("click", (event) => {
  if (event.target === componentsModal) closeComponentsModal();
});

// The installed Tesseract behind the same small interface the browser worker has,
// so the existing variant and quality logic runs unchanged.
function createLocalTesseractWorker(language) {
  let psm = 4;
  return {
    local: true,
    async setParameters(params) {
      if (params && params.tessedit_pageseg_mode !== undefined) {
        psm = Number(params.tessedit_pageseg_mode) || psm;
      }
    },
    async recognize(canvas) {
      const data = await postJson("api/tesseract", { image: canvas.toDataURL("image/png"), lang: language, psm });
      return { data };
    },
    async terminate() {},
  };
}

// Crop for an engine: the unprocessed page with ignore areas painted out,
// enlarged when small so the engines get enough pixels per letter.
function buildEngineCrop(rect) {
  const canvas = buildRawOcrCanvas(rect);
  const scale = canvas.width < 1400 ? Math.min(3, 1800 / Math.max(1, canvas.width)) : 1;
  if (scale <= 1.05) {
    return { canvas, scale: 1 };
  }
  const big = document.createElement("canvas");
  big.width = Math.round(canvas.width * scale);
  big.height = Math.round(canvas.height * scale);
  const ctx = big.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(canvas, 0, 0, big.width, big.height);
  return { canvas: big, scale };
}

// GLM-OCR answers in light Markdown; keep the words exactly, drop the markup.
function cleanGlmLines(text) {
  return String(text || "")
    .replace(/\r/g, "")
    .split("\n")
    .filter((line) => !/^\s*```/.test(line))
    .map((line) => line.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\s+$/g, ""))
    .map((line) => {
      const heading = line.match(/^\s*(#{1,6})\s+(.*)$/);
      if (!heading) return line;
      return `${heading[1].length <= 2 ? "##" : "###"} ${heading[2]}`;
    })
    .filter((line) => line.trim().length > 0);
}

function bigramSet(text) {
  const s = ` ${String(text || "").toLowerCase().replace(/ſ/g, "s").replace(/\s+/g, " ").trim()} `;
  const grams = new Map();
  for (let i = 0; i < s.length - 1; i += 1) {
    const g = s.slice(i, i + 2);
    grams.set(g, (grams.get(g) || 0) + 1);
  }
  return { grams, size: Math.max(1, s.length - 1) };
}

function lineSimilarity(a, b) {
  let common = 0;
  a.grams.forEach((count, gram) => {
    common += Math.min(count, b.grams.get(gram) || 0);
  });
  return (2 * common) / (a.size + b.size);
}

// Match GLM-OCR's lines to Tesseract's line boxes in reading order (dynamic
// programming, as in Palmemordet's wpu-merge): similar lines become anchors,
// lines in between keep their order; an unmatched GLM line gets no box.
// Returns, per GLM line, { bbox, line (the Tesseract line), score } or null.
function alignLinesToBoxes(glmLines, tessLines) {
  const n = glmLines.length;
  const m = tessLines.length;
  const a = glmLines.map(bigramSet);
  const b = tessLines.map((line) => bigramSet(line.text));
  const score = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  const move = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
  for (let i = 1; i <= n; i += 1) move[i][0] = 1;
  for (let j = 1; j <= m; j += 1) move[0][j] = 2;
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      const sim = lineSimilarity(a[i - 1], b[j - 1]);
      const diag = score[i - 1][j - 1] + (sim >= 0.25 ? sim : -0.5);
      const up = score[i - 1][j];
      const left = score[i][j - 1];
      if (diag >= up && diag >= left) {
        score[i][j] = diag;
        move[i][j] = 0;
      } else if (up >= left) {
        score[i][j] = up;
        move[i][j] = 1;
      } else {
        score[i][j] = left;
        move[i][j] = 2;
      }
    }
  }
  const matches = new Array(n).fill(null);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (move[i][j] === 0) {
      const sim = lineSimilarity(a[i - 1], b[j - 1]);
      if (sim >= 0.25) {
        matches[i - 1] = { bbox: tessLines[j - 1].bbox, line: tessLines[j - 1], score: Math.round(sim * 1000) / 1000 };
      }
      i -= 1;
      j -= 1;
    } else if (move[i][j] === 1) {
      i -= 1;
    } else {
      j -= 1;
    }
  }
  return matches;
}

// Lines GLM-OCR read but Tesseract did not match lie between two placed lines
// of the same column: share that gap out in order.
function fillBoxGaps(boxes) {
  const out = [...boxes];
  let i = 0;
  while (i < out.length) {
    if (out[i]) {
      i += 1;
      continue;
    }
    let j = i;
    while (j < out.length && !out[j]) j += 1;
    const prev = out[i - 1];
    const next = out[j];
    const count = j - i;
    if (prev && next && next.y0 > prev.y1 && Math.abs(prev.x0 - next.x0) < (prev.x1 - prev.x0) * 0.5) {
      const step = (next.y0 - prev.y1) / count;
      for (let k = 0; k < count; k += 1) {
        out[i + k] = {
          x0: Math.min(prev.x0, next.x0),
          x1: Math.max(prev.x1, next.x1),
          y0: Math.round(prev.y1 + step * k),
          y1: Math.round(prev.y1 + step * (k + 1)),
          estimated: true,
        };
      }
    }
    i = j;
  }
  return out;
}

// GLM-OCR often returns a whole paragraph as one line (it reflows the text),
// while review goes printed line by printed line. Tesseract knows where the
// printed lines are, so GLM's words are matched to Tesseract's words in reading
// order (edit-distance alignment on words): each GLM word takes the printed line
// of the Tesseract word it matches, and a paragraph is cut where that line
// changes. The text stays exactly GLM's; only the line breaks come from Tesseract.
// Returns { lines: [{ kind, text }], split } with split = paragraphs that were cut.
function normalizeToken(token) {
  return String(token || "")
    .toLowerCase()
    .replace(/ſ/g, "s")
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

function splitParagraphsByTesseract(parsedLines, tessLines) {
  const glmTokens = [];
  parsedLines.forEach((parsed, lineIndex) => {
    const re = /\S+/g;
    let m;
    while ((m = re.exec(parsed.text))) {
      glmTokens.push({ lineIndex, start: m.index, end: m.index + m[0].length, norm: normalizeToken(m[0]) });
    }
  });
  const tessTokens = [];
  (tessLines || []).forEach((line, printedLine) => {
    String(line.text || "")
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => tessTokens.push({ printedLine, norm: normalizeToken(word) }));
  });
  const n = glmTokens.length;
  const m = tessTokens.length;
  if (!n || !m || n * m > 6000000) {
    return { lines: parsedLines, split: 0 };
  }

  const gramCache = new Map();
  const grams = (token) => {
    if (!gramCache.has(token)) gramCache.set(token, bigramSet(token));
    return gramCache.get(token);
  };
  const subCost = (a, b) => {
    if (a.norm === b.norm) return 0;
    if (!a.norm || !b.norm) return 0.8;
    return 1 - lineSimilarity(grams(a.norm), grams(b.norm));
  };
  const GAP = 0.7;
  const width = m + 1;
  const cost = new Float32Array((n + 1) * width);
  const move = new Uint8Array((n + 1) * width); // 0 diagonal, 1 skip GLM word, 2 skip Tesseract word
  for (let i = 1; i <= n; i += 1) {
    cost[i * width] = i * GAP;
    move[i * width] = 1;
  }
  for (let j = 1; j <= m; j += 1) {
    cost[j] = j * GAP;
    move[j] = 2;
  }
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      const diag = cost[(i - 1) * width + j - 1] + subCost(glmTokens[i - 1], tessTokens[j - 1]);
      const up = cost[(i - 1) * width + j] + GAP;
      const left = cost[i * width + j - 1] + GAP;
      const k = i * width + j;
      if (diag <= up && diag <= left) {
        cost[k] = diag;
        move[k] = 0;
      } else if (up <= left) {
        cost[k] = up;
        move[k] = 1;
      } else {
        cost[k] = left;
        move[k] = 2;
      }
    }
  }
  const printedLineOf = new Array(n).fill(-1);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    const step = move[i * width + j];
    if (step === 0) {
      printedLineOf[i - 1] = tessTokens[j - 1].printedLine;
      i -= 1;
      j -= 1;
    } else if (step === 1) {
      i -= 1;
    } else {
      j -= 1;
    }
  }
  // A GLM word Tesseract did not read stays on the line of its neighbour in the same paragraph.
  for (let k = 0; k < n; k += 1) {
    if (printedLineOf[k] < 0 && k > 0 && glmTokens[k - 1].lineIndex === glmTokens[k].lineIndex) {
      printedLineOf[k] = printedLineOf[k - 1];
    }
  }
  for (let k = n - 1; k >= 0; k -= 1) {
    if (printedLineOf[k] < 0 && k + 1 < n && glmTokens[k + 1].lineIndex === glmTokens[k].lineIndex) {
      printedLineOf[k] = printedLineOf[k + 1];
    }
  }

  const out = [];
  let split = 0;
  parsedLines.forEach((parsed, lineIndex) => {
    const tokens = [];
    glmTokens.forEach((token, k) => {
      if (token.lineIndex === lineIndex) tokens.push({ ...token, printedLine: printedLineOf[k] });
    });
    if (!tokens.length) {
      out.push(parsed);
      return;
    }
    let segmentStart = tokens[0];
    let pieces = 0;
    for (let k = 1; k <= tokens.length; k += 1) {
      const last = tokens[k - 1];
      const next = tokens[k];
      // Cut only forward to a later printed line, so a stray match cannot send text back up.
      if (!next || (last.printedLine >= 0 && next.printedLine > last.printedLine)) {
        out.push({ kind: pieces === 0 ? parsed.kind : "normal", text: parsed.text.slice(segmentStart.start, last.end) });
        pieces += 1;
        segmentStart = next;
      }
    }
    if (pieces > 1) split += 1;
  });
  return { lines: out, split };
}

async function extractWithGlm(lang) {
  const regions = sequenceRects.length
    ? sequenceRects.map((rect, index) => ({ rect, block: index }))
    : [{ rect: ocrRegion || null, block: null }];
  const positionLang = String(lang || "").split("+").filter((code) => localTesseractHas(code)).join("+");
  // A whole page needs Tesseract's own column finding (psm 3); a marked block is one column (psm 6).
  const psm = sequenceRects.length ? 6 : 3;
  const pending = [];
  const parts = [];
  const blockReports = [];
  let placed = 0;
  let paragraphsSplit = 0;
  for (let r = 0; r < regions.length; r += 1) {
    const { rect, block } = regions[r];
    setStatus(regions.length > 1 ? `GLM-OCR block ${r + 1}/${regions.length}...` : "GLM-OCR page...");
    const { canvas, scale } = buildEngineCrop(rect);
    const image = canvas.toDataURL("image/png");
    const glm = await postJson("api/glm", { image });
    let parsedLines = cleanGlmLines(glm.text).map((line) => parseLineKind(line));
    let matches = [];
    let boxes = [];
    let tessConfidence = 0;
    if (positionLang && parsedLines.length) {
      setStatus(`Placing lines with Tesseract ${r + 1}/${regions.length}...`);
      const tess = await postJson("api/tesseract", { image, lang: positionLang, psm });
      tessConfidence = tess.confidence || 0;
      const printed = splitParagraphsByTesseract(parsedLines, tess.lines || []);
      parsedLines = printed.lines;
      paragraphsSplit += printed.split;
      matches = alignLinesToBoxes(
        parsedLines.map((parsed) => parsed.text),
        tess.lines || []
      );
      boxes = fillBoxGaps(matches.map((match) => (match ? match.bbox : null)));
    }
    const offsetX = rect ? rect.x : 0;
    const offsetY = rect ? rect.y : 0;
    parsedLines.forEach((parsed, k) => {
      const box = boxes[k];
      if (box) placed += 1;
      // GLM-OCR's text is the reading the review starts from; the Tesseract line
      // that placed it is kept next to it with the match score.
      const match = matches[k];
      const recognition = match
        ? {
            tesseract: {
              text: String(match.line.text || ""),
              confidence: Number.isFinite(Number(match.line.confidence)) ? Number(match.line.confidence) : null,
              matchScore: match.score,
            },
          }
        : {};
      pending.push(
        createRecognizedLine(
          "glm-ocr",
          { text: parsed.text, confidence: null },
          {
            recognition,
            type: parsed.kind === "normal" ? classifyLineKindHeuristic(parsed.text) : parsed.kind,
            block,
            geometry: box
              ? {
                  estimated: Boolean(box.estimated),
                  bbox: {
                    x: Math.round(offsetX + box.x0 / scale),
                    y: Math.round(offsetY + box.y0 / scale),
                    w: Math.max(1, Math.round((box.x1 - box.x0) / scale)),
                    h: Math.max(1, Math.round((box.y1 - box.y0) / scale)),
                  },
                }
              : null,
          }
        )
      );
    });
    const blockText = parsedLines.map((parsed) => parsed.text).join("\n");
    parts.push(blockText);
    blockReports.push({
      index: r + 1,
      confidence: tessConfidence,
      chars: blockText.length,
      sanity: getSanityScore(blockText, lang),
      psm,
      mode: `glm ${glm.seconds ?? "?"} s`,
    });
    ocrProgress.value = (r + 1) / regions.length;
  }
  return {
    extractedText: parts.filter(Boolean).join("\n\n"),
    localPending: pending.length ? pending : null,
    blockReports,
    placed,
    paragraphsSplit,
    positioned: Boolean(positionLang),
  };
}

async function getOcrWorker(language, logger) {
  if (ocrWorker && ocrWorkerLang === language) {
    return ocrWorker;
  }

  if (ocrWorker) {
    await ocrWorker.terminate();
    ocrWorker = null;
    ocrWorkerLang = "";
  }

  // The installed Tesseract whenever it has the language, unless the browser
  // engine was chosen; tesseract.js (from the internet) only as the fallback.
  const useLocal = getSelectedEngine() !== "tesseract-browser" && localTesseractHas(language);
  if (!useLocal && !window.Tesseract) {
    throw new Error(`Tesseract with ${language} is not available on this computer, and Tesseract in the browser needs an internet connection.`);
  }
  ocrWorker = useLocal ? createLocalTesseractWorker(language) : await window.Tesseract.createWorker(language, 1, { logger });
  ocrWorkerLang = language;
  return ocrWorker;
}

function insertAtCursor(textToInsert) {
  const start = transcriptArea.selectionStart;
  const end = transcriptArea.selectionEnd;
  const value = transcriptArea.value;
  transcriptArea.value = value.slice(0, start) + textToInsert + value.slice(end);
  const caret = start + textToInsert.length;
  transcriptArea.selectionStart = caret;
  transcriptArea.selectionEnd = caret;
  transcriptArea.focus();
}

function addClipPreview(dataUrl) {
  const img = document.createElement("img");
  img.src = dataUrl;
  img.alt = `Clip ${clipCount}`;
  clipsContainer.prepend(img);
}

function getNaturalRectFromClients(startClient, endClient) {
  const imgRect = scanImage.getBoundingClientRect();
  if (!imgRect.width || !imgRect.height) {
    return null;
  }

  const x1 = clamp(Math.min(startClient.x, endClient.x), imgRect.left, imgRect.right);
  const y1 = clamp(Math.min(startClient.y, endClient.y), imgRect.top, imgRect.bottom);
  const x2 = clamp(Math.max(startClient.x, endClient.x), imgRect.left, imgRect.right);
  const y2 = clamp(Math.max(startClient.y, endClient.y), imgRect.top, imgRect.bottom);

  const width = x2 - x1;
  const height = y2 - y1;
  if (width < 8 || height < 8) {
    return null;
  }

  const scaleX = scanImage.naturalWidth / imgRect.width;
  const scaleY = scanImage.naturalHeight / imgRect.height;

  return {
    x: Math.round((x1 - imgRect.left) * scaleX),
    y: Math.round((y1 - imgRect.top) * scaleY),
    w: Math.round(width * scaleX),
    h: Math.round(height * scaleY),
  };
}

function drawDragRect(startClient, endClient) {
  const frameRect = imageFrame.getBoundingClientRect();
  const left = Math.min(startClient.x, endClient.x) - frameRect.left + imageFrame.scrollLeft;
  const top = Math.min(startClient.y, endClient.y) - frameRect.top + imageFrame.scrollTop;
  const width = Math.abs(endClient.x - startClient.x);
  const height = Math.abs(endClient.y - startClient.y);

  dragRect.classList.remove("hidden");
  dragRect.style.left = `${left}px`;
  dragRect.style.top = `${top}px`;
  dragRect.style.width = `${width}px`;
  dragRect.style.height = `${height}px`;
}

function clearDragRect() {
  dragRect.classList.add("hidden");
  dragRect.style.width = "0";
  dragRect.style.height = "0";
}

function naturalToOverlayRect(rect) {
  const imgRect = scanImage.getBoundingClientRect();
  const frameRect = imageFrame.getBoundingClientRect();
  // The zoom is animated with transform-origin top left, so the image's corner is
  // always where it ends up, but its measured size may still be mid-animation.
  // Take the scale from the target zoom instead, so boxes and the reading band
  // land on the right line at once.
  const scaleX = (zoomLevel * (scanImage.offsetWidth || scanImage.naturalWidth)) / scanImage.naturalWidth;
  const scaleY = (zoomLevel * (scanImage.offsetHeight || scanImage.naturalHeight)) / scanImage.naturalHeight;

  return {
    left: imgRect.left - frameRect.left + imageFrame.scrollLeft + rect.x * scaleX,
    top: imgRect.top - frameRect.top + imageFrame.scrollTop + rect.y * scaleY,
    width: rect.w * scaleX,
    height: rect.h * scaleY,
  };
}

function getActiveImageBounds() {
  return {
    maxX: scanImage.naturalWidth,
    maxY: scanImage.naturalHeight,
  };
}

function clampRectToImage(rect) {
  const bounds = getActiveImageBounds();
  const next = { ...rect };
  next.w = Math.max(8, Math.min(next.w, bounds.maxX));
  next.h = Math.max(8, Math.min(next.h, bounds.maxY));
  next.x = clamp(next.x, 0, Math.max(0, bounds.maxX - next.w));
  next.y = clamp(next.y, 0, Math.max(0, bounds.maxY - next.h));
  return next;
}

function setSelectedAnnotation(annotation) {
  if (!selectedAnnotation && !annotation) {
    return;
  }
  if (
    selectedAnnotation &&
    annotation &&
    selectedAnnotation.type === annotation.type &&
    selectedAnnotation.index === annotation.index
  ) {
    return;
  }
  selectedAnnotation = annotation;
  renderAnnotations();
}

function isSameAnnotation(a, b) {
  if (!a && !b) {
    return true;
  }
  if (!a || !b) {
    return false;
  }
  return a.type === b.type && a.index === b.index;
}

function updateActiveBlockIndicator() {
  if (!activeBlockIndicator) {
    return;
  }

  if (currentFocusAnnotation?.type === "sequence") {
    activeBlockIndicator.textContent = t("label.blockShort", { block: currentFocusAnnotation.index + 1, blocks: sequenceRects.length });
    return;
  }

  if (currentFocusAnnotation?.type === "region") {
    activeBlockIndicator.textContent = t("label.markedTextArea");
    return;
  }

  activeBlockIndicator.textContent = t("label.none");
}

function getRectForAnnotation(annotation) {
  if (!annotation) {
    return null;
  }
  if (annotation.type === "region") {
    return ocrRegion;
  }
  if (annotation.type === "sequence") {
    return sequenceRects[annotation.index] || null;
  }
  if (annotation.type === "exclude") {
    return excludeRects[annotation.index] || null;
  }
  if (annotation.type === "line") {
    // A line with its own position on the scan (from GLM-OCR + Tesseract or PAGE XML).
    return getLineBox(annotation.index);
  }
  return null;
}

function getLineBox(lineIndex) {
  if (lineIndex === null || lineIndex === undefined || lineIndex < 0) {
    return null;
  }
  const box = reviewLines[lineIndex]?.geometry?.bbox;
  if (!box || ![box.x, box.y, box.w, box.h].every(Number.isFinite) || box.w <= 0 || box.h <= 0) {
    return null;
  }
  return box;
}

function updateReadingGuide() {
  if (!readingGuide) {
    return;
  }

  const rect = getRectForAnnotation(currentFocusAnnotation);
  if (!rect || !scanImage.src || !scanImage.naturalWidth) {
    readingGuide.classList.add("hidden");
    return;
  }

  const overlay = naturalToOverlayRect(rect);
  let y = overlay.top + overlay.height / 2;
  let bandHeight = 24;
  if (currentFocusAnnotation?.type === "sequence" && currentFocusLineIndex !== null && currentFocusLineIndex >= 0) {
    const local = getLocalLineInfo(currentFocusLineIndex, currentFocusAnnotation.index);
    if (local && local.total > 0) {
      bandHeight = overlay.height / local.total;
      y = overlay.top + ((local.localIndex + 0.5) / local.total) * overlay.height;
    }
  }
  let bandLeft = overlay.left;
  let bandWidth = overlay.width;
  const lineBox = ["sequence", "region", "line"].includes(currentFocusAnnotation?.type) ? getLineBox(currentFocusLineIndex) : null;
  if (lineBox) {
    // Imported lines carry their own coordinates: the band covers the printed line itself.
    const lineOverlay = naturalToOverlayRect(lineBox);
    y = lineOverlay.top + lineOverlay.height / 2;
    bandHeight = lineOverlay.height;
    bandLeft = lineOverlay.left;
    bandWidth = lineOverlay.width;
  }
  bandHeight = Math.max(12, bandHeight);
  readingGuide.style.top = `${y - bandHeight / 2}px`;
  readingGuide.style.height = `${bandHeight}px`;
  readingGuide.style.left = `${bandLeft}px`;
  readingGuide.style.width = `${bandWidth}px`;
  const visibleLeft = Math.max(0, imageFrame.scrollLeft - bandLeft);
  readingGuide.style.setProperty("--guide-x", `${Math.min(visibleLeft, Math.max(0, bandWidth - 120))}px`);
  // The line number sits in the gutter left of the block so it never covers print;
  // it moves inside the band only when there is no gutter to use.
  readingGuide.classList.toggle("tag-inside", bandLeft < 72 || visibleLeft > 0);

  if (readingGuideLabel) {
    if (currentFocusAnnotation?.type === "sequence") {
      if (currentFocusLineIndex !== null && currentFocusLineIndex >= 0) {
        const local = getLocalLineInfo(currentFocusLineIndex, currentFocusAnnotation.index);
        if (local) {
          readingGuideLabel.textContent = t("label.blockMap", { block: currentFocusAnnotation.index + 1, blocks: sequenceRects.length, row: local.localIndex + 1, rows: local.total });
        } else {
          readingGuideLabel.textContent = t("label.blockMapShort", { block: currentFocusAnnotation.index + 1, blocks: sequenceRects.length });
        }
      } else {
        readingGuideLabel.textContent = t("label.blockMapShort", { block: currentFocusAnnotation.index + 1, blocks: sequenceRects.length });
      }
    } else if (currentFocusAnnotation?.type === "region") {
      readingGuideLabel.textContent = t("label.textArea");
    } else {
      readingGuideLabel.textContent = t("label.focus");
    }
  }
  if (readingGuideLineNo) {
    readingGuideLineNo.textContent =
      currentFocusLineIndex !== null && currentFocusLineIndex >= 0 ? t("label.lineN", { n: currentFocusLineIndex + 1 }) : "";
  }
  if (readingGuideArrow) {
    readingGuideArrow.textContent = "";
  }

  readingGuide.classList.remove("hidden");
}

function setFocusAnnotation(annotation) {
  if (isSameAnnotation(currentFocusAnnotation, annotation)) {
    return;
  }
  if (!annotation) {
    currentFocusLineIndex = null;
  }
  currentFocusAnnotation = annotation;
  updateActiveBlockIndicator();
  updateReadingGuide();
  renderAnnotations();
}

function getSelectedRectRef() {
  if (!selectedAnnotation) {
    return null;
  }

  if (selectedAnnotation.type === "exclude") {
    return excludeRects[selectedAnnotation.index] || null;
  }

  if (selectedAnnotation.type === "region") {
    return ocrRegion;
  }

  if (selectedAnnotation.type === "sequence") {
    return sequenceRects[selectedAnnotation.index] || null;
  }

  return null;
}

function updateSelectedRect(rect) {
  if (!selectedAnnotation) {
    return;
  }

  if (selectedAnnotation.type === "exclude") {
    if (excludeRects[selectedAnnotation.index]) {
      excludeRects[selectedAnnotation.index] = rect;
    }
    return;
  }

  if (selectedAnnotation.type === "region") {
    ocrRegion = rect;
    return;
  }

  if (selectedAnnotation.type === "sequence") {
    if (sequenceRects[selectedAnnotation.index]) {
      sequenceRects[selectedAnnotation.index] = rect;
    }
  }
}

function shiftSelectedAfterRemove(type, removedIndex) {
  if (!selectedAnnotation || selectedAnnotation.type !== type) {
    return;
  }
  if (selectedAnnotation.index === removedIndex) {
    selectedAnnotation = null;
    return;
  }
  if (selectedAnnotation.index > removedIndex) {
    selectedAnnotation = { ...selectedAnnotation, index: selectedAnnotation.index - 1 };
  }
}

function removeAnnotation(annotation, statusMessage) {
  if (!annotation) {
    return;
  }

  if (annotation.type === "exclude") {
    if (excludeRects[annotation.index]) {
      excludeRects.splice(annotation.index, 1);
      shiftSelectedAfterRemove("exclude", annotation.index);
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "exclude") {
      if (currentFocusAnnotation.index === annotation.index) {
        currentFocusAnnotation = null;
      } else if (currentFocusAnnotation.index > annotation.index) {
        currentFocusAnnotation = { ...currentFocusAnnotation, index: currentFocusAnnotation.index - 1 };
      }
    }
  } else if (annotation.type === "region") {
    ocrRegion = null;
    if (selectedAnnotation && selectedAnnotation.type === "region") {
      selectedAnnotation = null;
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "region") {
      currentFocusAnnotation = null;
    }
  } else if (annotation.type === "sequence") {
    if (sequenceRects[annotation.index]) {
      sequenceRects.splice(annotation.index, 1);
      shiftSelectedAfterRemove("sequence", annotation.index);
      // Lines keep pointing at the same block on the page; lines of the removed block have none.
      reviewLines.forEach((line) => {
        if (line.block === annotation.index) line.block = null;
        else if (line.block !== null && line.block > annotation.index) line.block -= 1;
      });
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "sequence") {
      if (currentFocusAnnotation.index === annotation.index) {
        currentFocusAnnotation = null;
      } else if (currentFocusAnnotation.index > annotation.index) {
        currentFocusAnnotation = { ...currentFocusAnnotation, index: currentFocusAnnotation.index - 1 };
      }
    }
  }

  updateActiveBlockIndicator();
  renderAnnotations();
  scheduleSave();
  if (statusMessage) {
    setStatus(statusMessage);
  }
}

function createDeleteButton(annotation, titleText) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "annotation-delete";
  button.title = titleText;
  button.setAttribute("aria-label", titleText);
  button.appendChild(svgIcon("x"));
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (annotation.type === "exclude") {
      removeAnnotation(annotation, "Ignore area removed.");
    } else if (annotation.type === "region") {
      removeAnnotation(annotation, "Text area removed.");
    } else if (annotation.type === "sequence") {
      removeAnnotation(annotation, "Text-order block removed.");
    }
  });
  return button;
}

function reorderSequenceRects(fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= sequenceRects.length || toIndex >= sequenceRects.length) {
    return;
  }

  const next = [...sequenceRects];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  // Lines keep pointing at the same block on the page.
  const order = sequenceRects.map((_, index) => index);
  order.splice(toIndex, 0, ...order.splice(fromIndex, 1));
  reviewLines.forEach((line) => {
    if (line.block !== null && line.block < order.length) line.block = order.indexOf(line.block);
  });
  sequenceRects = next;

  if (selectedAnnotation && selectedAnnotation.type === "sequence") {
    if (selectedAnnotation.index === fromIndex) {
      selectedAnnotation = { type: "sequence", index: toIndex };
    } else if (fromIndex < selectedAnnotation.index && toIndex >= selectedAnnotation.index) {
      selectedAnnotation = { type: "sequence", index: selectedAnnotation.index - 1 };
    } else if (fromIndex > selectedAnnotation.index && toIndex <= selectedAnnotation.index) {
      selectedAnnotation = { type: "sequence", index: selectedAnnotation.index + 1 };
    }
  }
}

function focusRectInSource(rect, options = {}) {
  if (!rect || !scanImage.src || !scanImage.naturalWidth) {
    return;
  }

  // Zoom only as far as the whole line (or block) still fits beside the line
  // tag, so the printed line can be read end to end. Enlarge small print up to
  // a readable height, but never past that fit; otherwise keep the user's zoom.
  // For lines the zoom fits the widest line on the page, so it stays the same
  // from line to line instead of jumping with each line's length.
  const widest = options.lineRect
    ? Math.max(rect.w, ...reviewLines.map((line) => line?.geometry?.bbox?.w || 0))
    : rect.w;
  const fitZoom = Math.max(0.1, (imageFrame.clientWidth - 96) / Math.max(1, widest));
  const lineHeight = options.lineRect ? options.lineRect.h : 0;
  let nextZoom = zoomLevel;
  if (zoomChosenByUser) {
    // keep the user's zoom
  } else if (rect.w * nextZoom > imageFrame.clientWidth - 96) {
    nextZoom = fitZoom;
  } else if (lineHeight && lineHeight * nextZoom < 18) {
    nextZoom = Math.min(fitZoom, 18 / lineHeight, 4);
  }
  nextZoom = clamp(Math.round(nextZoom * 100) / 100, 0.1, 4);
  if (Math.abs(nextZoom - zoomLevel) > 0.01) {
    zoomLevel = nextZoom;
    applyZoom();
  }

  const scaledWidth = rect.w * zoomLevel;
  const targetX =
    scaledWidth > imageFrame.clientWidth - 48
      ? rect.x * zoomLevel - 80
      : rect.x * zoomLevel + scaledWidth / 2 - imageFrame.clientWidth / 2;
  let targetY;
  if (options.lineRect) {
    targetY = (options.lineRect.y + options.lineRect.h / 2) * zoomLevel - imageFrame.clientHeight / 2;
  } else if (
    typeof options.localLineIndex === "number" &&
    typeof options.localTotalLines === "number" &&
    options.localTotalLines > 0
  ) {
    const normalized = (options.localLineIndex + 0.5) / options.localTotalLines;
    targetY = rect.y * zoomLevel + rect.h * zoomLevel * normalized - imageFrame.clientHeight / 2;
  } else {
    targetY = rect.y * zoomLevel + (rect.h * zoomLevel) / 2 - imageFrame.clientHeight / 2;
  }

  imageFrame.scrollTo({
    left: Math.max(0, targetX),
    top: Math.max(0, targetY),
    behavior: "smooth",
  });
}

function getCurrentCaretLineIndex(textarea) {
  const value = textarea.value || "";
  const position = textarea.selectionStart || 0;
  if (!value.length) {
    return 0;
  }
  const before = value.slice(0, position);
  return before.split(/\r?\n/).length - 1;
}

function followTypingFocus(lineIndex, totalLinesOverride = null) {
  if (!autoFollowToggle.checked) {
    return;
  }
  currentFocusLineIndex = Math.max(0, lineIndex);

  if (sequenceRects.length > 0) {
    const totalLines = Math.max(1, totalLinesOverride ?? splitLines(transcriptArea.value).length);
    const idx = getMappedBlockIndex(lineIndex, totalLines);
    if (idx === null) {
      focusLineBox(lineIndex);
      return;
    }
    const local = getLocalLineInfo(lineIndex, idx);
    const lineBox = getLineBox(lineIndex);
    focusRectInSource(
      sequenceRects[idx],
      lineBox ? { lineRect: lineBox } : local ? { localLineIndex: local.localIndex, localTotalLines: local.total } : {}
    );
    setSelectedAnnotation({ type: "sequence", index: idx });
    setFocusAnnotation({ type: "sequence", index: idx });
    return;
  }

  if (getLineBox(lineIndex)) {
    focusLineBox(lineIndex);
    return;
  }

  if (ocrRegion) {
    focusRectInSource(ocrRegion);
    setSelectedAnnotation({ type: "region", index: 0 });
    setFocusAnnotation({ type: "region", index: 0 });
    return;
  }

  setFocusAnnotation(null);
}

// Follow a line that knows its own place on the scan, with or without blocks.
function focusLineBox(lineIndex) {
  const lineBox = getLineBox(lineIndex);
  if (!lineBox) {
    setFocusAnnotation(null);
    return;
  }
  focusRectInSource(lineBox, { lineRect: lineBox });
  setFocusAnnotation({ type: "line", index: lineIndex });
}

function renderBlockList() {
  if (!blockList || !blockCount) {
    return;
  }

  blockCount.textContent = String(sequenceRects.length);
  blockList.innerHTML = "";

  if (!sequenceRects.length) {
    const empty = document.createElement("div");
    empty.className = "block-empty";
    empty.textContent = t("label.blockNone");
    blockList.appendChild(empty);
    return;
  }

  sequenceRects.forEach((_, index) => {
    const cube = document.createElement("div");
    cube.className = "block-cube";
    const palette = getSequencePalette(index);
    cube.style.setProperty("--seq-border", palette.border);
    cube.style.setProperty("--seq-fill", palette.fill);
    cube.style.setProperty("--seq-label", palette.label);
    cube.draggable = true;
    if (selectedAnnotation && selectedAnnotation.type === "sequence" && selectedAnnotation.index === index) {
      cube.classList.add("active");
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "sequence" && currentFocusAnnotation.index === index) {
      cube.classList.add("focused");
    }

    cube.addEventListener("dragstart", () => {
      draggingBlockIndex = index;
    });
    cube.addEventListener("dragover", (event) => {
      event.preventDefault();
    });
    cube.addEventListener("drop", (event) => {
      event.preventDefault();
      if (draggingBlockIndex === null) {
        return;
      }
      reorderSequenceRects(draggingBlockIndex, index);
      draggingBlockIndex = null;
      renderAnnotations();
      scheduleSave();
      setStatus("Text block order updated.");
    });
    cube.addEventListener("dragend", () => {
      draggingBlockIndex = null;
    });
    cube.addEventListener("click", () => {
      setSelectedAnnotation({ type: "sequence", index });
      setFocusAnnotation({ type: "sequence", index });
      focusRectInSource(sequenceRects[index]);
    });

    const num = document.createElement("div");
    num.className = "block-cube-num";
    num.textContent = String(index + 1);

    const info = document.createElement("div");
    info.className = "block-cube-info";
    const name = document.createElement("span");
    name.className = "block-cube-name";
    name.textContent = t("label.blockN", { n: index + 1 });
    info.appendChild(name);
    const blockTypeface = getBlockTypeface(index);
    if (blockTypeface === "blackletter" || blockTypeface === "antiqua") {
      const typefaceTag = document.createElement("span");
      typefaceTag.className = "block-cube-typeface";
      typefaceTag.textContent = t(`typeface.short.${blockTypeface}`);
      info.appendChild(typefaceTag);
    }
    const editedCount = getBlockEditedCount(index);
    if (editedCount > 0) {
      const editedBadge = document.createElement("span");
      editedBadge.className = "block-cube-edited";
      editedBadge.textContent = t("label.editedLines", { count: editedCount });
      info.appendChild(editedBadge);
    }

    const actions = document.createElement("div");
    actions.className = "block-cube-actions";

    const up = document.createElement("button");
    up.type = "button";
    up.appendChild(svgIcon("up"));
    up.title = t("btn.moveUp");
    up.setAttribute("aria-label", up.title);
    up.addEventListener("click", (event) => {
      event.stopPropagation();
      reorderSequenceRects(index, Math.max(0, index - 1));
      renderAnnotations();
      scheduleSave();
    });

    const down = document.createElement("button");
    down.type = "button";
    down.appendChild(svgIcon("down"));
    down.title = t("btn.moveDown");
    down.setAttribute("aria-label", down.title);
    down.addEventListener("click", (event) => {
      event.stopPropagation();
      reorderSequenceRects(index, Math.min(sequenceRects.length - 1, index + 1));
      renderAnnotations();
      scheduleSave();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.appendChild(svgIcon("x"));
    del.className = "del";
    del.title = t("btn.deleteBlock");
    del.setAttribute("aria-label", del.title);
    del.addEventListener("click", (event) => {
      event.stopPropagation();
      removeAnnotation({ type: "sequence", index }, "Text-order block removed.");
    });

    const move = document.createElement("div");
    move.className = "btn-pair";
    move.append(up, down);
    actions.append(move, del);

    cube.append(num, info, actions);
    blockList.appendChild(cube);
  });
}

function renderIgnoreList() {
  if (!ignoreList || !ignoreCount) {
    return;
  }

  ignoreCount.textContent = String(excludeRects.length);
  ignoreList.innerHTML = "";

  if (!excludeRects.length) {
    const empty = document.createElement("div");
    empty.className = "block-empty";
    empty.textContent = t("label.ignoreNone");
    ignoreList.appendChild(empty);
    return;
  }

  excludeRects.forEach((rect, index) => {
    const cube = document.createElement("div");
    cube.className = "ignore-cube";
    if (selectedAnnotation && selectedAnnotation.type === "exclude" && selectedAnnotation.index === index) {
      cube.classList.add("active");
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "exclude" && currentFocusAnnotation.index === index) {
      cube.classList.add("focused");
    }

    cube.addEventListener("click", () => {
      setSelectedAnnotation({ type: "exclude", index });
      setFocusAnnotation({ type: "exclude", index });
      focusRectInSource(rect);
    });

    const num = document.createElement("div");
    num.className = "ignore-cube-num";
    num.textContent = String(index + 1);

    const info = document.createElement("div");
    info.className = "block-cube-info";
    const name = document.createElement("span");
    name.className = "block-cube-name";
    name.textContent = t("label.ignoreN", { n: index + 1 });
    info.appendChild(name);

    const actions = document.createElement("div");
    actions.className = "block-cube-actions";

    const del = document.createElement("button");
    del.type = "button";
    del.appendChild(svgIcon("x"));
    del.className = "del";
    del.title = t("btn.deleteIgnore");
    del.setAttribute("aria-label", del.title);
    del.addEventListener("click", (event) => {
      event.stopPropagation();
      removeAnnotation({ type: "exclude", index }, "Ignore area removed.");
    });

    actions.appendChild(del);
    cube.append(num, info, actions);
    ignoreList.appendChild(cube);
  });
}

function startAnnotationDrag(event, mode, annotation) {
  if (activeTool !== "none") {
    setActiveTool("none");
  }

  event.preventDefault();
  event.stopPropagation();
  setSelectedAnnotation(annotation);

  const targetRect = getSelectedRectRef();
  if (!targetRect) {
    return;
  }

  const imgRect = scanImage.getBoundingClientRect();
  const scaleX = scanImage.naturalWidth / imgRect.width;
  const scaleY = scanImage.naturalHeight / imgRect.height;

  annotationDrag = {
    mode,
    pointerId: event.pointerId,
    startClientX: event.clientX,
    startClientY: event.clientY,
    startRect: { ...targetRect },
    scaleX,
    scaleY,
  };
}

function renderAnnotations() {
  annotationLayer.innerHTML = "";
  if (!scanImage.src || !scanImage.naturalWidth) {
    if (readingGuide) {
      readingGuide.classList.add("hidden");
    }
    renderBlockList();
    renderIgnoreList();
    return;
  }

  excludeRects.forEach((rect, index) => {
    const box = document.createElement("div");
    box.className = "annotation-box exclude";
    box.dataset.annotationType = "exclude";
    box.dataset.annotationIndex = String(index);
    if (selectedAnnotation && selectedAnnotation.type === "exclude" && selectedAnnotation.index === index) {
      box.classList.add("selected");
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "exclude" && currentFocusAnnotation.index === index) {
      box.classList.add("focused");
    }
    const overlay = naturalToOverlayRect(rect);
    box.style.left = `${overlay.left}px`;
    box.style.top = `${overlay.top}px`;
    box.style.width = `${overlay.width}px`;
    box.style.height = `${overlay.height}px`;

    box.addEventListener("pointerdown", (event) => {
      startAnnotationDrag(event, "move", { type: "exclude", index });
    });
    box.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      removeAnnotation({ type: "exclude", index }, "Ignore area removed.");
    });

    const resize = document.createElement("div");
    resize.className = "annotation-resize";
    resize.addEventListener("pointerdown", (event) => {
      startAnnotationDrag(event, "resize", { type: "exclude", index });
    });
    box.appendChild(resize);
    box.appendChild(createDeleteButton({ type: "exclude", index }, t("btn.deleteIgnore")));

    annotationLayer.appendChild(box);
  });

  if (ocrRegion) {
    const box = document.createElement("div");
    box.className = "annotation-box region";
    if (selectedAnnotation && selectedAnnotation.type === "region") {
      box.classList.add("selected");
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "region") {
      box.classList.add("focused");
    }
    const overlay = naturalToOverlayRect(ocrRegion);
    box.style.left = `${overlay.left}px`;
    box.style.top = `${overlay.top}px`;
    box.style.width = `${overlay.width}px`;
    box.style.height = `${overlay.height}px`;

    box.addEventListener("pointerdown", (event) => {
      startAnnotationDrag(event, "move", { type: "region", index: 0 });
    });
    box.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      removeAnnotation({ type: "region", index: 0 }, "Text area removed.");
    });

    const resize = document.createElement("div");
    resize.className = "annotation-resize";
    resize.addEventListener("pointerdown", (event) => {
      startAnnotationDrag(event, "resize", { type: "region", index: 0 });
    });
    box.appendChild(resize);
    box.appendChild(createDeleteButton({ type: "region", index: 0 }, t("btn.clearRegion")));

    annotationLayer.appendChild(box);
  }

  sequenceRects.forEach((rect, index) => {
    const box = document.createElement("div");
    box.className = "annotation-box sequence";
    const palette = getSequencePalette(index);
    box.style.setProperty("--seq-border", palette.border);
    box.style.setProperty("--seq-fill", palette.fill);
    box.style.setProperty("--seq-label", palette.label);
    if (selectedAnnotation && selectedAnnotation.type === "sequence" && selectedAnnotation.index === index) {
      box.classList.add("selected");
    }
    if (currentFocusAnnotation && currentFocusAnnotation.type === "sequence" && currentFocusAnnotation.index === index) {
      box.classList.add("focused");
    }

    const overlay = naturalToOverlayRect(rect);
    box.style.left = `${overlay.left}px`;
    box.style.top = `${overlay.top}px`;
    box.style.width = `${overlay.width}px`;
    box.style.height = `${overlay.height}px`;

    const label = document.createElement("div");
    label.className = "annotation-seq-label";
    const blockLines = reviewLines.filter((line) => line.block === index);
    if (lineModeActive && blockLines.length) {
      const approved = blockLines.filter((line) => line.review.status === "ok").length;
      label.textContent = `${index + 1} · ${approved}/${blockLines.length}`;
      label.title = t("label.reviewProgress", { done: approved, total: blockLines.length });
    } else {
      label.textContent = String(index + 1);
    }
    box.appendChild(label);

    box.addEventListener("pointerdown", (event) => {
      startAnnotationDrag(event, "move", { type: "sequence", index });
    });
    box.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      removeAnnotation({ type: "sequence", index }, "Text-order block removed.");
    });

    const resize = document.createElement("div");
    resize.className = "annotation-resize";
    resize.addEventListener("pointerdown", (event) => {
      startAnnotationDrag(event, "resize", { type: "sequence", index });
    });
    box.appendChild(resize);
    box.appendChild(createDeleteButton({ type: "sequence", index }, t("btn.deleteBlock")));

    annotationLayer.appendChild(box);
  });

  updateReadingGuide();
  renderBlockList();
  renderIgnoreList();
  updateGuideUI();
}

function refreshToolLabels() {
  const tools = [
    [toggleSnipBtn, "snip", "btn.snipTool", "btn.snipOn"],
    [toggleExcludeBtn, "exclude", "btn.ignoreArea", "btn.ignoreOn"],
    [toggleRegionBtn, "region", "btn.markWorkArea", "btn.workAreaOn"],
    [toggleSequenceBtn, "sequence", "btn.textOrderMode", "btn.textOrderOn"],
  ];
  tools.forEach(([button, tool, offKey, onKey]) => {
    if (!button) {
      return;
    }
    const on = activeTool === tool;
    button.textContent = t(on ? onKey : offKey);
    button.classList.toggle("is-on", on);
    button.setAttribute("aria-pressed", String(on));
  });
}

function setActiveStep(step) {
  activeStep = clamp(Number(step) || 1, 1, 5);
  document.body.dataset.step = String(activeStep);
  const reached = getAutoGuidedStep();
  stepTabs.forEach((tab) => {
    const tabStep = Number(tab.dataset.stepTab);
    const selected = tabStep === activeStep;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    tab.classList.toggle("is-done", tabStep < reached);
  });
  stepPanels.forEach((panel) => {
    panel.hidden = Number(panel.dataset.stepPanel) !== activeStep;
  });
  updateGuideUI();
  if (activeTool !== "none" && activeStep !== 2 && !(activeStep === 1 && activeTool === "snip")) {
    setActiveTool("none");
  }
  if (activeStep === 3 && scanImage.src && !typefaceDetectionPromise && blocksNeedTypefaceDetection()) {
    detectTypeface();
  }
  updateTypefaceUI();
}

function setActiveTool(nextTool) {
  activeTool = activeTool === nextTool ? "none" : nextTool;

  imageFrame.classList.toggle("draw-on", activeTool !== "none");
  refreshToolLabels();

  if (activeTool === "none") {
    setStatus("Draw mode disabled.");
  } else if (activeTool === "exclude") {
    setStatus("Ignore Area enabled. These red masks are always ignored by OCR.");
  } else if (activeTool === "region") {
    setStatus("Mark Work Area enabled. Drag the area you want OCR to read.");
  } else if (activeTool === "sequence") {
    setStatus("Text Order mode enabled. Mark green blocks in reading order. Ignore Areas still win on overlap.");
  } else if (activeTool === "snip") {
    setStatus("Snip mode enabled. Drag to insert image clips into transcript.");
  }
}

function applySnip(naturalRect) {
  const canvas = buildProcessedCanvas();
  const clipCanvas = document.createElement("canvas");
  clipCanvas.width = naturalRect.w;
  clipCanvas.height = naturalRect.h;
  const context = clipCanvas.getContext("2d");
  context.drawImage(
    canvas,
    naturalRect.x,
    naturalRect.y,
    naturalRect.w,
    naturalRect.h,
    0,
    0,
    clipCanvas.width,
    clipCanvas.height
  );

  const dataUrl = clipCanvas.toDataURL("image/png");
  clipCount += 1;
  insertAtCursor(`\n![Clip ${clipCount}](${dataUrl})\n`);
  addClipPreview(dataUrl);
  scheduleSave();
  setStatus(`Clip ${clipCount} inserted into transcript.`);
}

function resetImageTools() {
  invertToggle.checked = false;
  grayscaleToggle.checked = false;
  brightnessRange.value = "100";
  contrastRange.value = "100";
  thresholdRange.value = "0";
  applyImageFilters();
  scheduleSave();
  setStatus("Image enhancement controls reset.");
}

function hasTextForCurrentImage() {
  return Boolean(transcriptArea.value.trim() || reviewLines.length || pendingLineModeInit);
}

// Text, line positions, approvals and the text's source belong to one image.
function clearTextForNewImage() {
  if (lineModeActive) {
    lineModeActive = false;
    closeLineMode();
  }
  transcriptArea.value = "";
  reviewLines = [];
  currentLineIndex = 0;
  pendingLineModeInit = null;
  textSource = null;
  renderTextSourceNote();
  ocrRunReport = null;
  setOcrReport(null);
  clipsContainer.innerHTML = "";
  clipCount = 0;
  updateReviewProgress();
}

imageInput.addEventListener("change", async () => {
  const file = imageInput.files?.[0];
  if (!file) {
    return;
  }
  if (hasTextForCurrentImage() && !window.confirm(t("confirm.newImage"))) {
    imageInput.value = "";
    setStatus(t("status.newImageCancelled"));
    return;
  }

  try {
    let imageSrc;
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      setStatus("Rendering first PDF page...");
      imageSrc = await renderPdfFirstPage(file);
      currentImageName = `${file.name} (page 1)`;
    } else {
      imageSrc = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("Failed to read image file."));
        reader.readAsDataURL(file);
      });
      currentImageName = file.name;
    }

    sourceOriginalSrc = null;
    sourceBaseAngle = 0;
    deskewAngle = 0;
    updateDeskewControls();
    await new Promise((resolve) => {
      scanImage.addEventListener("load", resolve, { once: true });
      scanImage.addEventListener("error", resolve, { once: true });
      scanImage.src = imageSrc;
    });
    scanImage.style.display = "block";
    placeholderText.style.display = "none";
    typefaceState = null;
    updateTypefaceUI();
    clearTextForNewImage();
    zoomChosenByUser = false;

    excludeRects = [];
    ocrRegion = null;
    sequenceRects = [];
    selectedAnnotation = null;
    currentFocusAnnotation = null;
    activeTool = "none";

    zoomLevel = 1;
    applyImageFilters();
    applyZoom();
    ocrProgress.value = 0;
    renderAnnotations();
    setActiveTool("none");

    if (autoDeskewToggle.checked) {
      await straightenSource();
    }

    const selectedDocLanguage = await askDocumentLanguage(
      isFrakturLanguage(ocrLangSelect.value) ? "swe" : ocrLangSelect.value || "eng+swe"
    );
    ocrLangSelect.value = selectedDocLanguage;
    setStatus(`Loaded source: ${currentImageName}. OCR language: ${selectedDocLanguage}`);
    setActiveStep(2);
    scheduleSave();
    // Classify the typeface in the background; it preselects the OCR language.
    typefaceState = { detected: "unknown", choice: "auto", subclass: "", baseLanguage: selectedDocLanguage, samples: [] };
    detectTypeface();
  } catch (error) {
    setStatus(`Failed to load file: ${error.message}`);
  }
});

scanImage.addEventListener("load", () => {
  applyImageFilters();
  applyZoom();
  renderAnnotations();
});

scanImage.addEventListener("dragstart", (event) => {
  event.preventDefault();
});

toggleSnipBtn.addEventListener("click", () => {
  if (!scanImage.src) {
    setStatus("Load an image or PDF first.");
    return;
  }
  setActiveTool("snip");
});

toggleExcludeBtn.addEventListener("click", () => {
  if (!scanImage.src) {
    setStatus("Load an image or PDF first.");
    return;
  }
  setActiveTool("exclude");
});

clearExcludeBtn.addEventListener("click", () => {
  excludeRects = [];
  if (selectedAnnotation && selectedAnnotation.type === "exclude") {
    selectedAnnotation = null;
  }
  renderAnnotations();
  scheduleSave();
  setStatus("All exclusion boxes removed.");
});

undoExcludeBtn.addEventListener("click", () => {
  if (!excludeRects.length) {
    setStatus("No ignore areas to undo.");
    return;
  }
  excludeRects.pop();
  if (selectedAnnotation && selectedAnnotation.type === "exclude" && selectedAnnotation.index >= excludeRects.length) {
    selectedAnnotation = null;
  }
  renderAnnotations();
  scheduleSave();
  setStatus("Last ignore area removed.");
});

toggleRegionBtn.addEventListener("click", () => {
  if (!scanImage.src) {
    setStatus("Load an image or PDF first.");
    return;
  }
  setActiveTool("region");
});

clearRegionBtn.addEventListener("click", () => {
  ocrRegion = null;
  if (selectedAnnotation && selectedAnnotation.type === "region") {
    selectedAnnotation = null;
  }
  if (currentFocusAnnotation && currentFocusAnnotation.type === "region") {
    currentFocusAnnotation = null;
    updateActiveBlockIndicator();
    updateReadingGuide();
  }
  renderAnnotations();
  scheduleSave();
  setStatus("OCR region cleared.");
});

toggleSequenceBtn.addEventListener("click", () => {
  if (!scanImage.src) {
    setStatus("Load an image or PDF first.");
    return;
  }
  setActiveTool("sequence");
});

clearSequenceBtn.addEventListener("click", () => {
  sequenceRects = [];
  if (selectedAnnotation && selectedAnnotation.type === "sequence") {
    selectedAnnotation = null;
  }
  if (currentFocusAnnotation && currentFocusAnnotation.type === "sequence") {
    currentFocusAnnotation = null;
    updateActiveBlockIndicator();
    updateReadingGuide();
  }
  renderAnnotations();
  scheduleSave();
  setStatus("Text order map cleared.");
});

imageFrame.addEventListener("pointerdown", (event) => {
  if (!scanImage.src) {
    return;
  }

  if (activeTool === "none") {
    if (selectedAnnotation) {
      selectedAnnotation = null;
      renderAnnotations();
    }
    return;
  }

  event.preventDefault();
  dragState = { startX: event.clientX, startY: event.clientY, pointerId: event.pointerId };
  imageFrame.setPointerCapture(event.pointerId);
  drawDragRect({ x: dragState.startX, y: dragState.startY }, { x: event.clientX, y: event.clientY });
});

imageFrame.addEventListener("pointermove", (event) => {
  if (!dragState || activeTool === "none" || event.pointerId !== dragState.pointerId) {
    return;
  }
  event.preventDefault();
  drawDragRect({ x: dragState.startX, y: dragState.startY }, { x: event.clientX, y: event.clientY });
});

imageFrame.addEventListener("pointerup", (event) => {
  if (!dragState || activeTool === "none" || event.pointerId !== dragState.pointerId) {
    return;
  }
  event.preventDefault();

  const rect = getNaturalRectFromClients(
    { x: dragState.startX, y: dragState.startY },
    { x: event.clientX, y: event.clientY }
  );

  if (!rect) {
    setStatus("Selected area too small.");
  } else if (activeTool === "snip") {
    applySnip(rect);
  } else if (activeTool === "exclude") {
    excludeRects.push(rect);
    setSelectedAnnotation({ type: "exclude", index: excludeRects.length - 1 });
    renderAnnotations();
    scheduleSave();
    setStatus(`Added exclusion area (${excludeRects.length}).`);
  } else if (activeTool === "region") {
    ocrRegion = rect;
    setSelectedAnnotation({ type: "region", index: 0 });
    renderAnnotations();
    scheduleSave();
    setActiveTool("none");
    setStatus("OCR region set.");
  } else if (activeTool === "sequence") {
    sequenceRects.push(rect);
    setSelectedAnnotation({ type: "sequence", index: sequenceRects.length - 1 });
    renderAnnotations();
    scheduleSave();
    setStatus(`Added text block ${sequenceRects.length}.`);
  }

  dragState = null;
  clearDragRect();
  if (imageFrame.hasPointerCapture(event.pointerId)) {
    imageFrame.releasePointerCapture(event.pointerId);
  }
});

imageFrame.addEventListener("pointercancel", (event) => {
  if (!dragState || event.pointerId !== dragState.pointerId) {
    return;
  }
  dragState = null;
  clearDragRect();
  if (imageFrame.hasPointerCapture(event.pointerId)) {
    imageFrame.releasePointerCapture(event.pointerId);
  }
});

window.addEventListener("pointermove", (event) => {
  if (!annotationDrag || !selectedAnnotation || event.pointerId !== annotationDrag.pointerId) {
    return;
  }
  event.preventDefault();

  const deltaX = (event.clientX - annotationDrag.startClientX) * annotationDrag.scaleX;
  const deltaY = (event.clientY - annotationDrag.startClientY) * annotationDrag.scaleY;
  let nextRect = { ...annotationDrag.startRect };

  if (annotationDrag.mode === "move") {
    nextRect.x = Math.round(annotationDrag.startRect.x + deltaX);
    nextRect.y = Math.round(annotationDrag.startRect.y + deltaY);
  } else {
    nextRect.w = Math.round(annotationDrag.startRect.w + deltaX);
    nextRect.h = Math.round(annotationDrag.startRect.h + deltaY);
  }

  nextRect = clampRectToImage(nextRect);
  updateSelectedRect(nextRect);
  renderAnnotations();
});

window.addEventListener("pointerup", () => {
  if (!annotationDrag) {
    return;
  }
  annotationDrag = null;
  scheduleSave();
});

imageFrame.addEventListener("scroll", renderAnnotations);
window.addEventListener("resize", renderAnnotations);

[invertToggle, grayscaleToggle, brightnessRange, contrastRange, thresholdRange].forEach((input) => {
  input.addEventListener("input", () => {
    applyImageFilters();
    scheduleSave();
  });
});

deskewAngleRange.addEventListener("input", () => {
  const preview = Number(deskewAngleRange.value) || 0;
  deskewAngleLabel.textContent = `${preview.toFixed(1)}°`;
  // Live preview while dragging; the real rotation happens on release.
  scanImage.style.rotate = `${preview - deskewAngle}deg`;
});

deskewAngleRange.addEventListener("change", async () => {
  scanImage.style.rotate = "";
  if (!scanImage.src) {
    updateDeskewControls();
    return;
  }
  await applySourceRotation(Number(deskewAngleRange.value) || 0);
  setStatus(Math.abs(deskewAngle) < 0.05 ? "Rotation reset." : `Page straightened by ${deskewAngle.toFixed(1)}°.`);
});

autoStraightenBtn.addEventListener("click", async () => {
  if (!scanImage.src) {
    setStatus("Load an image first before straighten detection.");
    return;
  }
  await straightenSource();
});

resetEnhanceBtn.addEventListener("click", resetImageTools);

// Zoom in steps of a quarter, so it moves as fast from 20 % as from 200 %.
function setZoom(next) {
  zoomChosenByUser = true;
  zoomLevel = clamp(Math.round(next * 100) / 100, 0.1, 4);
  applyZoom();
  scheduleSave();
}

function fitZoomToWidth() {
  if (!scanImage.naturalWidth) return;
  setZoom((imageFrame.clientWidth - 24) / scanImage.naturalWidth);
}

zoomInBtn.addEventListener("click", () => setZoom(zoomLevel * 1.25));
zoomOutBtn.addEventListener("click", () => setZoom(zoomLevel / 1.25));
// The middle button shows the zoom and fits the whole page width.
resetZoomBtn.addEventListener("click", fitZoomToWidth);
// Ctrl + mouse wheel zooms the scan, as in most image viewers.
imageFrame.addEventListener(
  "wheel",
  (event) => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    setZoom(zoomLevel * (event.deltaY < 0 ? 1.1 : 1 / 1.1));
  },
  { passive: false }
);

runOcrBtn.addEventListener("click", async () => {
  if (!scanImage.src) {
    setStatus("Please upload an image or PDF first.");
    return;
  }

  const engine = getSelectedEngine();
  if (engine === "tesseract-browser" && !window.Tesseract) {
    setStatus("OCR library not available.");
    return;
  }

  runOcrBtn.disabled = true;
  if (sequenceRects.length > 0 && excludeRects.length > 0) {
    setStatus("Starting OCR with text-order blocks and ignore masks (ignore masks override overlaps).");
  } else {
    setStatus("Starting OCR...");
  }
  ocrProgress.value = 0;

  try {
    if (typefaceDetectionPromise) {
      setStatus(t("typeface.waiting"));
      await typefaceDetectionPromise;
    }
    const language = ocrLangSelect.value || "eng+swe";
    const psmMode = psmSelect.value || "4";
    // Fraktur models must not be swapped for roman-only profiles by the
    // sanity and quality retries below.
    const frakturLanguage = isFrakturLanguage(language);

    const logger = (message) => {
      if (message.status === "recognizing text" && typeof message.progress === "number") {
        ocrProgress.value = message.progress;
        setStatus(`OCR in progress: ${Math.round(message.progress * 100)}%`);
      } else if (message.status) {
        setStatus(message.status);
      }
    };

    const extractWithLanguage = async (lang) => {
      const localWorker = await getOcrWorker(lang, logger);
      let extractedText = "";
      let localPending = null;
      const blockReports = [];

      if (sequenceRects.length > 0) {
        const parts = [];
        const mappedLines = [];
        for (let i = 0; i < sequenceRects.length; i += 1) {
          setStatus(`OCR block ${i + 1}/${sequenceRects.length}...`);
          const resultPack = await recognizeWithFallback(localWorker, sequenceRects[i], Number(psmMode), lang);
          const result = resultPack.result;
          const part = (result?.data?.text || "").trim();
          blockReports.push({
            index: i + 1,
            confidence: resultPack.best?.confidence || 0,
            chars: part.length,
            sanity: getSanityScore(part, lang),
            psm: resultPack.best?.psm ?? Number(psmMode),
            mode: resultPack.best?.mode || (autoPrepToggle.checked ? "prep" : "raw"),
          });
          if (part) {
            parts.push(part);
            mappedLines.push(...linesFromTesseract(splitLines(part), resultPack.best, i));
          }
          ocrProgress.value = (i + 1) / sequenceRects.length;
        }
        extractedText = parts.join("\n\n");
        if (mappedLines.length) {
          localPending = mappedLines;
        }
      } else {
        const resultPack = await recognizeWithFallback(localWorker, null, Number(psmMode), lang);
        const result = resultPack.result;
        extractedText = (result?.data?.text || "").trim();
        const pageLines = splitLines(extractedText);
        if (pageLines.length) {
          localPending = linesFromTesseract(pageLines, resultPack.best, null);
        }
        blockReports.push({
          index: 1,
          confidence: resultPack.best?.confidence || 0,
          chars: extractedText.length,
          sanity: getSanityScore(extractedText, lang),
          psm: resultPack.best?.psm ?? Number(psmMode),
          mode: resultPack.best?.mode || (autoPrepToggle.checked ? "prep" : "raw"),
        });
        ocrProgress.value = 1;
      }

      return { extractedText, localPending, blockReports };
    };

    pendingLineModeInit = null;
    let extracted;
    let localPending;
    let blockReports;
    let glmPlacement = null;
    if (engine === "glm") {
      const glmResult = await extractWithGlm(language);
      ({ extractedText: extracted, localPending, blockReports } = glmResult);
      glmPlacement = glmResult;
    } else {
      ({ extractedText: extracted, localPending, blockReports } = await extractWithLanguage(language));
    }
    pendingLineModeInit = localPending;

    let sanity = getSanityScore(extracted, language);
    if (engine !== "glm" && extracted && sanity < 34 && language !== "eng+swe" && !frakturLanguage) {
      setStatus("Low language sanity detected. Retrying OCR with English + Swedish profile...");
      const retry = await extractWithLanguage("eng+swe");
      const retrySanity = getSanityScore(retry.extractedText, "eng+swe");
      if (retrySanity > sanity + 4) {
        extracted = retry.extractedText;
        pendingLineModeInit = retry.localPending;
        blockReports = retry.blockReports;
        setStatus(`OCR sanity improved (${Math.round(sanity)} -> ${Math.round(retrySanity)}).`);
      }
    }

    if (engine !== "glm" && OCR_QUALITY_FIRST && extracted && language.includes("swe") && !frakturLanguage) {
      setStatus("Quality mode: validating Swedish OCR profile...");
      const sweRetry = await extractWithLanguage("swe");

      const currentScore = getExtractionQualityScore(extracted, blockReports, language);
      const sweScore = getExtractionQualityScore(sweRetry.extractedText, sweRetry.blockReports, "swe");

      // Prefer Swedish if it is close, to preserve Scandinavian diacritics and lexicon.
      if (sweScore >= currentScore - 2) {
        extracted = sweRetry.extractedText;
        pendingLineModeInit = sweRetry.localPending;
        blockReports = sweRetry.blockReports;
        sanity = getSanityScore(extracted, "swe");
        setStatus("Quality mode picked Swedish OCR profile.");
      } else if (language === "eng+swe" && sanity < 55) {
        const engRetry = await extractWithLanguage("eng");
        const engScore = getExtractionQualityScore(engRetry.extractedText, engRetry.blockReports, "eng");
        if (engScore > currentScore + 5 && engScore > sweScore + 4) {
          extracted = engRetry.extractedText;
          pendingLineModeInit = engRetry.localPending;
          blockReports = engRetry.blockReports;
          sanity = getSanityScore(extracted, "eng");
          setStatus("Quality mode picked English OCR profile.");
        }
      }
    }

    let preAnalysis = null;
    let recoveryUsed = false;
    if (!extracted && engine !== "glm") {
      const analysisRect = pickDeskewProbeRect();
      preAnalysis = analyzeOcrInput(analysisRect);
      const profile = buildRecoveryProfile(preAnalysis);
      const before = snapshotOcrControls();
      applyOcrControlProfile(profile);
      setStatus("No text found. Running pre-analysis recovery OCR...");
      try {
        const retry = await extractWithLanguage(language);
        if (retry.extractedText && retry.extractedText.trim()) {
          extracted = retry.extractedText;
          pendingLineModeInit = retry.localPending;
          blockReports = retry.blockReports;
          recoveryUsed = true;
          sanity = getSanityScore(extracted, language);
          setStatus("OCR recovered after pre-analysis retry.");
        }
      } finally {
        applyOcrControlProfile(before);
      }
    }

    const avgConfidence = blockReports.length
      ? blockReports.reduce((sum, item) => sum + (item.confidence || 0), 0) / blockReports.length
      : 0;
    const issues = [];
    const tips = [];
    if (avgConfidence < 50) {
      issues.push("Low OCR confidence.");
      tips.push("Lower Threshold or disable Auto OCR Prep and rerun OCR.");
    }
    if (sanity < 34) {
      issues.push("Low language sanity score.");
      tips.push("Set Document language in Setup and keep OCR language aligned.");
    }
    if (Math.abs(deskewAngle) >= 4.5) {
      issues.push(`Large straighten angle detected (${deskewAngle.toFixed(1)}°).`);
      tips.push("Check skew manually; a wrong angle can reduce OCR quality a lot.");
    }
    if (!excludeRects.length) {
      tips.push("Mark red Ignore Areas on ads and notes before OCR.");
    }
    if (preAnalysis) {
      tips.push(
        `Pre-analysis: contrast=${Math.round(preAnalysis.contrastSpan)}, dark=${Math.round(preAnalysis.darkRatio * 100)}%, light=${Math.round(preAnalysis.lightRatio * 100)}%`
      );
    }
    if (recoveryUsed) {
      tips.push("Recovery OCR pass succeeded. Consider adjusting image tools before next run.");
    }
    setOcrReport({
      timestamp: new Date().toLocaleString(),
      language,
      psm: Number(psmMode),
      ocrUseVisualTools: ocrUseVisualToolsToggle.checked,
      autoPrep: autoPrepToggle.checked,
      autoDeskew: autoDeskewToggle.checked,
      angle: Number(deskewAngle) || 0,
      blockCount: sequenceRects.length || 1,
      ignoreCount: excludeRects.length,
      charCount: extracted.length,
      sanity,
      avgConfidence,
      blocks: blockReports,
      issues,
      tips,
      preAnalysis,
      recoveryUsed,
      qualityMode: OCR_QUALITY_FIRST && !frakturLanguage,
      typeface: getEffectiveTypeface(),
      script: getTypefaceScript(),
    });

    if (!extracted) {
      setStatus("No text detected. Try Text Order Mode, lower threshold, or disable Auto OCR Prep.");
    } else {
      transcriptArea.value = extracted;
      const engineLabel =
        engine === "glm"
          ? `GLM-OCR · ${localEngines?.glm?.model || "glm-ocr"}${glmPlacement?.positioned ? ` + Tesseract-positioner (${language})` : ""}`
          : engine === "tesseract-local"
            ? `${localEngines?.tesseract?.version || "Tesseract"} · ${language}`
            : `Tesseract.js · ${language}`;
      textSource = { kind: "ocr", engine: engineLabel, createdAt: new Date().toISOString() };
      renderTextSourceNote();
      ocrProgress.value = 1;
      setStatus("OCR complete. You can now edit manually.");
      enterLineMode();
      if (glmPlacement) {
        setStatus(
          glmPlacement.paragraphsSplit
            ? `GLM-OCR complete: ${reviewLines.length} lines, ${glmPlacement.placed} placed on the scan; ${glmPlacement.paragraphsSplit} paragraphs split into printed lines.`
            : `GLM-OCR complete: ${reviewLines.length} lines, ${glmPlacement.placed} placed on the scan.`
        );
      }
      setActiveStep(4);
      lineEditArea.focus();
      scheduleSave();
    }
  } catch (error) {
    setStatus(`OCR failed: ${error.message}`);
  } finally {
    runOcrBtn.disabled = false;
  }
});

runAiCleanupBtn.addEventListener("click", async () => {
  syncLineEdits();
  const text = transcriptArea.value.trim();
  if (!text) {
    setStatus("Add transcript text before cleanup.");
    return;
  }

  runAiCleanupBtn.disabled = true;
  setStatus("Running cleanup...");

  try {
    let cleaned;
    if (apiKeyInput.value.trim()) {
      cleaned = await runLlmCleanup(transcriptArea.value);
      setStatus("AI cleanup complete.");
    } else {
      cleaned = basicCleanup(transcriptArea.value);
      setStatus("Applied local cleanup (no API key detected).");
    }

    transcriptArea.value = cleaned;
    if (lineModeActive) {
      // Cleaned lines become corrections of the OCR text, to be reviewed again;
      // lines the cleanup left alone keep their approval.
      mergeTranscriptIntoLineState(transcriptArea.value);
      currentLineIndex = 0;
      renderLineMode();
    }
    scheduleSave();
  } catch (error) {
    setStatus(`Cleanup failed: ${error.message}`);
  } finally {
    runAiCleanupBtn.disabled = false;
  }
});

structureAssistBtn.addEventListener("click", () => {
  syncLineEdits();
  const text = transcriptArea.value.trim();
  if (!text) {
    setStatus("Add transcript text before structure assist.");
    return;
  }

  const structured = structureAssistLocal(transcriptArea.value);
  transcriptArea.value = structured;
  if (lineModeActive) {
    mergeTranscriptIntoLineState(transcriptArea.value);
    currentLineIndex = 0;
    renderLineMode();
  }
  scheduleSave();
  setStatus("Structure assist applied (headings emphasized).");
});

toggleLineModeBtn.addEventListener("click", () => {
  if (lineModeActive) {
    exitLineMode();
  } else {
    enterLineMode();
  }
});

prevLineBtn.addEventListener("click", goToPrevLine);
nextLineBtn.addEventListener("click", goToNextLine);
approveLineBtn.addEventListener("click", () => {
  approveCurrentLine();
  lineEditArea.focus();
});
rejectLineBtn.addEventListener("click", toggleRejectCurrentLine);

stepTabs.forEach((tab) => {
  tab.addEventListener("click", () => setActiveStep(Number(tab.dataset.stepTab)));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const next = clamp(activeStep + (event.key === "ArrowRight" ? 1 : -1), 1, 5);
    setActiveStep(next);
    stepTabs[next - 1].focus();
  });
});

langSvBtn.addEventListener("click", () => setUiLanguage("sv"));
langEnBtn.addEventListener("click", () => setUiLanguage("en"));

// Menus are <details>: close them after an action and when clicking elsewhere.
document.addEventListener("click", (event) => {
  document.querySelectorAll("details.menu[open]").forEach((menu) => {
    const clickedButtonInside = menu.contains(event.target) && event.target.closest(".menu-panel button");
    if (!menu.contains(event.target) || clickedButtonInside) {
      menu.removeAttribute("open");
    }
  });
});

saveNextLineBtn.addEventListener("click", () => {
  saveCurrentLineEdit();
  buildTranscriptFromLines();
  goToNextLine();
  setStatus("Saved current line.");
});

syncLinesBtn.addEventListener("click", () => {
  saveCurrentLineEdit();
  buildTranscriptFromLines();
  setStatus("Line edits synced to transcript.");
});

if (insertLineBtn) {
  insertLineBtn.addEventListener("click", () => {
    insertLineBelowCurrent();
  });
}

if (insertLineAboveBtn) {
  insertLineAboveBtn.addEventListener("click", () => {
    insertLineAboveCurrent();
  });
}

if (deleteLineBtn) {
  deleteLineBtn.addEventListener("click", () => {
    deleteCurrentLine();
  });
}

toggleHeadingBtn.addEventListener("click", () => {
  if (!lineModeActive || !reviewLines.length) {
    setStatus("Line mode must be active to mark heading.");
    return;
  }
  saveCurrentLineEdit();
  const line = reviewLines[currentLineIndex];
  line.type = line.type === "heading" ? "normal" : "heading";
  renderLineMode();
  buildTranscriptFromLines();
  setStatus(line.type === "heading" ? "Current line marked as heading." : "Current line marked as normal text.");
});

if (toggleSubheadingBtn) {
  toggleSubheadingBtn.addEventListener("click", () => {
    if (!lineModeActive || !reviewLines.length) {
      setStatus("Line mode must be active to mark subheading.");
      return;
    }
    saveCurrentLineEdit();
    const line = reviewLines[currentLineIndex];
    line.type = line.type === "subheading" ? "normal" : "subheading";
    renderLineMode();
    buildTranscriptFromLines();
    setStatus(
      line.type === "subheading"
        ? "Current line marked as subheading."
        : "Current line marked as normal text."
    );
  });
}

lineEditArea.addEventListener("input", scheduleSave);
lineEditArea.addEventListener("input", () => {
  // Editing an approved line takes the approval back.
  if (lineModeActive && lineReviewStatus(currentLineIndex) === "ok") {
    setReviewStatus(reviewLines[currentLineIndex], "todo");
    if (lineStatusIndicator) {
      lineStatusIndicator.textContent = t("status.todo");
      lineStatusIndicator.className = "line-status-indicator todo";
    }
    updateReviewProgress();
  }
  if (/\r|\n/.test(lineEditArea.value)) {
    lineEditArea.value = lineEditArea.value.replace(/\r?\n+/g, " ");
  }
  if (lineModeActive) {
    // Keep the line model and the transcript current, so autosave and export
    // always carry what is on screen.
    syncLineEdits();
    followTypingFocus(currentLineIndex, reviewLines.length);
  }
});
lineEditArea.addEventListener("keydown", (event) => {
  if (!lineModeActive) {
    return;
  }
  if (event.key === "Enter" && event.shiftKey) {
    event.preventDefault();
    if (event.altKey) {
      insertLineAboveCurrent();
    } else {
      insertLineBelowCurrent();
    }
    return;
  }
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    approveCurrentLine();
  }
});
transcriptArea.addEventListener("input", () => {
  scheduleSave();
  followTypingFocus(getCurrentCaretLineIndex(transcriptArea));
});
transcriptArea.addEventListener("click", () => {
  followTypingFocus(getCurrentCaretLineIndex(transcriptArea));
});
transcriptArea.addEventListener("keyup", () => {
  followTypingFocus(getCurrentCaretLineIndex(transcriptArea));
});
apiKeyInput.addEventListener("input", saveApiKey);
modelInput.addEventListener("input", scheduleSave);
if (ocrEngineSelect) {
  ocrEngineSelect.addEventListener("change", () => {
    ocrEngineSelect.dataset.saved = ocrEngineSelect.value;
    scheduleSave();
  });
}

ocrLangSelect.addEventListener("change", () => {
  // A roman-language choice becomes the fallback used when the typeface is antiqua.
  if (typefaceState && !isFrakturLanguage(ocrLangSelect.value)) {
    typefaceState.baseLanguage = ocrLangSelect.value;
  }
  scheduleSave();
});
if (typefaceSelect) {
  typefaceSelect.addEventListener("change", () => {
    if (!typefaceState) {
      typefaceState = {
        detected: "unknown",
        choice: "auto",
        baseLanguage: isFrakturLanguage(ocrLangSelect.value) ? "swe" : ocrLangSelect.value,
        samples: [],
      };
    }
    typefaceState.choice = typefaceSelect.value || "auto";
    reconcileTypefaceSubclass();
    applyTypefaceLanguage();
    updateTypefaceUI();
    setOcrReport(ocrRunReport);
    scheduleSave();
  });
}
if (typefaceSubclassSelect) {
  typefaceSubclassSelect.addEventListener("change", () => {
    if (!typefaceState) {
      typefaceState = {
        detected: "unknown",
        choice: "auto",
        baseLanguage: isFrakturLanguage(ocrLangSelect.value) ? "swe" : ocrLangSelect.value,
        samples: [],
      };
    }
    typefaceState.subclass = typefaceSubclassSelect.value || "";
    // A subclass implies its level-1 family unless the page is mixed.
    const subclass = getTypefaceSubclass();
    const effective = getEffectiveTypeface();
    if (subclass && effective !== "mixed" && subclass.family !== effective) {
      typefaceState.choice = subclass.family;
      applyTypefaceLanguage();
    }
    updateTypefaceUI();
    setOcrReport(ocrRunReport);
    scheduleSave();
  });
}
if (detectTypefaceBtn) {
  detectTypefaceBtn.addEventListener("click", () => {
    if (!scanImage.src) {
      setStatus("Load an image or PDF first.");
      return;
    }
    detectTypeface();
  });
}
psmSelect.addEventListener("change", scheduleSave);
autoPrepToggle.addEventListener("change", scheduleSave);
ocrUseVisualToolsToggle.addEventListener("change", scheduleSave);
autoDeskewToggle.addEventListener("change", scheduleSave);
autoFollowToggle.addEventListener("change", () => {
  scheduleSave();
  if (autoFollowToggle.checked) {
    if (lineModeActive) {
      followTypingFocus(currentLineIndex, reviewLines.length);
    } else {
      followTypingFocus(getCurrentCaretLineIndex(transcriptArea));
    }
  } else {
    setFocusAnnotation(null);
  }
});

simpleModeToggleBtn.addEventListener("click", () => {
  simpleMode = !simpleMode;
  uiProfile.simpleMode = simpleMode;
  saveUiProfile();
  applySimpleModeUI();
  updateGuideUI();
  scheduleSave();
});

if (openSetupBtn) {
  openSetupBtn.addEventListener("click", () => {
    openSetupModal();
  });
}

if (openEditorSettingsBtn) {
  openEditorSettingsBtn.addEventListener("click", () => {
    openEditorSettingsModal();
  });
}

if (closeEditorSettingsBtn) {
  closeEditorSettingsBtn.addEventListener("click", () => {
    closeEditorSettingsModal();
  });
}

if (setupSaveBtn) {
  setupSaveBtn.addEventListener("click", () => {
    uiProfile = {
      configured: true,
      textSize: setupTextSizeSelect.value || "large",
      highContrast: setupHighContrastToggle.checked,
      simpleMode: setupSimpleModeToggle.checked,
    };
    saveUiProfile();
    applyUiProfileToControls();
    closeSetupModal();
    scheduleSave();
    setStatus("Setup saved.");
    maybeOfferComponents();
  });
}

if (setupModal) {
  setupModal.addEventListener("click", (event) => {
    if (event.target === setupModal && uiProfile.configured) {
      closeSetupModal();
    }
  });
}

if (editorSettingsModal) {
  editorSettingsModal.addEventListener("click", (event) => {
    if (event.target === editorSettingsModal) {
      closeEditorSettingsModal();
    }
  });
}

// The guide coaches the step that is open in the tabs. "Next" does the step's
// main action where one exists (open a file, run OCR), otherwise moves on.
guidePrevBtn.addEventListener("click", () => {
  setActiveStep(activeStep - 1);
});

guideNextBtn.addEventListener("click", () => {
  if (activeStep === 1 && !scanImage.src) {
    imageInput.click();
    return;
  }
  if (activeStep === 3 && !transcriptArea.value.trim()) {
    runOcrBtn.click();
    return;
  }
  if (activeStep === 4 && !lineModeActive && transcriptArea.value.trim()) {
    enterLineMode();
  }
  setActiveStep(activeStep + 1);
});

projectNameInput.addEventListener("input", scheduleSave);

newProjectBtn.addEventListener("click", () => {
  createNewProject();
});

saveProjectBtn.addEventListener("click", () => {
  saveProjectByName(getCurrentProjectName());
});

loadProjectBtn.addEventListener("click", () => {
  if (projectSelect.value) {
    loadProjectByName(projectSelect.value);
  } else {
    loadProjectByName(getCurrentProjectName());
  }
});

exportProjectBtn.addEventListener("click", () => {
  const payload = {
    name: getCurrentProjectName(),
    exportedAt: new Date().toISOString(),
    state: getAppState(),
  };
  downloadFile(`${payload.name.replace(/[^\w.-]+/g, "_") || "project"}.json`, JSON.stringify(payload, null, 2), "application/json");
  setStatus("Project exported.");
});

importProjectBtn.addEventListener("click", () => {
  importProjectInput.click();
});

importProjectInput.addEventListener("change", async () => {
  const file = importProjectInput.files?.[0];
  if (!file) {
    return;
  }
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || !parsed.state) {
      throw new Error("Invalid project file.");
    }
    const importedName = (parsed.name || file.name.replace(/\.json$/i, "") || "Imported Project").trim();
    if (projectNameInput) {
      projectNameInput.value = importedName;
    }
    applyAppState(parsed.state);
    saveProjectByName(importedName);
    setStatus(`Project imported: ${importedName}`);
  } catch (error) {
    setStatus(`Import failed: ${error.message}`);
  } finally {
    importProjectInput.value = "";
  }
});

// ---------- Text from elsewhere: PAGE XML (e.g. a Transkribus export) ----------

function renderTextSourceNote() {
  if (!textSourceNote) {
    return;
  }
  if (!textSource) {
    textSourceNote.hidden = true;
    return;
  }
  textSourceNote.hidden = false;
  textSourceEngine.textContent = textSource.engine || t("source.unknownEngine");
  textSourceFile.textContent = textSource.fileName ? `(${textSource.fileName})` : "";
  textSourceNotes.innerHTML = "";
  (Array.isArray(textSource.notes) ? textSource.notes : []).forEach((note) => {
    const li = document.createElement("li");
    const vars = note.vars || {};
    const singular = `${note.key}.one`;
    const hasSingular = Boolean((translations[currentUiLanguage] || {})[singular] || translations.en[singular]);
    li.textContent = t(vars.count === 1 && hasSingular ? singular : note.key, vars);
    textSourceNotes.appendChild(li);
  });
}

// Compare image names without folder, extension, case or our "(page 1)" suffix.
function imageNameStem(name) {
  return String(name || "")
    .split(/[\\/]/)
    .pop()
    .replace(/\s*\(page \d+\)$/i, "")
    .replace(/\.[^.]+$/, "")
    .trim()
    .toLowerCase();
}

function scaleBox(box, sx, sy) {
  if (!box) {
    return null;
  }
  const maxX = scanImage.naturalWidth;
  const maxY = scanImage.naturalHeight;
  const x = clamp(Math.round(box.x * sx), 0, maxX);
  const y = clamp(Math.round(box.y * sy), 0, maxY);
  const w = clamp(Math.round(box.w * sx), 0, maxX - x);
  const h = clamp(Math.round(box.h * sy), 0, maxY - y);
  return { x, y, w, h };
}

function applyPageXmlImport(parsed, fileName) {
  const imageWidth = scanImage.naturalWidth;
  const imageHeight = scanImage.naturalHeight;
  const notes = [];
  let sx = 1;
  let sy = 1;
  if (parsed.image.width && parsed.image.height) {
    if (parsed.image.width !== imageWidth || parsed.image.height !== imageHeight) {
      sx = imageWidth / parsed.image.width;
      sy = imageHeight / parsed.image.height;
      notes.push({
        key: "pagexml.note.size",
        vars: { pw: parsed.image.width, ph: parsed.image.height, iw: imageWidth, ih: imageHeight },
      });
      if (Math.abs(sx - sy) / Math.max(sx, sy) > 0.01) {
        notes.push({ key: "pagexml.note.aspect" });
      }
    }
  } else {
    notes.push({ key: "pagexml.note.noSize" });
  }
  if (parsed.image.filename && currentImageName && imageNameStem(parsed.image.filename) !== imageNameStem(currentImageName)) {
    notes.push({ key: "pagexml.note.filename", vars: { expected: parsed.image.filename, loaded: currentImageName } });
  }
  parsed.warnings.forEach((warning) => {
    notes.push({ key: `pagexml.note.${warning.code}`, vars: { count: warning.count } });
  });

  const nextRects = [];
  const lines = [];
  // The file's own line ids are kept (unique and XML-safe ones), so the lines
  // can be matched to the PAGE file again.
  const takenIds = new Set();
  parsed.regions.forEach((region) => {
    if (!region.lines.length) {
      return;
    }
    const regionBox = scaleBox(region.bbox, sx, sy);
    let blockIndex = null;
    if (regionBox && regionBox.w > 0 && regionBox.h > 0) {
      nextRects.push(regionBox);
      blockIndex = nextRects.length - 1;
    }
    region.lines.forEach((line) => {
      const isHeading = region.type === "heading" || line.structureType === "heading";
      // The text is used exactly as the PAGE file gives it: no trimming or normalising.
      lines.push(
        createRecognizedLine(
          "page-xml",
          { text: line.text, confidence: Number.isFinite(line.conf) ? line.conf : null },
          {
            id: claimLineId(line.id, takenIds),
            type: isHeading ? "heading" : "normal",
            block: blockIndex,
            regionId: region.id,
            geometry: {
              bbox: scaleBox(line.bbox, sx, sy),
              polygon: line.coords ? line.coords.raw : null,
              baseline: line.baseline ? line.baseline.raw : null,
              estimated: false,
            },
          }
        )
      );
    });
  });

  sequenceRects = nextRects;
  reviewLines = lines;
  textSource = {
    kind: "page-xml",
    engine: parsed.engine.label || "",
    creator: parsed.engine.creator || "",
    modelId: parsed.engine.modelId || null,
    fileName,
    imageFilename: parsed.image.filename || "",
    pageWidth: parsed.image.width,
    pageHeight: parsed.image.height,
    scaleX: sx,
    scaleY: sy,
    pageXmlVersion: parsed.version,
    readingOrder: parsed.readingOrderSource,
    importedAt: new Date().toISOString(),
    notes,
  };

  pendingLineModeInit = null;
  selectedAnnotation = null;
  currentLineIndex = 0;
  lastApprovedIndex = -1;
  setOcrReport(null);
  buildTranscriptFromLines();
  lineModeActive = true;
  openLineMode();
  renderAnnotations();
  renderTextSourceNote();
  renderLineMode();
  setActiveStep(4);
  setStatus(
    t("pagexml.done", {
      lines: lines.length,
      blocks: nextRects.length,
      engine: textSource.engine || t("source.unknownEngine"),
    })
  );
  scheduleSave();
  lineEditArea.focus();
}

async function importPageXmlFile(file) {
  if (!scanImage.src || !scanImage.naturalWidth) {
    setStatus(t("pagexml.needImage"));
    return;
  }
  let parsed;
  try {
    parsed = window.PageXml.parse(await file.text());
  } catch (error) {
    const reason = error && error.code ? t(`pagexml.err.${error.code}`) : error.message;
    setStatus(t("pagexml.failed", { reason }));
    return;
  }
  if (!parsed.lineCount) {
    setStatus(t("pagexml.noLines"));
    return;
  }
  const hasWork = reviewLines.length > 0 || sequenceRects.length > 0;
  if (hasWork && !window.confirm(t("confirm.importPageXml"))) {
    return;
  }
  applyPageXmlImport(parsed, file.name);
}

if (importPageXmlBtn && pageXmlInput) {
  importPageXmlBtn.addEventListener("click", () => {
    pageXmlInput.click();
  });
  pageXmlInput.addEventListener("change", async () => {
    const file = pageXmlInput.files?.[0];
    pageXmlInput.value = "";
    if (file) {
      await importPageXmlFile(file);
    }
  });
}

downloadTxtBtn.addEventListener("click", exportTxt);
downloadMdBtn.addEventListener("click", exportMd);
downloadDocBtn.addEventListener("click", exportDoc);
downloadPdfBtn.addEventListener("click", exportPdf);

clearBtn.addEventListener("click", () => {
  if (!window.confirm(t("confirm.clear"))) {
    return;
  }
  transcriptArea.value = "";
  ocrProgress.value = 0;
  reviewLines = [];
  pendingLineModeInit = null;
  textSource = null;
  renderTextSourceNote();
  currentLineIndex = 0;
  clipsContainer.innerHTML = "";
  clipCount = 0;
  setOcrReport(null);
  currentFocusAnnotation = null;
  updateActiveBlockIndicator();
  updateReadingGuide();

  if (lineModeActive) {
    exitLineMode();
  }

  setStatus("Transcript and clips cleared.");
  scheduleSave();
});

function isTextEntryTarget(target) {
  if (!target || !(target instanceof Element)) {
    return false;
  }
  if (target.isContentEditable) {
    return true;
  }
  const tag = target.tagName;
  if (tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  if (tag === "INPUT") {
    const type = (target.getAttribute("type") || "text").toLowerCase();
    return !["checkbox", "radio", "range", "button", "submit", "reset", "file", "color"].includes(type);
  }
  return false;
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && componentsModal && !componentsModal.classList.contains("hidden")) {
    closeComponentsModal();
    return;
  }

  if (event.key === "Escape" && editorSettingsModal && !editorSettingsModal.classList.contains("hidden")) {
    closeEditorSettingsModal();
    return;
  }

  if (event.key === "Escape" && setupModal && !setupModal.classList.contains("hidden") && uiProfile.configured) {
    closeSetupModal();
    return;
  }

  if (
    (event.key === "Delete" || event.key === "Backspace") &&
    selectedAnnotation &&
    activeTool === "none" &&
    !isTextEntryTarget(event.target)
  ) {
    event.preventDefault();
    if (selectedAnnotation.type === "exclude") {
      removeAnnotation(selectedAnnotation, "Selected ignore area removed.");
    } else if (selectedAnnotation.type === "region") {
      removeAnnotation(selectedAnnotation, "Selected OCR region removed.");
    } else if (selectedAnnotation.type === "sequence") {
      removeAnnotation(selectedAnnotation, "Selected text-order block removed.");
    }
    return;
  }

  if (!lineModeActive) {
    return;
  }

  if (event.altKey && event.key === "ArrowDown") {
    event.preventDefault();
    goToNextLine();
    return;
  }

  if (event.altKey && event.key === "ArrowUp") {
    event.preventDefault();
    goToPrevLine();
    return;
  }

  // The line editor's own Enter handler already saved and advanced (it calls
  // preventDefault); handling it here too would skip a line.
  if (event.ctrlKey && event.key === "Enter" && !event.defaultPrevented) {
    event.preventDefault();
    approveCurrentLine();
  }
});

window.addEventListener("beforeunload", async () => {
  if (ocrWorker) {
    await ocrWorker.terminate();
    ocrWorker = null;
    ocrWorkerLang = "";
  }
});

loadUiProfile();
applyUiProfile();
if (uiProfile.configured) {
  applyUiProfileToControls();
}
loadApiKey();
const sessionRestored = restoreSession();
probeLocalEngines().then(maybeOfferComponents);
deskewAngle = Number(deskewAngleRange.value) || 0;
deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
refreshProjectSelect();
// The autosave holds the newest work, including edits made after the project
// was last saved by name; loading the saved project on top would undo them.
// Only the project's name is taken over then.
const rememberedProject = localStorage.getItem(ACTIVE_PROJECT_KEY);
if (rememberedProject && sessionRestored) {
  if (projectNameInput) projectNameInput.value = rememberedProject;
  if (projectSelect && getProjectStore()[rememberedProject]) projectSelect.value = rememberedProject;
} else if (rememberedProject) {
  loadProjectByName(rememberedProject);
}
if (projectNameInput && (!projectNameInput.value.trim() || projectNameInput.value === "Untitled Project")) {
  projectNameInput.value = t("label.untitled");
}
if (DEFAULT_LINE_MODE && !lineModeActive && splitLines(transcriptArea.value).length > 0) {
  enterLineMode();
}
applyImageFilters();
applyI18n();
applySimpleModeUI();
refreshToolLabels();
updateActiveBlockIndicator();
updateGuideUI();
setOcrReport(ocrRunReport);
updateReviewProgress();
setActiveStep(lineModeActive || transcriptArea.value.trim() ? 4 : Math.min(getAutoGuidedStep(), 3));
if (statusText.textContent === "Klar.") {
  setStatus("Ready.");
}

if (!uiProfile.configured) {
  openSetupModal();
}

