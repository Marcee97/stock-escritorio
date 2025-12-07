import { app, BrowserWindow } from "electron";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function startBackend() {
  const backendPath = app.isPackaged
    ? path.join(process.resourcesPath, "backend", "index.js")
    : path.join(__dirname, "backend", "index.js");

  spawn("node", [backendPath], {
    stdio: "inherit",
    shell: true
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
    preload: path.join(__dirname, "preload.js"),
    contextIsolation: true,
    nodeIntegration: false
}
  });

 const htmlPath = app.isPackaged
  ? path.join(__dirname, "index.html") // dentro de app.asar
  : path.join(__dirname, "index.html");


  win.loadFile(htmlPath);
}

app.whenReady().then(() => {
  startBackend();
  createWindow();
});
