import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import * as url from 'url';

const isDev = !app.isPackaged;

let win: BrowserWindow | null = null;

async function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    await win.loadURL('http://localhost:3000');
    win.webContents.openDevTools({ mode: 'detach' });
  } else {
    // load the static Next export (dist/renderer/index.html packed as a resource)
    const indexPath = url.pathToFileURL(
      path.join(process.resourcesPath, 'renderer', 'index.html')
    ).toString();
    await win.loadURL(indexPath);
  }
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });