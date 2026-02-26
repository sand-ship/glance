const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  setClickThrough: (clickThrough) => {
    ipcRenderer.send('set-click-through', clickThrough);
  },
  onToggleOverlay: (callback) => {
    ipcRenderer.removeAllListeners('toggle-overlay');
    ipcRenderer.on('toggle-overlay', (_event, active) => callback(active));
  },
  onOpenSettings: (callback) => {
    ipcRenderer.removeAllListeners('open-settings');
    ipcRenderer.on('open-settings', () => callback());
  },
  onOpenCanvas: (callback) => {
    ipcRenderer.removeAllListeners('open-canvas');
    ipcRenderer.on('open-canvas', () => callback());
  },
  notifyOverlayActive: (active) => {
    ipcRenderer.send('overlay-active', active);
  }
});
