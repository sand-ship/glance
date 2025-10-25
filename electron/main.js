const { app, BrowserWindow, Tray, Menu, ipcMain, globalShortcut, screen } = require('electron');
const path = require('path');

let mainWindow = null;
let tray = null;
let isOverlayActive = false;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    transparent: false,
    frame: true,
    alwaysOnTop: false,
    skipTaskbar: false,
    resizable: true,
    movable: true,
    fullscreen: false,
    hasShadow: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createTray() {
  const iconPath = path.join(__dirname, 'icon.png');
  try {
    tray = new Tray(iconPath);
  } catch (error) {
    console.warn('Could not create tray icon:', error.message);
    return;
  }

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Toggle Overlay (Ctrl+Shift)',
      click: () => {
        toggleOverlay();
      }
    },
    {
      label: 'Show Settings',
      click: () => {
        if (mainWindow) {
          mainWindow.webContents.send('open-settings');
        }
      }
    },
    {
      label: 'Open Canvas',
      click: () => {
        if (mainWindow) {
          mainWindow.webContents.send('open-canvas');
        }
      }
    },
    { type: 'separator' },
    {
      label: 'Quit Glance',
      click: () => {
        app.quit();
      }
    }
  ]);

  tray.setToolTip('Glance - Screen Pointer & Canvas');
  tray.setContextMenu(contextMenu);
}

function toggleOverlay() {
  isOverlayActive = !isOverlayActive;
  if (mainWindow) {
    mainWindow.webContents.send('toggle-overlay', isOverlayActive);
  }
}

ipcMain.on('set-click-through', (event, clickThrough) => {
  if (mainWindow) {
    mainWindow.setIgnoreMouseEvents(clickThrough, { forward: true });
  }
});

ipcMain.on('overlay-active', (event, active) => {
  isOverlayActive = active;
});

app.whenReady().then(() => {
  createWindow();
  createTray();

  globalShortcut.register('CommandOrControl+Shift+G', () => {
    toggleOverlay();
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});
