# Glance

Professional screen pointer and canvas tool for presentations, workshops, and screen sharing. Works anywhere on your desktop as a native application.

## Features

- **19 Pointer Types**: Spotlight, lasers, magnifier, blur effects, and more
- **Drawing Tools**: Annotate your screen with pen, shapes, and highlighting tools
- **Desktop Overlay**: Works on top of all applications (presentations, video calls, documents, etc.)
- **Customizable**: Adjust size, opacity, colors, and keyboard shortcuts
- **System Tray Integration**: Easy access from your system tray

## Development

### Web Version (Browser)
```bash
npm install
npm run dev
```

### Desktop App (Electron)
```bash
npm install
npm run electron:dev
```

## Building Desktop App

Build the desktop application for your platform:

```bash
npm run electron:build
```

This will create:
- **Windows**: `.exe` installer and portable version in `dist/`
- **macOS**: `.dmg` and `.zip` in `dist/`
- **Linux**: `.AppImage` and `.deb` in `dist/`

## Usage

### Keyboard Shortcuts
- **Ctrl+Shift+G**: Toggle pointer overlay on/off
- **← / →**: Switch between pointer types
- **Scroll**: Adjust pointer size
- **Shift + Horizontal Scroll**: Adjust pointer opacity
- **Delete**: Remove last drawn path

### System Tray
Right-click the Glance icon in your system tray to:
- Toggle overlay
- Open settings
- Open canvas
- Quit application

## Desktop App Features

The Electron desktop version includes:
- Transparent overlay window that stays on top of all applications
- Click-through when overlay is inactive
- System tray integration for easy control
- Global keyboard shortcuts (Ctrl+Shift+G)
- Works across all desktop applications

## License

MIT
