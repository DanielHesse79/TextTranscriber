"use strict";

// The local OCR engines for the desktop app: the same /api/* contract as
// server.py, without Python.
//
//   * Tesseract: the copy bundled with the installer (resources/tesseract),
//     else an installed one. Language data from the bundle, ./tessdata or
//     Tesseract's own folder.
//   * GLM-OCR through Ollama on this computer.
//
// Nothing leaves the machine: images go to the local tesseract.exe over
// stdin and to Ollama on 127.0.0.1.

const fs = require("fs");
const path = require("path");
const { spawn, execFile } = require("child_process");

const DEFAULT_TESSERACT = "C:\\Program Files\\Tesseract-OCR\\tesseract.exe";
const GLM_PROMPT = "Text Recognition:"; // GLM-OCR's own recognition prompt
const LANG_PATTERN = /^[A-Za-z_]+(\+[A-Za-z_]+)*$/;

function isFile(candidate) {
  try {
    return Boolean(candidate) && fs.statSync(candidate).isFile();
  } catch {
    return false;
  }
}

function hasTraineddata(dir) {
  try {
    return Boolean(dir) && fs.readdirSync(dir).some((name) => name.endsWith(".traineddata"));
  } catch {
    return false;
  }
}

function onPath(exe) {
  const dirs = String(process.env.PATH || "").split(path.delimiter).filter(Boolean);
  for (const dir of dirs) {
    const candidate = path.join(dir, exe);
    if (isFile(candidate)) return candidate;
  }
  return null;
}

function decodeImage(dataUrl) {
  const text = String(dataUrl || "");
  const comma = text.indexOf(",");
  return Buffer.from(comma >= 0 ? text.slice(comma + 1) : text, "base64");
}

// Tesseract TSV to the word/line shape the app already uses (tesseract.js-like).
function parseTsv(tsv, seconds) {
  const rows = tsv.split(/\r?\n/);
  const header = (rows.shift() || "").split("\t");
  const col = (name) => header.indexOf(name);
  const idx = {
    level: col("level"), block: col("block_num"), par: col("par_num"), line: col("line_num"),
    left: col("left"), top: col("top"), width: col("width"), height: col("height"),
    conf: col("conf"), text: col("text"),
  };
  const words = [];
  const lines = new Map();
  for (const row of rows) {
    if (!row) continue;
    const cells = row.split("\t");
    if (cells[idx.level] !== "5") continue;
    const text = cells[idx.text] || "";
    if (!text.trim()) continue;
    const left = Number(cells[idx.left]);
    const top = Number(cells[idx.top]);
    const bbox = { x0: left, y0: top, x1: left + Number(cells[idx.width]), y1: top + Number(cells[idx.height]) };
    const conf = Math.max(0, Number(cells[idx.conf]) || 0);
    const key = [Number(cells[idx.block]), Number(cells[idx.par]), Number(cells[idx.line])];
    words.push({ text, confidence: conf, bbox });
    const id = key.join(":");
    const line = lines.get(id);
    if (!line) {
      lines.set(id, { key, words: [text], confs: [conf], bbox: { ...bbox } });
    } else {
      line.words.push(text);
      line.confs.push(conf);
      line.bbox = {
        x0: Math.min(line.bbox.x0, bbox.x0),
        y0: Math.min(line.bbox.y0, bbox.y0),
        x1: Math.max(line.bbox.x1, bbox.x1),
        y1: Math.max(line.bbox.y1, bbox.y1),
      };
    }
  }
  const ordered = Array.from(lines.values()).sort(
    (a, b) => a.key[0] - b.key[0] || a.key[1] - b.key[1] || a.key[2] - b.key[2]
  );
  // Line confidence: the mean of its words, as server.py gives it.
  const outLines = ordered.map((line) => ({
    text: line.words.join(" "),
    bbox: line.bbox,
    confidence: Math.round((line.confs.reduce((sum, c) => sum + c, 0) / line.confs.length) * 100) / 100,
  }));
  const confidence = words.length ? words.reduce((sum, w) => sum + w.confidence, 0) / words.length : 0;
  return {
    text: outLines.map((line) => line.text).join("\n"),
    confidence,
    words,
    lines: outLines,
    seconds: Math.round(seconds * 100) / 100,
  };
}

