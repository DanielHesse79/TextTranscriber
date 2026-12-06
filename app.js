const STORAGE_KEY = "newspaperTranscriberSessionV4";
const PROJECTS_KEY = "newspaperTranscriberProjectsV1";
const ACTIVE_PROJECT_KEY = "newspaperTranscriberActiveProjectV1";
const UI_PROFILE_KEY = "newspaperTranscriberUiProfileV1";
// The API key is stored on its own, never inside session/project state, so it
// is not duplicated into every saved project or written into exported .json files.
const API_KEY_STORAGE_KEY = "newspaperTranscriberApiKeyV1";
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
const autoPrepToggle = document.getElementById("autoPrepToggle");
const ocrUseVisualToolsToggle = document.getElementById("ocrUseVisualToolsToggle");
const autoDeskewToggle = document.getElementById("autoDeskewToggle");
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

let currentImageUrl = "";
let currentImageName = "";
let zoomLevel = 1;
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

let lineModeActive = false;
let sourceLines = [];
let editedLines = [];
let lineKinds = [];
let lineBlockRefs = [];
let currentLineIndex = 0;
let currentFocusLineIndex = null;
let pendingLineModeInit = null;
let simpleMode = true;
let guidedStep = 1;
let ocrRunReport = null;
let uiProfile = {
  configured: false,
  textSize: "large",
  highContrast: false,
  simpleMode: true,
};

const translations = {
  en: {
    "app.title": "Newspaper Transcriber",
    "app.workflow":
      "Workflow: 1) Load text image 2) Mark areas to ignore 3) Mark text areas to process in reading order.",
    "panel.source": "Source (Scan)",
    "panel.transcript": "Transcript",
    "btn.newProject": "New Project",
    "btn.saveProject": "Save Project",
    "btn.loadProject": "Load Project",
    "btn.exportProject": "Export Project",
    "btn.importProject": "Import Project",
    "btn.setup": "Setup",
    "btn.settings": "Settings",
    "btn.loadTextImage": "Load Text Image",
    "btn.resetZoom": "Reset",
    "btn.snipTool": "Snip Tool",
    "btn.ignoreArea": "Ignore Area",
    "btn.undoIgnore": "Undo Ignore",
    "btn.clearExclusions": "Clear Exclusions",
    "btn.markWorkArea": "Mark Work Area",
    "btn.clearRegion": "Clear Region",
    "btn.textOrderMode": "Text Order Mode",
    "btn.clearTextOrder": "Clear Text Order",
    "btn.resetImageTools": "Reset Image Tools",
    "btn.detectStraighten": "Detect Straighten",
    "btn.runOcrAssist": "Run OCR Assist",
    "btn.structureAssist": "Structure Assist",
    "btn.lineMode": "Line Mode",
    "btn.exitLineMode": "Exit Line Mode",
    "btn.aiCleanup": "AI Cleanup",
    "btn.clear": "Clear",
    "btn.markHeading": "Mark Heading",
    "btn.markSubheading": "Mark Subheading",
    "btn.insertAbove": "Insert Above",
    "btn.insertLine": "Insert Line",
    "btn.deleteLine": "Delete Line",
    "btn.markNormal": "Mark Normal",
    "btn.previous": "Previous",
    "btn.next": "Next",
    "btn.done": "Done",
    "btn.saveNext": "Save + Next",
    "btn.syncTranscript": "Sync to Transcript",
    "btn.saveSetup": "Save Setup",
    "btn.useLanguage": "Use Language",
    "label.currentBlock": "Current Block",
    "label.none": "None",
    "label.markedTextArea": "Marked Text Area",
    "label.ocrAnalysis": "OCR Analysis",
    "label.ocrInsightsEmpty": "Run OCR to see quality diagnostics.",
    "label.blockNone": "No blocks yet.",
    "label.ignoreNone": "No ignore blocks.",
    "label.blockMapEmpty": "Block: -",
    "label.simpleMode": "Simple Mode: {state}",
    "label.simpleOn": "ON",
    "label.simpleOff": "OFF",
    "label.stepOf": "Step {step} of 5",
    "label.typePrefix": "Type: {type}",
    "kind.heading": "Heading",
    "kind.subheading": "Subheading",
    "kind.normal": "Normal",
    "guide.step1": "Load your newspaper image or PDF to begin.",
    "guide.step2": "Mark red Ignore Areas over ads/notes/noise.",
    "guide.step3": "Mark green Text Order blocks in reading order.",
    "guide.step4": "Run OCR Assist to extract text from marked blocks.",
    "guide.step5": "Review and edit in Line Mode. Save your project.",
    "placeholder.source": "Upload a scanned newspaper image or PDF to begin.",
    "placeholder.transcript": "OCR output appears here. Edit manually as needed...",
    "placeholder.lineEditor": "Edit selected line...",
    "setup.title": "First-Time Setup",
    "setup.help":
      "Choose defaults for the user interface and OCR. This does not change the newspaper's original font size.",
    "setup.language": "Document language",
    "setup.textSize": "Interface text size",
    "setup.highContrast": "High contrast mode",
    "setup.simpleMode": "Keep Simple Mode enabled",
    "setup.sizeLarge": "Large (recommended)",
    "setup.sizeNormal": "Normal",
    "docLang.title": "Document Language",
    "docLang.help":
      "Choose OCR language for this document. You can pick a different language for each new file you load.",
    "docLang.label": "OCR language for this document",
    "docLang.mixed": "Mixed (English + Swedish)",
    "docLang.swe": "Swedish",
    "docLang.eng": "English",
    "editorSettings.title": "Editor Settings",
    "editorSettings.help": "Configure AI and editor behavior for this project.",
    "clips.title": "Snipped Clips",
    "clips.help": "Using Snip Tool inserts markdown image blocks into transcript. Previews are shown here.",
    "shortcuts.lineMode":
      "Shortcuts: <kbd>Enter</kbd> save+next, <kbd>Shift+Enter</kbd> insert line below, <kbd>Alt+Shift+Enter</kbd> insert line above, <kbd>Alt+Down</kbd> next, <kbd>Alt+Up</kbd> previous",
  },
};

