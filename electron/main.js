"use strict";

const { app, BrowserWindow, protocol, net, ipcMain, shell } = require("electron");
const path = require("path");
const { pathToFileURL } = require("url");
const { Engines } = require("./engines");
const { Components } = require("./components");

// The page is served from app://textgranskning/ rather than file://, so ES
// modules, workers and fetch("api/...") behave as under server.py, and the
// local engines answer on the same relative /api/* paths.
const SCHEME = "app";
const HOST = "textgranskning";
const APP_ROOT = path.join(__dirname, "..");
const MAX_BODY = 60 * 1024 * 1024;
const SMOKE = process.env.TEXTGRANSKNING_SMOKE === "1";

protocol.registerSchemesAsPrivileged([
  { scheme: SCHEME, privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } },
]);

if (!SMOKE && !app.requestSingleInstanceLock()) {
  app.quit();
}

let mainWindow = null;
let engines = null;
let components = null;

function bundledTesseractDir() {
  // Packaged: resources/tesseract. Development: build/tesseract from scripts/prepare-tesseract.js.
  return app.isPackaged ? path.join(process.resourcesPath, "tesseract") : path.join(APP_ROOT, "build", "tesseract");
}

async function serve(request) {
  const url = new URL(request.url);
  if (url.host !== HOST) {
    return new Response("Not found", { status: 404 });
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  if (pathname.startsWith("/api/")) {
    const length = Number(request.headers.get("content-length") || 0);
    if (length > MAX_BODY) {
      return new Response(JSON.stringify({ error: "Image too large." }), { status: 413 });
    }
    return engines.handle(request, pathname);
  }
  if (pathname === "/") pathname = "/index.html";
  const file = path.normalize(path.join(APP_ROOT, pathname));
  if (!file.startsWith(APP_ROOT + path.sep)) {
    return new Response("Forbidden", { status: 403 });
  }
  return net.fetch(pathToFileURL(file).toString());
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    show: !SMOKE,
    backgroundColor: "#f4efe5",
    title: "Textgranskning",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Links open in the user's browser; the window itself never leaves the app.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(`${SCHEME}://${HOST}/`)) {
      event.preventDefault();
      if (/^https:\/\//.test(url)) shell.openExternal(url);
    }
  });

  mainWindow.loadURL(`${SCHEME}://${HOST}/index.html`);
  if (SMOKE) runSmokeTest(mainWindow);
}

function registerIpc() {
  const progress = (event) => (data) => {
    if (!event.sender.isDestroyed()) event.sender.send("components:progress", data);
  };
  ipcMain.handle("components:status", () => components.status());
  ipcMain.handle("components:install-ollama", (event) => components.installOllama(progress(event)));
  ipcMain.handle("components:start-ollama", () => components.startOllama());
  ipcMain.handle("components:pull-model", (event) => components.pullModel(progress(event)));
  ipcMain.handle("components:cancel", () => components.cancel());
}

function checkForUpdates() {
  if (!app.isPackaged || SMOKE) return;
  try {
    const { autoUpdater } = require("electron-updater");
    autoUpdater.checkForUpdatesAndNotify().catch(() => {});
  } catch {
    // Updates are a convenience; the app works without them.
  }
}

// TEXTGRANSKNING_SMOKE=1: load the page hidden, ask the engines for their status
// and read a rendered test line with Tesseract, print the result and quit.
function runSmokeTest(win) {
  const fail = (message) => {
    console.log(JSON.stringify({ ok: false, error: message }));
    app.exit(1);
  };
  const timer = setTimeout(() => fail("timeout"), 90000);
  win.webContents.on("did-fail-load", (_e, code, description) => fail(`load failed: ${code} ${description}`));
  win.webContents.on("did-finish-load", async () => {
    try {
      const result = await win.webContents.executeJavaScript(`(async () => {
        await new Promise((r) => setTimeout(r, 1500));
        const engines = await (await fetch("api/engines")).json();
        const canvas = document.createElement("canvas");
        canvas.width = 900; canvas.height = 120;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 900, 120);
        ctx.fillStyle = "#000"; ctx.font = "48px serif";
        ctx.fillText("Stockholms stad den 14 maj", 30, 78);
        const response = await fetch("api/tesseract", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: canvas.toDataURL("image/png"), lang: "swe", psm: 7 }) });
        const ocr = await response.json();
        return {
          pdfjs: Boolean(window.pdfjsLib), jspdf: Boolean(window.jspdf), desktop: Boolean(window.desktop && window.desktop.isDesktop),
          engineOptions: Array.from(document.querySelectorAll("#ocrEngineSelect option")).map((o) => o.value + (o.disabled ? ":off" : ":on")),
          tesseract: engines.tesseract, glm: engines.glm, ocrText: ocr.text, ocrError: ocr.error || null,
          fonts: (await document.fonts.ready, Array.from(document.fonts).filter((f) => f.status === "loaded").map((f) => f.family)),
        };
      })()`);
      clearTimeout(timer);
      console.log(JSON.stringify({ ok: !result.ocrError && Boolean(result.ocrText), ...result }));
      if (process.env.TEXTGRANSKNING_SHOT) {
        // A picture of the window with the engines panel open, for checking the build by eye.
        await win.webContents.executeJavaScript("openComponentsModal(); new Promise((r) => setTimeout(r, 1500))");
        const image = await win.webContents.capturePage();
        require("fs").writeFileSync(process.env.TEXTGRANSKNING_SHOT, image.toPNG());
      }
      app.exit(0);
    } catch (error) {
      fail(String(error && error.message ? error.message : error));
    }
  });
}

app.on("second-instance", () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});

app.whenReady().then(() => {
  engines = new Engines({ bundledDir: bundledTesseractDir(), appDir: APP_ROOT });
  components = new Components(engines, path.join(app.getPath("temp"), "textgranskning"));
  protocol.handle(SCHEME, serve);
  registerIpc();
  createWindow();
  checkForUpdates();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