class Engines {
  constructor({ bundledDir, appDir, ollama, glmModel } = {}) {
    this.bundledDir = bundledDir || null;
    this.appDir = appDir || process.cwd();
    this.ollama = String(ollama || process.env.OLLAMA_HOST || "http://127.0.0.1:11434").replace(/\/+$/, "");
    if (!/^https?:\/\//.test(this.ollama)) this.ollama = `http://${this.ollama}`;
    this.glmModel = glmModel || "glm-ocr:latest";
    this.versionCache = new Map();
    this.locate();
  }

  // ---------- Tesseract ----------

  locate() {
    const bundledExe = this.bundledDir ? path.join(this.bundledDir, "tesseract.exe") : null;
    this.tesseract = [process.env.TESSERACT_EXE, bundledExe, DEFAULT_TESSERACT, onPath("tesseract.exe")].find(isFile) || null;
    this.bundled = Boolean(this.tesseract && bundledExe && path.resolve(this.tesseract) === path.resolve(bundledExe));
    const dirs = [
      this.bundledDir ? path.join(this.bundledDir, "tessdata") : null,
      path.join(this.appDir, "tessdata"),
      process.env.TESSDATA_PREFIX,
      this.tesseract ? path.join(path.dirname(this.tesseract), "tessdata") : null,
    ];
    this.tessdata = dirs.find(hasTraineddata) || null;
  }

  tesseractLanguages() {
    if (!this.tessdata) return [];
    try {
      return fs
        .readdirSync(this.tessdata)
        .filter((name) => name.endsWith(".traineddata"))
        .map((name) => name.slice(0, -".traineddata".length))
        .filter((code) => code !== "osd")
        .sort();
    } catch {
      return [];
    }
  }

  tesseractVersion() {
    if (!this.tesseract) return Promise.resolve("");
    if (this.versionCache.has(this.tesseract)) return Promise.resolve(this.versionCache.get(this.tesseract));
    return new Promise((resolve) => {
      execFile(this.tesseract, ["--version"], { timeout: 10000, windowsHide: true }, (error, stdout, stderr) => {
        const first = String(stdout || stderr || "").split(/\r?\n/)[0].trim();
        if (first) this.versionCache.set(this.tesseract, first);
        resolve(first);
      });
    });
  }

  runTesseract(image, lang, psm) {
    if (!this.tesseract || !this.tessdata) {
      return Promise.reject(new Error("Tesseract or its language data was not found."));
    }
    const language = String(lang || "swe");
    if (!LANG_PATTERN.test(language)) {
      return Promise.reject(new Error(`Unknown language code: ${language}`));
    }
    const available = this.tesseractLanguages();
    const missing = language.split("+").filter((code) => !available.includes(code));
    if (missing.length) {
      return Promise.reject(new Error(`Missing Tesseract language data: ${missing.join(", ")}`));
    }
    const mode = Math.min(13, Math.max(0, Math.round(Number(psm)) || 4));
    const args = [
      "stdin", "stdout",
      "--tessdata-dir", this.tessdata,
      "-l", language, "--psm", String(mode),
      "-c", "preserve_interword_spaces=1",
      // Set directly rather than through the "tsv" config file, which only
      // exists in Tesseract's own tessdata/configs folder.
      "-c", "tessedit_create_tsv=1",
    ];
    const started = Date.now();
    return new Promise((resolve, reject) => {
      const child = spawn(this.tesseract, args, { windowsHide: true });
      const out = [];
      const err = [];
      const timer = setTimeout(() => child.kill(), 300000);
      child.stdout.on("data", (chunk) => out.push(chunk));
      child.stderr.on("data", (chunk) => err.push(chunk));
      child.on("error", (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.on("close", (code) => {
        clearTimeout(timer);
        if (code !== 0) {
          reject(new Error(Buffer.concat(err).toString("utf8").trim() || `Tesseract failed (exit ${code}).`));
          return;
        }
        resolve(parseTsv(Buffer.concat(out).toString("utf8"), (Date.now() - started) / 1000));
      });
      child.stdin.on("error", () => {}); // reported through "close"
      child.stdin.end(image);
    });
  }

  // ---------- GLM-OCR via Ollama ----------

  async ollamaModels() {
    try {
      const response = await fetch(`${this.ollama}/api/tags`, { signal: AbortSignal.timeout(3000) });
      if (!response.ok) return null;
      const data = await response.json();
      return (data.models || []).map((m) => m.name || "");
    } catch {
      return null; // not running
    }
  }

  async runGlm(image, prompt) {
    const body = {
      model: this.glmModel,
      stream: false,
      options: { temperature: 0, num_ctx: 16384 },
      messages: [{ role: "user", content: prompt || GLM_PROMPT, images: [image.toString("base64")] }],
    };
    const started = Date.now();
    let response;
    try {
      response = await fetch(`${this.ollama}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(600000),
      });
    } catch {
      throw new Error(`Ollama is not reachable at ${this.ollama}.`);
    }
    if (!response.ok) {
      throw new Error(`Ollama: ${(await response.text()).slice(0, 300)}`);
    }
    const data = await response.json();
    return {
      text: (data.message && data.message.content) || "",
      seconds: Math.round((Date.now() - started) / 10) / 100,
      model: this.glmModel,
    };
  }

  async status() {
    const [models, version] = await Promise.all([this.ollamaModels(), this.tesseractVersion()]);
    return {
      tesseract: {
        available: Boolean(this.tesseract && this.tessdata),
        bundled: this.bundled,
        path: this.tesseract || "",
        version,
        tessdata: this.tessdata || "",
        languages: this.tesseractLanguages(),
      },
      glm: {
        available: Boolean(models && models.includes(this.glmModel)),
        model: this.glmModel,
        ollama: this.ollama,
        ollamaRunning: Boolean(models),
      },
    };
  }

  // ---------- HTTP-like API for the app:// protocol ----------

  async handle(request, route) {
    const json = (status, payload) =>
      new Response(JSON.stringify(payload), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
      });
    try {
      if (route === "/api/engines" && request.method === "GET") {
        return json(200, await this.status());
      }
      if ((route === "/api/tesseract" || route === "/api/glm") && request.method === "POST") {
        const payload = await request.json();
        const image = decodeImage(payload.image);
        if (!image.length) return json(413, { error: "Image missing." });
        const result =
          route === "/api/tesseract"
            ? await this.runTesseract(image, payload.lang, payload.psm)
            : await this.runGlm(image, payload.prompt);
        return json(200, result);
      }
      return json(404, { error: "Unknown endpoint." });
    } catch (error) {
      return json(500, { error: String((error && error.message) || error) });
    }
  }
}

module.exports = { Engines, parseTsv };
