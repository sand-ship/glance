const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  setClickThrough: (clickThrough) => {
    ipcRenderer.send('set-click-through', clickThrough);
  },
  onToggleOverlay: (callback) => {
    ipcRenderer.on('toggle-overlay', (event, active) => callback(active));
  },
  onOpenSettings: (callback) => {
    ipcRenderer.on('open-settings', () => callback());
  },
  onOpenCanvas: (callback) => {
    ipcRenderer.on('open-canvas', () => callback());
  },
  notifyOverlayActive: (active) => {
    ipcRenderer.send('overlay-active', active);
  }
});
