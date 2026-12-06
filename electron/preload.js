"use strict";

// The page's only bridge to the desktop side: component status and the
// optional GLM-OCR setup. OCR itself goes through fetch("api/...").
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktop", {
  isDesktop: true,
  getComponents: () => ipcRenderer.invoke("components:status"),
  installOllama: () => ipcRenderer.invoke("components:install-ollama"),
  startOllama: () => ipcRenderer.invoke("components:start-ollama"),
  pullModel: () => ipcRenderer.invoke("components:pull-model"),
  cancel: () => ipcRenderer.invoke("components:cancel"),
  onProgress: (callback) => {
    const listener = (_event, data) => callback(data);
    ipcRenderer.on("components:progress", listener);
    return () => ipcRenderer.removeListener("components:progress", listener);
  },
});
