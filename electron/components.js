"use strict";

// Optional components the desktop app can set up on request:
//   * Ollama (the local model runner) from ollama.com, verified by its
//     Authenticode signature before it runs
//   * the GLM-OCR model, pulled through Ollama's own API
//
// Tesseract needs nothing here: it ships inside the installer.

const fs = require("fs");
const path = require("path");
const { spawn, execFile } = require("child_process");

const OLLAMA_SETUP_URL = "https://ollama.com/download/OllamaSetup.exe";
const OLLAMA_SIGNER = "O=Ollama Inc."; // organisation in the signing certificate

function isFile(candidate) {
  try {
    return Boolean(candidate) && fs.statSync(candidate).isFile();
  } catch {
    return false;
  }
}

function findOllama() {
  const local = process.env.LOCALAPPDATA || "";
  const candidates = [
    path.join(local, "Programs", "Ollama", "ollama.exe"),
    "C:\\Program Files\\Ollama\\ollama.exe",
  ];
  for (const dir of String(process.env.PATH || "").split(path.delimiter).filter(Boolean)) {
    candidates.push(path.join(dir, "ollama.exe"));
  }
  return candidates.find(isFile) || null;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class Components {
  constructor(engines, tempDir) {
    this.engines = engines;
    this.tempDir = tempDir;
    this.controller = null;
  }

  async status() {
    const engines = await this.engines.status();
    const ollamaPath = findOllama();
    return { ...engines, ollama: { installed: Boolean(ollamaPath), path: ollamaPath || "", running: engines.glm.ollamaRunning } };
  }

  cancel() {
    if (this.controller) this.controller.abort();
  }

  begin() {
    if (this.controller) throw new Error("Another installation is already running.");
    this.controller = new AbortController();
    return this.controller.signal;
  }

  end() {
    this.controller = null;
  }

  async download(url, dest, signal, onProgress) {
    const response = await fetch(url, { signal, redirect: "follow" });
    if (!response.ok || !response.body) throw new Error(`Download failed (HTTP ${response.status}).`);
    const total = Number(response.headers.get("content-length")) || 0;
    const partial = `${dest}.part`;
    const file = fs.createWriteStream(partial);
    let completed = 0;
    let lastReport = 0;
    try {
      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        completed += value.length;
        if (!file.write(Buffer.from(value))) {
          await new Promise((resolve) => file.once("drain", resolve));
        }
        if (Date.now() - lastReport > 200) {
          lastReport = Date.now();
          onProgress({ phase: "download", completed, total });
        }
      }
      await new Promise((resolve, reject) => file.end((error) => (error ? reject(error) : resolve())));
    } catch (error) {
      file.destroy();
      fs.rmSync(partial, { force: true });
      throw error;
    }
    fs.renameSync(partial, dest);
    onProgress({ phase: "download", completed, total: total || completed });
  }

  verifySignature(file) {
    // Windows checks the Authenticode signature; only a valid signature from
    // Ollama Inc. is accepted before the installer is started.
    const script =
      "$s = Get-AuthenticodeSignature -LiteralPath $env:TG_VERIFY_FILE; " +
      "[pscustomobject]@{ status = [string]$s.Status; subject = [string]$s.SignerCertificate.Subject } | ConvertTo-Json -Compress";
    return new Promise((resolve, reject) => {
      execFile(
        "powershell.exe",
        ["-NoProfile", "-NonInteractive", "-Command", script],
        // The path goes in through the environment, never into the command text.
        { timeout: 60000, windowsHide: true, env: { ...process.env, TG_VERIFY_FILE: file } },
        (error, stdout) => {
          if (error) {
            reject(new Error("The installer's signature could not be checked."));
            return;
          }
          try {
            const result = JSON.parse(String(stdout).trim());
            if (result.status === "Valid" && String(result.subject).includes(OLLAMA_SIGNER)) {
              resolve(result.subject);
            } else {
              reject(new Error(`The downloaded installer is not signed by Ollama (${result.status}).`));
            }
          } catch {
            reject(new Error("The installer's signature could not be checked."));
          }
        }
      );
    });
  }

  async waitForOllama(signal, seconds) {
    for (let i = 0; i < seconds; i += 1) {
      if (signal && signal.aborted) throw new Error("Cancelled.");
      if (await this.engines.ollamaModels()) return true;
      await delay(1000);
    }
    return false;
  }

  async installOllama(onProgress) {
    const signal = this.begin();
    try {
      fs.mkdirSync(this.tempDir, { recursive: true });
      const setup = path.join(this.tempDir, "OllamaSetup.exe");
      onProgress({ phase: "download", completed: 0, total: 0 });
      await this.download(OLLAMA_SETUP_URL, setup, signal, onProgress);
      onProgress({ phase: "verify" });
      await this.verifySignature(setup);
      onProgress({ phase: "install" });
      // Ollama's own installer, with its own window; the user follows it.
      const code = await new Promise((resolve, reject) => {
        const child = spawn(setup, [], { windowsHide: false });
        child.on("error", reject);
        child.on("close", resolve);
      });
      fs.rmSync(setup, { force: true });
      if (code !== 0) throw new Error(`The Ollama installer ended without installing (exit ${code}).`);
      onProgress({ phase: "start" });
      if (!(await this.waitForOllama(signal, 5))) {
        await this.startOllama();
        await this.waitForOllama(signal, 60);
      }
      return this.status();
    } finally {
      this.end();
    }
  }

  async startOllama() {
    if (await this.engines.ollamaModels()) return this.status();
    const exe = findOllama();
    if (!exe) throw new Error("Ollama is not installed.");
    const tray = path.join(path.dirname(exe), "ollama app.exe");
    const child = isFile(tray)
      ? spawn(tray, [], { detached: true, stdio: "ignore" })
      : spawn(exe, ["serve"], { detached: true, stdio: "ignore", windowsHide: true });
    child.unref();
    await this.waitForOllama(null, 30);
    return this.status();
  }

  async pullModel(onProgress) {
    const signal = this.begin();
    try {
      if (!(await this.engines.ollamaModels())) {
        await this.startOllama();
      }
      const response = await fetch(`${this.engines.ollama}/api/pull`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: this.engines.glmModel, stream: true }),
        signal,
      });
      if (!response.ok || !response.body) {
        throw new Error(`Ollama: ${(await response.text().catch(() => "")).slice(0, 300) || `HTTP ${response.status}`}`);
      }
      // Ollama streams one JSON object per line; the large layer carries the bytes.
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const layers = new Map();
      let buffer = "";
      let lastReport = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let newline;
        while ((newline = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, newline).trim();
          buffer = buffer.slice(newline + 1);
          if (!line) continue;
          const event = JSON.parse(line);
          if (event.error) throw new Error(`Ollama: ${event.error}`);
          if (event.digest && event.total) {
            layers.set(event.digest, { total: event.total, completed: event.completed || 0 });
          }
          if (Date.now() - lastReport > 200 || event.status === "success") {
            lastReport = Date.now();
            let total = 0;
            let completed = 0;
            for (const layer of layers.values()) {
              total += layer.total;
              completed += layer.completed;
            }
            onProgress({ phase: "pull", status: event.status || "", completed, total });
          }
        }
      }
      return this.status();
    } finally {
      this.end();
    }
  }
}

module.exports = { Components, findOllama };
