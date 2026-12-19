const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs');

let mainWindow = null;

// Create the main application window.
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, '../src/index.html'));

  // Open DevTools in development (optional). Remove for production builds.
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    // On macOS it's common to re-create a window when the dock icon is clicked.
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC handler: save draft content to a file chosen by the user.
// Renderer calls: window.electronAPI.saveFile(content, filename)
ipcMain.handle('save-file', async (event, content, filename) => {
  try {
    const result = await dialog.showSaveDialog(mainWindow, {
      defaultPath: filename || 'draft.txt',
      title: 'Save draft as file',
      filters: [
        { name: 'Text files', extensions: ['txt'] },
        { name: 'HTML files', extensions: ['html'] },
        { name: 'All files', extensions: ['*'] },
      ],
    });

    // User cancelled the save dialog.
    if (result.canceled || !result.filePath) {
      return { success: false, error: 'Save cancelled by user' };
    }

    await fs.promises.writeFile(result.filePath, content, 'utf8');

    return { success: true, filePath: result.filePath };
  } catch (err) {
    console.error('save-file IPC error:', err);
    return { success: false, error: err.message };
  }
});
