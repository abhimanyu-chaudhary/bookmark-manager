# List Manager — Visual Bookmark Dashboard

List Manager is a Manifest V3 Chrome extension that replaces your browser's **New Tab** page with organized, drag-and-drop bookmark boards.

- **Live Showcase & Download:** [bookmarks.selfmadeabhimanyu.com](https://bookmarks.selfmadeabhimanyu.com)
- **Standalone Browser Preview:** Open `newtab.html` directly in any browser (includes local storage polyfills).

---

## Screenshots

### Masonry Boards Workspace
![List Manager Dashboard](screenshots/dashboard.png)

### One-Click Privacy Mode
![List Manager Privacy Mode](screenshots/privacy-mode.png)

### Toolbar Quick-Save Popup
![List Manager Popup](screenshots/popup.png)

---

## Key Features

- **Workspace Pages:** Switch between categories (such as *Home*, *Dev & Code*, *Work*, and *Daily*) from the top bar.
- **Masonry Boards:** Links group into visual cards that pack into columns automatically.
- **Drag-and-Drop Sorting:** Reorder links inside a board, move links across boards, or rearrange boards.
- **Quick-Save Hotkey:** Press `Cmd+Shift+Y` (Mac) or `Ctrl+Shift+Y` (Windows/Linux) to save the active tab.
- **Right-Click Context Menu:** Save any page or link directly from Chrome's right-click menu.
- **Chrome Bookmark Importer:** Import existing Chrome bookmark folders into boards.
- **One-Click Privacy Mode:** Blur link titles, domains, and favicons when screen-sharing.
- **Local-First Storage:** Everything stays in your browser with zero external servers or accounts.

---

## Project Structure

```
bookmark-manager/
├── index.html          # Showcase landing page
├── downloads/          # Packaged unpacked extension (.zip)
├── screenshots/        # Dashboard, privacy mode, and popup screenshots
├── manifest.json       # Chrome Manifest V3 config
├── background.js       # Service worker (hotkeys & context menus)
├── popup.html / .css / .js
├── newtab.html / .css / .js
└── icons/              # Brand SVG + MV3 PNG icons (16, 32, 48, 128)
```

---

## How to Install in Chrome (Developer Mode)

1. Download **`downloads/list-manager-v1.0.0.zip`** (or clone this repo) and unzip it.
2. Open **`chrome://extensions`** in Chrome and enable **Developer mode** (top right).
3. Click **Load unpacked** and select the unzipped folder containing `manifest.json`.