let currentUiLanguage = "en";

function t(key, vars = {}) {
  const dict = translations[currentUiLanguage] || translations.en;
  let text = dict[key] || translations.en[key] || key;
  Object.entries(vars).forEach(([name, value]) => {
    text = text.replace(new RegExp(`\\{${name}\\}`, "g"), String(value));
  });
  return text;
}

function setStatus(text) {
  statusText.textContent = text;
}

function applyI18n() {
  document.documentElement.lang = currentUiLanguage;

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
  if (resetZoomBtn) resetZoomBtn.textContent = t("btn.resetZoom");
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
    guideStepTitle.textContent = t("label.stepOf", { step: guidedStep });
  }
  if (guideStepText) {
    guideStepText.textContent = steps[guidedStep];
  }
  if (guidePrevBtn) {
    guidePrevBtn.disabled = guidedStep <= 1;
  }
  if (guideNextBtn) {
    guideNextBtn.textContent = guidedStep >= 5 ? t("btn.done") : t("btn.next");
  }
}

function applyUiProfile() {
  document.body.classList.toggle("ui-large", uiProfile.textSize === "large");
  document.body.classList.toggle("ui-high-contrast", Boolean(uiProfile.highContrast));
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
    };
  } catch {
    uiProfile = {
      configured: false,
      textSize: "large",
      highContrast: false,
      simpleMode: true,
    };
  }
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
  if (OCR_SWEDISH_BIAS && (report.language || "").includes("swe")) {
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
  ocrInsightsText.textContent = formatOcrReport(report);
  if (ocrInsights && report) {
    ocrInsights.open = true;
  }
}

