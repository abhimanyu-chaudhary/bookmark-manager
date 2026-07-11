# List Manager - Visual Bookmark Dashboard

List Manager is a premium, visual bookmark manager Chrome extension designed to transform your browser's **New Tab** page into a stunning, organized, and glassmorphic workspace. Inspired by visual category boards, it helps you structure your daily links and web workspace without the clutter of traditional browser lists.

---

## Key Features

- 📑 **Scrollable Page Categories**: Switch between workspaces (e.g. *Home*, *Dev & Code*, *Work*, *Daily*) using a sleek, top-horizontal scrollable capsule slider.
- 🗂️ **Masonry Boards**: Links are grouped into visual card "boards" that pack dynamically using a masonry-style columns layout to save space.
- 🛞 **Smooth Drag-and-Drop**: Rearrange links inside a board, move items between different boards, or drag entire boards to sort your categories.
- ⚡ **Instant Quick Save Hotkey**: Capture active browser tabs instantly by hitting `Cmd+Shift+Y` (Mac) or `Ctrl+Shift+Y` (Windows/Linux) without breaking your flow.
- 🖱️ **Context Menu integration**: Right-click anywhere on a webpage or a hyperlink and select *"Save page/link to List Manager"* to queue it to your dashboard.
- 🔗 **Browser Bookmark Importer**: Import your existing Chrome bookmarks recursively. Folder structures are automatically mapped into new visual boards.
- 👁️ **One-Click Privacy Mode**: Blur all link titles, domain tags, and favicon images with a single click—perfect for screen-sharing or presentation safety.
- 💾 **Local-First & Offline Preview**: Powered by local browser storage. Includes mock polyfills so you can double-click and test the dashboard standalone in any web browser without even installing the extension!

---

## Project Structure

```
bookmark-manager/
├── manifest.json       # Manifest V3 configurations & permissions
├── background.js      # Service Worker (global keyboard shortcuts & context menus)
├── popup.html         # Toolbar browser action popup (HTML)
├── popup.css          # Glassmorphic popup styling
├── popup.js           # popup interaction logic
├── newtab.html        # Main dashboard page layout
├── newtab.css         # Typography, HSL color variables, and masonry styles
├── newtab.js          # Core app controller & storage drivers
└── icons/
    └── icon.svg       # Vector brand logo asset
```

---

## Installation Guide (Local Developer Mode)

Since this extension is in unpacked format, you can easily run it in your Google Chrome browser:

1. **Clone or Download** this repository to your computer.
2. Open **Google Chrome** and navigate to `chrome://extensions/` by typing it into the address bar.
3. In the top-right corner of the Extensions page, toggle the **Developer mode** switch to **ON**.
4. In the top-left, click the **Load unpacked** button.
5. In the file explorer, select this workspace directory:
   `.../bookmark-manager`
6. The extension is now loaded! 
   - Open a **New Tab** (`Cmd+T` or `Ctrl+T`) to see your dashboard.
   - Click the jigsaw puzzle piece icon in Chrome's top toolbar, find **List Manager**, and click the Pin icon to keep it visible.

---

## How to Use

### 1. Adding a Bookmark
* **From a New Tab**: Click the `+` icon on any Board header to open the dialog, or click the Add Board button (grid icon on the right floating bar) to create a new board.
* **From the Toolbar Popup**: Click the pinned **List Manager** logo in the browser toolbar to save the current page, edit the title, and select the category page/board destination.
* **Via Keyboard Shortcut**: Press `Cmd+Shift+Y` (Mac) or `Ctrl+Shift+Y` (Windows/Linux) to save the tab instantly into a board named *"Quick Saves"*.
* **Via Right-Click**: Right-click on any webpage background or hyperlink and select *"Save to List Manager"*.

### 2. Customizing Appearance
* Click the **Settings Gear** (emerald green floating button on the bottom right) or the **Wallpaper Icon** (bottom-left) to select from curated linear/radial gradients, or input a custom high-resolution Unsplash image URL.

### 3. Reordering Items
* Drag any bookmark by clicking and holding the link title, then drop it into its new position or another board.
* Drag any board card by clicking and holding the card header to rearrange columns.

### 4. Backup & Restore
* Under **Settings** -> **Data & Integration**, you can export a `.json` backup file of your entire database or import a backup config to restore it on another computer.

---

## License

This project is open-source and free to customize for your own personal dashboard requirements.
