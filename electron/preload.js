const { contextBridge, ipcRenderer } = require('electron');

// Expose a small, safe API to the renderer process.
// contextIsolation is true and nodeIntegration is false, so the renderer
// cannot access Node or Electron directly — it must go through this bridge.
contextBridge.exposeInMainWorld('electronAPI', {
  /**
   * Ask the main process to save draft content to a file chosen by the user.
   * @param {string} content - The file content to write (e.g. HTML string).
   * @param {string} filename - Suggested default filename.
   * @returns {Promise<{success: boolean, filePath?: string, error?: string}>}
   */
  saveFile: (content, filename) => ipcRenderer.invoke('save-file', content, filename),
});