function getSequencePalette(index) {
  const hue = 122 + (index % 6) * 6;
  return {
    border: `hsl(${hue} 48% 36%)`,
    fill: `hsl(${hue} 55% 45% / 0.24)`,
    label: `hsl(${hue} 52% 24% / 0.94)`,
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

function applyZoom() {
  scanImage.style.transform = `scale(${zoomLevel})`;
  renderAnnotations();
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveSession, 250);
}

function getCurrentProjectName() {
  return (projectNameInput?.value || "Untitled Project").trim() || "Untitled Project";
}

function getAppState() {
  return {
    transcript: transcriptArea.value,
    zoomLevel,
    lineModeActive,
    sourceLines,
    editedLines,
    lineKinds,
    lineBlockRefs,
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
    psmMode: psmSelect.value,
    autoPrep: autoPrepToggle.checked,
    ocrUseVisualTools: ocrUseVisualToolsToggle.checked,
    autoDeskew: autoDeskewToggle.checked,
    deskewAngle,
    autoFollow: autoFollowToggle.checked,
    simpleMode,
    guidedStep,
    ocrRunReport,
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
  psmSelect.value = state.psmMode || "4";
  autoPrepToggle.checked = state.autoPrep !== false;
  ocrUseVisualToolsToggle.checked = state.ocrUseVisualTools !== false;
  autoDeskewToggle.checked = state.autoDeskew !== false;
  deskewAngle = Number(state.deskewAngle) || 0;
  deskewAngleRange.value = String(deskewAngle);
  deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
  autoFollowToggle.checked = state.autoFollow !== false;
  simpleMode = state.simpleMode !== false;
  guidedStep = Number(state.guidedStep) || 1;
  ocrRunReport = state.ocrRunReport || null;

  excludeRects = Array.isArray(state.excludeRects) ? state.excludeRects : [];
  ocrRegion = state.ocrRegion || null;
  sequenceRects = Array.isArray(state.sequenceRects) ? state.sequenceRects : [];

  sourceLines = Array.isArray(state.sourceLines) ? state.sourceLines : [];
  editedLines = Array.isArray(state.editedLines) ? state.editedLines : [];
  lineKinds = Array.isArray(state.lineKinds) ? state.lineKinds : [];
  lineBlockRefs = Array.isArray(state.lineBlockRefs) ? state.lineBlockRefs : [];
  if (lineKinds.length !== editedLines.length) {
    lineKinds = editedLines.map(() => "normal");
  }
  if (lineBlockRefs.length !== editedLines.length) {
    lineBlockRefs = editedLines.map(() => null);
  }
  currentLineIndex = Number(state.currentLineIndex) || 0;
  currentImageName = state.currentImageName || "";

  if (state.sourceImageData && typeof state.sourceImageData === "string") {
    scanImage.src = state.sourceImageData;
    scanImage.style.display = "block";
    placeholderText.style.display = "none";
  }

  lineModeActive = false;
  if (state.lineModeActive && sourceLines.length) {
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
    return;
  }

  try {
    const state = JSON.parse(raw);
    applyAppState(state);
    if (state.transcript) {
      setStatus("Session restored from local autosave.");
    }
  } catch {
    setStatus("Autosave data was invalid and was ignored.");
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
  if (hasData && !window.confirm("Start a new project and clear current workspace?")) {
    return;
  }

  const blank = {
    transcript: "",
    zoomLevel: 1,
    lineModeActive: false,
    sourceLines: [],
    editedLines: [],
    lineKinds: [],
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
  };
  applyAppState(blank);
  scanImage.removeAttribute("src");
  scanImage.style.display = "none";
  placeholderText.style.display = "grid";
  clipsContainer.innerHTML = "";
  if (projectNameInput) {
    projectNameInput.value = "Untitled Project";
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

function setLineStateFromTranscript(text) {
  const lines = splitLines(text);
  const parsed = lines.map(parseLineKind);
  sourceLines = lines;
  editedLines = parsed.map((item) => item.text);
  lineKinds = parsed.map((item) => (item.kind === "normal" ? classifyLineKindHeuristic(item.text) : item.kind));
  lineBlockRefs = lines.map((_, index) => {
    if (!sequenceRects.length) {
      return null;
    }
    const ratio = index / Math.max(1, lines.length - 1);
    return clamp(Math.round(ratio * (sequenceRects.length - 1)), 0, sequenceRects.length - 1);
  });
}

function getMappedBlockIndex(lineIndex, totalLines) {
  const explicit = lineBlockRefs[lineIndex];
  if (explicit !== null && explicit !== undefined && explicit >= 0 && explicit < sequenceRects.length) {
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
  if (lineBlockRefs.length === totalLines && lineBlockRefs.some((value) => value !== null && value !== undefined)) {
    let start = null;
    let end = null;
    for (let i = 0; i < lineBlockRefs.length; i += 1) {
      if (lineBlockRefs[i] === blockIndex) {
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
  if (!Array.isArray(lineBlockRefs) || !lineBlockRefs.length) {
    return null;
  }
  const indices = [];
  for (let i = 0; i < lineBlockRefs.length; i += 1) {
    if (lineBlockRefs[i] === blockIndex) {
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
  if (!Array.isArray(lineBlockRefs) || !lineBlockRefs.length) {
    return null;
  }
  let local = 0;
  let total = 0;
  for (let i = 0; i < lineBlockRefs.length; i += 1) {
    if (lineBlockRefs[i] === blockIndex) {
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
  const source = (sourceLines[index] || "").replace(/\s+/g, " ").trim();
  const edited = (editedLines[index] || "").replace(/\s+/g, " ").trim();
  return source !== edited;
}

function getBlockEditedCount(blockIndex) {
  if (!lineModeActive || !sourceLines.length) {
    return 0;
  }
  let count = 0;
  for (let i = 0; i < sourceLines.length; i += 1) {
    if (lineBlockRefs[i] === blockIndex && isLineEdited(i)) {
      count += 1;
    }
  }
  return count;
}

function renderLineMode() {
  if (lineKinds.length !== sourceLines.length) {
    lineKinds = sourceLines.map((_, index) => lineKinds[index] || "normal");
  }
  if (lineBlockRefs.length !== sourceLines.length) {
    lineBlockRefs = sourceLines.map((_, index) =>
      lineBlockRefs[index] !== undefined ? lineBlockRefs[index] : null
    );
  }
  sourceLinesList.innerHTML = "";

  sourceLines.forEach((line, index) => {
    const li = document.createElement("li");
    li.textContent = buildLineOutput(editedLines[index] || line, lineKinds[index] || "normal");
    if ((lineKinds[index] || "normal") === "heading") {
      li.classList.add("heading");
    } else if ((lineKinds[index] || "normal") === "subheading") {
      li.classList.add("subheading");
    }
    if (index === currentLineIndex) {
      li.classList.add("active");
    }
    li.addEventListener("click", () => {
      saveCurrentLineEdit();
      currentLineIndex = index;
      lineEditArea.value = editedLines[currentLineIndex] || "";
      renderLineMode();
      scheduleSave();
    });
    sourceLinesList.appendChild(li);
  });

  lineModeCount.textContent = `Line ${Math.min(currentLineIndex + 1, sourceLines.length)} / ${sourceLines.length}`;
  lineEditArea.value = editedLines[currentLineIndex] || "";
  const currentKind = lineKinds[currentLineIndex] || "normal";
  currentFocusLineIndex = currentLineIndex;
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
  nextLineBtn.disabled = currentLineIndex >= sourceLines.length - 1;

  const mapped = getMappedBlockIndex(currentLineIndex, sourceLines.length);
  if (lineBlockMap) {
    if (mapped === null) {
      lineBlockMap.textContent = t("label.blockMapEmpty");
    } else {
      const local = getLocalLineInfo(currentLineIndex, mapped);
      if (local) {
        lineBlockMap.textContent = `Block: ${mapped + 1} / ${sequenceRects.length} • Row: ${local.localIndex + 1} / ${local.total} (L${currentLineIndex + 1})`;
      } else {
        lineBlockMap.textContent = `Block: ${mapped + 1} / ${sequenceRects.length} (L${currentLineIndex + 1})`;
      }
    }
  }

  if (autoFollowToggle.checked) {
    followTypingFocus(currentLineIndex, sourceLines.length);
  }
}

function saveCurrentLineEdit() {
  if (!sourceLines.length) {
    return;
  }
  editedLines[currentLineIndex] = lineEditArea.value.replace(/\r?\n+/g, " ").replace(/\s{2,}/g, " ").trimEnd();
}

function buildTranscriptFromLines() {
  transcriptArea.value = editedLines.map((line, index) => buildLineOutput(line, lineKinds[index] || "normal")).join("\n");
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
  const usingPending = pendingLineModeInit && Array.isArray(pendingLineModeInit.lines) && pendingLineModeInit.lines.length > 0;
  if (usingPending) {
    lineModeActive = true;
    sourceLines = [...pendingLineModeInit.lines];
    editedLines = [...pendingLineModeInit.edited];
    lineKinds = [...pendingLineModeInit.kinds];
    lineBlockRefs = [...pendingLineModeInit.blockRefs];
    currentLineIndex = 0;
    pendingLineModeInit = null;
  } else {
    if (!splitLines(transcriptArea.value).length) {
      setStatus("Line mode needs transcript text first (OCR or manual).");
      return;
    }
    lineModeActive = true;
    setLineStateFromTranscript(transcriptArea.value);
    currentLineIndex = 0;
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
  if (currentLineIndex < sourceLines.length - 1) {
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

function insertLineAboveCurrent() {
  if (!lineModeActive || !sourceLines.length) {
    setStatus("Line mode must be active to insert a line.");
    return;
  }

  saveCurrentLineEdit();

  const insertIndex = currentLineIndex;
  const mapped = getMappedBlockIndex(currentLineIndex, sourceLines.length);

  sourceLines.splice(insertIndex, 0, "");
  editedLines.splice(insertIndex, 0, "");
  lineKinds.splice(insertIndex, 0, "normal");
  lineBlockRefs.splice(insertIndex, 0, mapped === null ? null : mapped);

  currentLineIndex = insertIndex;
  renderLineMode();
  scheduleSave();
  setStatus("Inserted a new line above.");
}

function insertLineBelowCurrent() {
  if (!lineModeActive || !sourceLines.length) {
    setStatus("Line mode must be active to insert a line.");
    return;
  }

  saveCurrentLineEdit();

  const insertIndex = currentLineIndex + 1;
  const mapped = getMappedBlockIndex(currentLineIndex, sourceLines.length);

  sourceLines.splice(insertIndex, 0, "");
  editedLines.splice(insertIndex, 0, "");
  lineKinds.splice(insertIndex, 0, "normal");
  lineBlockRefs.splice(insertIndex, 0, mapped === null ? null : mapped);

  currentLineIndex = insertIndex;
  renderLineMode();
  scheduleSave();
  setStatus("Inserted a new line below.");
}

function deleteCurrentLine() {
  if (!lineModeActive || !sourceLines.length) {
    setStatus("Line mode must be active to delete a line.");
    return;
  }
  if (!window.confirm("Delete current line? This cannot be undone.")) {
    return;
  }

  sourceLines.splice(currentLineIndex, 1);
  editedLines.splice(currentLineIndex, 1);
  lineKinds.splice(currentLineIndex, 1);
  lineBlockRefs.splice(currentLineIndex, 1);

  if (!sourceLines.length) {
    lineModeActive = false;
    closeLineMode();
    transcriptArea.value = "";
    scheduleSave();
    setStatus("Deleted line. Line mode closed because no lines remain.");
    return;
  }

  currentLineIndex = Math.max(0, Math.min(currentLineIndex, sourceLines.length - 1));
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
  const outputText = data.output_text;
  if (!outputText || typeof outputText !== "string") {
    throw new Error("Model response did not include output_text.");
  }

  return outputText.trim();
}

async function renderPdfFirstPage(file) {
  if (!window.pdfjsLib) {
    throw new Error("PDF library is not loaded.");
  }

  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.8.69/pdf.worker.min.js";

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

  const letters = (sample.match(/[A-Za-zÅÄÖåäö]/g) || []).length;
  const digits = (sample.match(/[0-9]/g) || []).length;
  const symbols = (sample.match(/[^A-Za-zÅÄÖåäö0-9\s.,;:!?'"()\-\n]/g) || []).length;
  const words = (sample.match(/[A-Za-zÅÄÖåäö]{2,}/g) || []);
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
  const input = rotateCanvas(base, deskewAngle);
  const result = await worker.recognize(input);
  const text = (result?.data?.text || "").trim();
  const sanity = getSanityScore(text, languageHint);
  return {
    result,
    psm,
    mode,
    score: scoreOcrResult(result, languageHint),
    text,
    confidence: getResultConfidence(result),
    sanity,
  };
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

async function getOcrWorker(language, logger) {
  if (ocrWorker && ocrWorkerLang === language) {
    return ocrWorker;
  }

  if (ocrWorker) {
    await ocrWorker.terminate();
    ocrWorker = null;
    ocrWorkerLang = "";
  }

  ocrWorker = await window.Tesseract.createWorker(language, 1, { logger });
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
  const scaleX = imgRect.width / scanImage.naturalWidth;
  const scaleY = imgRect.height / scanImage.naturalHeight;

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
    activeBlockIndicator.textContent = `Block ${currentFocusAnnotation.index + 1} / ${sequenceRects.length}`;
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
  return null;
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
  if (currentFocusAnnotation?.type === "sequence" && currentFocusLineIndex !== null && currentFocusLineIndex >= 0) {
    const local = getLocalLineInfo(currentFocusLineIndex, currentFocusAnnotation.index);
    if (local && local.total > 0) {
      y = overlay.top + ((local.localIndex + 0.5) / local.total) * overlay.height;
    }
  }
  readingGuide.style.top = `${y}px`;

  if (readingGuideLabel) {
    if (currentFocusAnnotation?.type === "sequence") {
      if (currentFocusLineIndex !== null && currentFocusLineIndex >= 0) {
        const local = getLocalLineInfo(currentFocusLineIndex, currentFocusAnnotation.index);
        if (local) {
          readingGuideLabel.textContent = `Block ${currentFocusAnnotation.index + 1} • Row ${local.localIndex + 1}/${local.total} (L${currentFocusLineIndex + 1})`;
        } else {
          readingGuideLabel.textContent = `Block ${currentFocusAnnotation.index + 1} • L${currentFocusLineIndex + 1}`;
        }
      } else {
        readingGuideLabel.textContent = `Block ${currentFocusAnnotation.index + 1}`;
      }
    } else if (currentFocusAnnotation?.type === "region") {
      readingGuideLabel.textContent = "Text Area";
    } else {
      readingGuideLabel.textContent = "Focus";
    }
  }
  if (readingGuideLineNo) {
    readingGuideLineNo.textContent =
      currentFocusLineIndex !== null && currentFocusLineIndex >= 0 ? `L${currentFocusLineIndex + 1}` : "L-";
  }
  if (readingGuideArrow) {
    readingGuideArrow.textContent = "▶";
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
  button.textContent = "x";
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

  if (zoomLevel < 2) {
    zoomLevel = 2;
    applyZoom();
  }

  const targetX = rect.x * zoomLevel + (rect.w * zoomLevel) / 2 - imageFrame.clientWidth / 2;
  let targetY;
  if (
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
      setFocusAnnotation(null);
      return;
    }
    const local = getLocalLineInfo(lineIndex, idx);
    focusRectInSource(
      sequenceRects[idx],
      local ? { localLineIndex: local.localIndex, localTotalLines: local.total } : {}
    );
    setSelectedAnnotation({ type: "sequence", index: idx });
    setFocusAnnotation({ type: "sequence", index: idx });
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

    const editedCount = getBlockEditedCount(index);
    if (editedCount > 0) {
      const editedBadge = document.createElement("div");
      editedBadge.className = "block-cube-edited";
      editedBadge.textContent = `E${editedCount}`;
      editedBadge.title = `${editedCount} manually edited line(s)`;
      cube.appendChild(editedBadge);
    }

    const actions = document.createElement("div");
    actions.className = "block-cube-actions";

    const up = document.createElement("button");
    up.type = "button";
    up.textContent = "↑";
    up.title = "Move up";
    up.addEventListener("click", (event) => {
      event.stopPropagation();
      reorderSequenceRects(index, Math.max(0, index - 1));
      renderAnnotations();
      scheduleSave();
    });

    const down = document.createElement("button");
    down.type = "button";
    down.textContent = "↓";
    down.title = "Move down";
    down.addEventListener("click", (event) => {
      event.stopPropagation();
      reorderSequenceRects(index, Math.min(sequenceRects.length - 1, index + 1));
      renderAnnotations();
      scheduleSave();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "x";
    del.title = "Delete block";
    del.addEventListener("click", (event) => {
      event.stopPropagation();
      removeAnnotation({ type: "sequence", index }, "Text-order block removed.");
    });

    actions.appendChild(up);
    actions.appendChild(down);
    actions.appendChild(del);

    cube.appendChild(num);
    cube.appendChild(actions);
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

    const actions = document.createElement("div");
    actions.className = "block-cube-actions";

    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "x";
    del.title = "Delete ignore block";
    del.addEventListener("click", (event) => {
      event.stopPropagation();
      removeAnnotation({ type: "exclude", index }, "Ignore area removed.");
    });

    actions.appendChild(del);
    cube.appendChild(num);
    cube.appendChild(actions);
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
    box.appendChild(createDeleteButton({ type: "exclude", index }, "Remove ignore area"));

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
    box.appendChild(createDeleteButton({ type: "region", index: 0 }, "Remove text area"));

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
    const editedCount = getBlockEditedCount(index);
    if (lineModeActive && sourceLines.length > 0) {
      const range = getLineRangeForBlock(index, sequenceRects.length, sourceLines.length);
      const stats = getBlockLineStats(index);
      if (stats && range) {
        label.textContent = `${index + 1} • R1-${stats.total} (L${range.start}-${range.end})${editedCount > 0 ? ` • E${editedCount}` : ""}`;
      } else if (range) {
        label.textContent = `${index + 1} • L${range.start}-${range.end}${editedCount > 0 ? ` • E${editedCount}` : ""}`;
      } else {
        label.textContent = `${index + 1}${editedCount > 0 ? ` • E${editedCount}` : ""}`;
      }
    } else {
      label.textContent = `${index + 1}${editedCount > 0 ? ` • E${editedCount}` : ""}`;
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
    box.appendChild(createDeleteButton({ type: "sequence", index }, "Remove text-order block"));

    annotationLayer.appendChild(box);
  });

  updateReadingGuide();
  renderBlockList();
  renderIgnoreList();
  updateGuideUI();
}

function setActiveTool(nextTool) {
  activeTool = activeTool === nextTool ? "none" : nextTool;

  imageFrame.classList.toggle("draw-on", activeTool !== "none");
  toggleSnipBtn.textContent = activeTool === "snip" ? "Snip: ON" : "Snip Tool";
  toggleExcludeBtn.textContent = activeTool === "exclude" ? "Ignore Area: ON" : "Ignore Area";
  toggleRegionBtn.textContent = activeTool === "region" ? "Mark Text Area: ON" : "Mark Text Area";
  toggleSequenceBtn.textContent = activeTool === "sequence" ? "Text Order: ON" : "Text Order Mode";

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

imageInput.addEventListener("change", async () => {
  const file = imageInput.files?.[0];
  if (!file) {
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

    scanImage.src = imageSrc;
    scanImage.style.display = "block";
    placeholderText.style.display = "none";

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

    const selectedDocLanguage = await askDocumentLanguage(ocrLangSelect.value || "eng+swe");
    ocrLangSelect.value = selectedDocLanguage;
    setStatus(`Loaded source: ${currentImageName}. OCR language: ${selectedDocLanguage}`);
    scheduleSave();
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
  deskewAngle = Number(deskewAngleRange.value) || 0;
  deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
  scheduleSave();
});

autoStraightenBtn.addEventListener("click", () => {
  if (!scanImage.src) {
    setStatus("Load an image first before straighten detection.");
    return;
  }
  const probeRect = pickDeskewProbeRect();
  const probeCanvas = buildOcrCanvas(probeRect, autoPrepToggle.checked);
  deskewAngle = estimateBestDeskewAngle(probeCanvas);
  deskewAngleRange.value = String(deskewAngle);
  deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
  scheduleSave();
  setStatus(`Detected straighten angle: ${deskewAngle.toFixed(1)}°. This is applied during OCR.`);
});

resetEnhanceBtn.addEventListener("click", resetImageTools);

zoomInBtn.addEventListener("click", () => {
  zoomLevel = Math.min(zoomLevel + 0.1, 4);
  applyZoom();
  scheduleSave();
});

zoomOutBtn.addEventListener("click", () => {
  zoomLevel = Math.max(zoomLevel - 0.1, 0.3);
  applyZoom();
  scheduleSave();
});

resetZoomBtn.addEventListener("click", () => {
  zoomLevel = 1;
  applyZoom();
  scheduleSave();
});

runOcrBtn.addEventListener("click", async () => {
  if (!scanImage.src) {
    setStatus("Please upload an image or PDF first.");
    return;
  }

  if (!window.Tesseract) {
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
    const language = ocrLangSelect.value || "eng+swe";
    const psmMode = psmSelect.value || "4";

    if (autoDeskewToggle.checked) {
      const probeRect = pickDeskewProbeRect();
      const probeCanvas = buildOcrCanvas(probeRect, autoPrepToggle.checked);
      deskewAngle = estimateBestDeskewAngle(probeCanvas);
      deskewAngleRange.value = String(deskewAngle);
      deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
      setStatus(`OCR straighten angle: ${deskewAngle.toFixed(1)}°`);
    }

    const logger = (message) => {
      if (message.status === "recognizing text" && typeof message.progress === "number") {
        ocrProgress.value = message.progress;
        setStatus(`OCR in progress: ${Math.round(message.progress * 100)}%`);
      } else if (message.status) {
        setStatus(message.status);
      }
    };

    const worker = await getOcrWorker(language, logger);

    const extractWithLanguage = async (lang) => {
      const localWorker = await getOcrWorker(lang, logger);
      let extractedText = "";
      let localPending = null;
      const blockReports = [];

      if (sequenceRects.length > 0) {
        const parts = [];
        const mappedLines = [];
        const mappedEdited = [];
        const mappedKinds = [];
        const mappedBlockRefs = [];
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
            const blockLines = splitLines(part);
            blockLines.forEach((line) => {
              const parsed = parseLineKind(line);
              mappedLines.push(line);
              mappedEdited.push(parsed.text);
              mappedKinds.push(parsed.kind === "normal" ? classifyLineKindHeuristic(parsed.text) : parsed.kind);
              mappedBlockRefs.push(i);
            });
          }
          ocrProgress.value = (i + 1) / sequenceRects.length;
        }
        extractedText = parts.join("\n\n");
        if (mappedLines.length) {
          localPending = {
            lines: mappedLines,
            edited: mappedEdited,
            kinds: mappedKinds,
            blockRefs: mappedBlockRefs,
          };
        }
      } else {
        const resultPack = await recognizeWithFallback(localWorker, null, Number(psmMode), lang);
        const result = resultPack.result;
        extractedText = (result?.data?.text || "").trim();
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
    let { extractedText: extracted, localPending, blockReports } = await extractWithLanguage(language);
    pendingLineModeInit = localPending;

    let sanity = getSanityScore(extracted, language);
    if (extracted && sanity < 34 && language !== "eng+swe") {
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

    if (OCR_QUALITY_FIRST && extracted && language.includes("swe")) {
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
    if (!extracted) {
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
      qualityMode: OCR_QUALITY_FIRST,
    });

    if (!extracted) {
      setStatus("No text detected. Try Text Order Mode, lower threshold, or disable Auto OCR Prep.");
    } else {
      transcriptArea.value = extracted;
      ocrProgress.value = 1;
      setStatus("OCR complete. You can now edit manually.");
      enterLineMode();
      scheduleSave();
    }
  } catch (error) {
    setStatus(`OCR failed: ${error.message}`);
  } finally {
    runOcrBtn.disabled = false;
  }
});

runAiCleanupBtn.addEventListener("click", async () => {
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
      setLineStateFromTranscript(transcriptArea.value);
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
  const text = transcriptArea.value.trim();
  if (!text) {
    setStatus("Add transcript text before structure assist.");
    return;
  }

  const structured = structureAssistLocal(transcriptArea.value);
  transcriptArea.value = structured;
  if (lineModeActive) {
    setLineStateFromTranscript(transcriptArea.value);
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
  if (!lineModeActive || !sourceLines.length) {
    setStatus("Line mode must be active to mark heading.");
    return;
  }
  saveCurrentLineEdit();
  lineKinds[currentLineIndex] = (lineKinds[currentLineIndex] || "normal") === "heading" ? "normal" : "heading";
  renderLineMode();
  buildTranscriptFromLines();
  setStatus(lineKinds[currentLineIndex] === "heading" ? "Current line marked as heading." : "Current line marked as normal text.");
});

if (toggleSubheadingBtn) {
  toggleSubheadingBtn.addEventListener("click", () => {
    if (!lineModeActive || !sourceLines.length) {
      setStatus("Line mode must be active to mark subheading.");
      return;
    }
    saveCurrentLineEdit();
    lineKinds[currentLineIndex] = (lineKinds[currentLineIndex] || "normal") === "subheading" ? "normal" : "subheading";
    renderLineMode();
    buildTranscriptFromLines();
    setStatus(
      lineKinds[currentLineIndex] === "subheading"
        ? "Current line marked as subheading."
        : "Current line marked as normal text."
    );
  });
}

lineEditArea.addEventListener("input", scheduleSave);
lineEditArea.addEventListener("input", () => {
  if (/\r|\n/.test(lineEditArea.value)) {
    lineEditArea.value = lineEditArea.value.replace(/\r?\n+/g, " ").replace(/\s{2,}/g, " ");
  }
  if (lineModeActive) {
    followTypingFocus(currentLineIndex, sourceLines.length);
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
    saveCurrentLineEdit();
    buildTranscriptFromLines();
    goToNextLine();
    setStatus("Saved current line.");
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
ocrLangSelect.addEventListener("change", scheduleSave);
psmSelect.addEventListener("change", scheduleSave);
autoPrepToggle.addEventListener("change", scheduleSave);
ocrUseVisualToolsToggle.addEventListener("change", scheduleSave);
autoDeskewToggle.addEventListener("change", scheduleSave);
autoFollowToggle.addEventListener("change", () => {
  scheduleSave();
  if (autoFollowToggle.checked) {
    if (lineModeActive) {
      followTypingFocus(currentLineIndex, sourceLines.length);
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

guidePrevBtn.addEventListener("click", () => {
  guidedStep = clamp(guidedStep - 1, 1, 5);
  updateGuideUI();
});

guideNextBtn.addEventListener("click", () => {
  if (guidedStep === 1) {
    imageInput.click();
  } else if (guidedStep === 2) {
    setActiveTool("exclude");
  } else if (guidedStep === 3) {
    setActiveTool("sequence");
  } else if (guidedStep === 4) {
    runOcrBtn.click();
  } else if (guidedStep === 5) {
    if (!lineModeActive && transcriptArea.value.trim()) {
      enterLineMode();
    }
  }
  guidedStep = clamp(guidedStep + 1, 1, 5);
  updateGuideUI();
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

downloadTxtBtn.addEventListener("click", exportTxt);
downloadMdBtn.addEventListener("click", exportMd);
downloadDocBtn.addEventListener("click", exportDoc);
downloadPdfBtn.addEventListener("click", exportPdf);

clearBtn.addEventListener("click", () => {
  if (!window.confirm("Are you sure about this? This will clear current content from the workspace.")) {
    return;
  }
  transcriptArea.value = "";
  ocrProgress.value = 0;
  sourceLines = [];
  editedLines = [];
  lineKinds = [];
  lineBlockRefs = [];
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
    saveCurrentLineEdit();
    buildTranscriptFromLines();
    goToNextLine();
    setStatus("Saved current line.");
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
restoreSession();
deskewAngle = Number(deskewAngleRange.value) || 0;
deskewAngleLabel.textContent = `${deskewAngle.toFixed(1)}°`;
refreshProjectSelect();
const rememberedProject = localStorage.getItem(ACTIVE_PROJECT_KEY);
if (rememberedProject) {
  loadProjectByName(rememberedProject);
} else if (projectNameInput && !projectNameInput.value.trim()) {
  projectNameInput.value = "Untitled Project";
}
if (DEFAULT_LINE_MODE && !lineModeActive && splitLines(transcriptArea.value).length > 0) {
  enterLineMode();
}
applyImageFilters();
applyI18n();
applySimpleModeUI();
setActiveTool("none");
updateActiveBlockIndicator();
updateGuideUI();
setOcrReport(ocrRunReport);

if (!uiProfile.configured) {
  openSetupModal();
}

