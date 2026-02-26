# Glance

Professional screen pointer and canvas overlay for presentations, workshops, and screen sharing. Runs as a transparent always-on-top desktop overlay controlled from the system tray.

## Features

- **19 Pointer Types** - Spotlight, lasers, magnifier, blur effects, crosshairs, and more
- **Drawing Tools** - Annotate your screen with pen, shapes, and highlighting
- **Transparent Overlay** - Sits on top of all applications, click-through when inactive
- **System Tray** - All controls accessible from the tray icon
- **Customizable** - Adjust size, opacity, colors, and shortcuts via settings

## Getting Started

```bash
npm install
npm run electron:dev
```

## Building

```bash
npm run electron:build
```

Produces platform-specific installers in `dist/`:
- **Windows**: `.exe` (NSIS) and portable
- **macOS**: `.dmg` and `.zip`
- **Linux**: `.AppImage` and `.deb`

## Usage

### Keyboard Shortcuts
| Shortcut | Action |
|---|---|
| `Ctrl+Shift+G` | Toggle pointer overlay |
| `Left` / `Right` | Cycle pointer types |
| `Scroll` | Adjust pointer size |
| `Shift+Scroll` | Adjust pointer opacity |
| `Delete` | Remove last drawn path |

### System Tray
Right-click the Glance tray icon to toggle overlay, open settings, open canvas, or quit.

## License

MIT
