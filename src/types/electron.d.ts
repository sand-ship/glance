export interface ElectronAPI {
  setClickThrough: (clickThrough: boolean) => void;
  onToggleOverlay: (callback: (active: boolean) => void) => void;
  onOpenSettings: (callback: () => void) => void;
  onOpenCanvas: (callback: () => void) => void;
  notifyOverlayActive: (active: boolean) => void;
}

declare global {
  interface Window {
    electron?: ElectronAPI;
  }
}

export {};
