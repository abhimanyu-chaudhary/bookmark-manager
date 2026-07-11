// Polyfill chrome APIs for local browser testing
if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.local) {
  const DEFAULT_WALPAPER = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop";

  window.chrome = {
    runtime: {
      id: "mock-extension-id",
      getURL: (path) => path
    },
    storage: {
      local: {
        get: (keys, callback) => {
          let result = {};
          const processKey = (k) => {
            const val = localStorage.getItem(`mock_chrome_${k}`);
            result[k] = val ? JSON.parse(val) : null;
          };
          if (Array.isArray(keys)) {
            keys.forEach(processKey);
          } else if (typeof keys === "string") {
            processKey(keys);
          } else {
            Object.keys(keys).forEach(k => {
              const val = localStorage.getItem(`mock_chrome_${k}`);
              result[k] = val ? JSON.parse(val) : keys[k];
            });
          }
          setTimeout(() => callback(result), 0);
        },
        set: (data, callback) => {
          Object.keys(data).forEach(k => {
            localStorage.setItem(`mock_chrome_${k}`, JSON.stringify(data[k]));
          });
          if (callback) setTimeout(callback, 0);
        },
        clear: (callback) => {
          for (let i = localStorage.length - 1; i >= 0; i--) {
            const key = localStorage.key(i);
            if (key.startsWith("mock_chrome_")) {
              localStorage.removeItem(key);
            }
          }
          if (callback) setTimeout(callback, 0);
        }
      }
    },
    tabs: {
      query: (options, callback) => {
        setTimeout(() => callback([{
          id: 1,
          title: "List Manager - A Visual Bookmark Dashboard",
          url: "https://github.com/list-manager"
        }]), 0);
      }
    },
    bookmarks: {
      getTree: (callback) => {
        setTimeout(() => callback([
          {
            id: "root",
            title: "Root",
            children: [
              {
                id: "bar",
                title: "Bookmarks Bar",
                children: [
                  { id: "1", title: "GitHub", url: "https://github.com" },
                  { id: "2", title: "Stack Overflow", url: "https://stackoverflow.com" },
                  {
                    id: "3",
                    title: "Dev Folders",
                    children: [
                      { id: "4", title: "MDN Web Docs", url: "https://developer.mozilla.org" },
                      { id: "5", title: "NPM Registry", url: "https://npmjs.com" }
                    ]
                  }
                ]
              }
            ]
          }
        ]), 0);
      }
    },
    notifications: {
      create: (options, callback) => {
        console.log("Mock Notification:", options.title, options.message);
        if (callback) callback();
      }
    }
  };
  
  // Initialize mock store if empty
  const mockPages = localStorage.getItem("mock_chrome_pages");
  if (!mockPages) {
    const DEFAULT_STATE = {
      pages: [
        {
          id: "page-home",
          title: "Home",
          icon: "inbox",
          boards: [
            {
              id: "board-workspace",
              title: "My Workspace",
              color: "hsl(142, 70%, 55%)",
              bookmarks: [
                { id: "h1", title: "Gmail", url: "https://mail.google.com", addedAt: Date.now() },
                { id: "h2", title: "Google Docs", url: "https://docs.google.com", addedAt: Date.now() },
                { id: "h3", title: "ChatGPT", url: "https://chatgpt.com", addedAt: Date.now() },
                { id: "h4", title: "Google Calendar", url: "https://calendar.google.com", addedAt: Date.now() },
                { id: "h5", title: "Notion", url: "https://notion.so", addedAt: Date.now() },
                { id: "h6", title: "WhatsApp Web", url: "https://web.whatsapp.com", addedAt: Date.now() },
                { id: "h7", title: "Google", url: "https://google.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-notes",
              title: "Notes & Docs",
              color: "hsl(210, 85%, 65%)",
              bookmarks: [
                { id: "h8", title: "Evernote", url: "https://evernote.com", addedAt: Date.now() },
                { id: "h9", title: "Obsidian Web", url: "https://obsidian.md", addedAt: Date.now() },
                { id: "h10", title: "Google Keep", url: "https://keep.google.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-comm",
              title: "Communication",
              color: "hsl(280, 85%, 65%)",
              bookmarks: [
                { id: "h11", title: "Slack", url: "https://slack.com", addedAt: Date.now() },
                { id: "h12", title: "Robinhood", url: "https://robinhood.com", addedAt: Date.now() },
                { id: "h13", title: "Discord", url: "https://discord.com", addedAt: Date.now() },
                { id: "h14", title: "Yahoo Finance", url: "https://finance.yahoo.com", addedAt: Date.now() },
                { id: "h15", title: "Zoom", url: "https://zoom.us", addedAt: Date.now() }
              ]
            },
            {
              id: "board-finance",
              title: "Finance",
              color: "hsl(45, 95%, 60%)",
              bookmarks: [
                { id: "h16", title: "PayPal", url: "https://paypal.com", addedAt: Date.now() },
                { id: "h17", title: "Wise", url: "https://wise.com", addedAt: Date.now() },
                { id: "h18", title: "Coinbase", url: "https://coinbase.com", addedAt: Date.now() },
                { id: "h19", title: "Telegram Web", url: "https://web.telegram.org", addedAt: Date.now() }
              ]
            },
            {
              id: "board-email",
              title: "Email & Calendar",
              color: "hsl(330, 80%, 65%)",
              bookmarks: [
                { id: "h20", title: "Outlook", url: "https://outlook.live.com", addedAt: Date.now() },
                { id: "h21", title: "Calendly", url: "https://calendly.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-cloud",
              title: "Cloud Storage",
              color: "hsl(180, 75%, 50%)",
              bookmarks: [
                { id: "h22", title: "Google Drive", url: "https://drive.google.com", addedAt: Date.now() },
                { id: "h23", title: "Dropbox", url: "https://dropbox.com", addedAt: Date.now() },
                { id: "h24", title: "OneDrive", url: "https://onedrive.live.com", addedAt: Date.now() },
                { id: "h25", title: "iCloud", url: "https://icloud.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-social",
              title: "Social Media",
              color: "hsl(30, 95%, 60%)",
              bookmarks: [
                { id: "h26", title: "Instagram", url: "https://instagram.com", addedAt: Date.now() },
                { id: "h27", title: "Twitter / X", url: "https://twitter.com", addedAt: Date.now() },
                { id: "h28", title: "LinkedIn", url: "https://linkedin.com", addedAt: Date.now() },
                { id: "h29", title: "Reddit", url: "https://reddit.com", addedAt: Date.now() },
                { id: "h30", title: "Threads", url: "https://threads.net", addedAt: Date.now() }
              ]
            },
            {
              id: "board-console",
              title: "Google Console",
              color: "hsl(0, 85%, 65%)",
              bookmarks: [
                { id: "h31", title: "Google Translate", url: "https://translate.google.com", addedAt: Date.now() },
                { id: "h32", title: "DeepL", url: "https://deepl.com", addedAt: Date.now() },
                { id: "h33", title: "Canva", url: "https://canva.com", addedAt: Date.now() },
                { id: "h34", title: "TinyPNG", url: "https://tinypng.com", addedAt: Date.now() },
                { id: "h35", title: "Remove.bg", url: "https://remove.bg", addedAt: Date.now() }
              ]
            },
            {
              id: "board-ai",
              title: "AI Tools",
              color: "hsl(210, 85%, 65%)",
              bookmarks: [
                { id: "h36", title: "Claude", url: "https://claude.ai", addedAt: Date.now() },
                { id: "h37", title: "Perplexity", url: "https://perplexity.ai", addedAt: Date.now() },
                { id: "h38", title: "Midjourney", url: "https://midjourney.com", addedAt: Date.now() },
                { id: "h39", title: "DALL-E", url: "https://openai.com/dall-e-3", addedAt: Date.now() },
                { id: "h40", title: "Gemini", url: "https://gemini.google.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-tasks",
              title: "Task Management",
              color: "hsl(142, 70%, 55%)",
              bookmarks: [
                { id: "h41", title: "Todoist", url: "https://todoist.com", addedAt: Date.now() },
                { id: "h42", title: "Tick Tick", url: "https://ticktick.com", addedAt: Date.now() },
                { id: "h43", title: "Any.do", url: "https://any.do", addedAt: Date.now() },
                { id: "h44", title: "Things", url: "https://culturedcode.com/things/", addedAt: Date.now() }
              ]
            },
            {
              id: "board-calls",
              title: "Video Calls",
              color: "hsl(280, 85%, 65%)",
              bookmarks: [
                { id: "h45", title: "Google Meet", url: "https://meet.google.com", addedAt: Date.now() },
                { id: "h46", title: "Microsoft Teams", url: "https://teams.microsoft.com", addedAt: Date.now() },
                { id: "h47", title: "Whereby", url: "https://whereby.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-weather",
              title: "Weather",
              color: "hsl(180, 75%, 50%)",
              bookmarks: [
                { id: "h48", title: "Weather.com", url: "https://weather.com", addedAt: Date.now() },
                { id: "h49", title: "AccuWeather", url: "https://accuweather.com", addedAt: Date.now() },
                { id: "h50", title: "Windy", url: "https://windy.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-maps",
              title: "Maps & Navigation",
              color: "hsl(30, 95%, 60%)",
              bookmarks: [
                { id: "h51", title: "Google Maps", url: "https://maps.google.com", addedAt: Date.now() }
              ]
            },
            {
              id: "board-crm",
              title: "CRM Tools",
              color: "hsl(0, 85%, 65%)",
              bookmarks: [
                { id: "h52", title: "Salesforce", url: "https://salesforce.com", addedAt: Date.now() },
                { id: "h53", title: "HubSpot", url: "https://hubspot.com", addedAt: Date.now() }
              ]
            }
          ]
        },
        { id: "page-dev", title: "Dev & Code", icon: "code", boards: [] },
        { id: "page-work-tab", title: "Work", icon: "briefcase", boards: [] },
        { id: "page-daily", title: "Daily", icon: "heart", boards: [] },
        { id: "page-news", title: "News & Reading", icon: "book", boards: [] },
        { id: "page-ent", title: "Entertainment", icon: "video", boards: [] },
        { id: "page-shop", title: "Shopping", icon: "shopping", boards: [] },
        { id: "page-learn", title: "Learning", icon: "compass", boards: [] },
        { id: "page-workspace-tab", title: "Workspace", icon: "folder", boards: [] }
      ],
      settings: {
        theme: "dark",
        wallpaper: DEFAULT_WALPAPER,
        privacyMode: false,
        currentPageId: "page-home"
      },
      trash: {
        bookmarks: [],
        boards: []
      }
    };
    
    Object.keys(DEFAULT_STATE).forEach(k => {
      localStorage.setItem(`mock_chrome_${k}`, JSON.stringify(DEFAULT_STATE[k]));
    });
  }
}

// List Manager - Main Dashboard Application Logic

document.addEventListener("DOMContentLoaded", () => {
  // --- STATE ---
  let pages = [];
  let settings = {};
  let trash = { bookmarks: [], boards: [] };
  
  let activePageId = null;
  let activeSearchQuery = "";
  
  // Drag and drop tracking
  let dragType = null; // 'bookmark' or 'board'
  let draggedBookmarkId = null;
  let draggedBoardId = null;
  let sourceBoardId = null;

  // --- SVG PATHS MAPPING FOR PAGES ---
  const ICON_MAP = {
    briefcase: `<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect x="2" y="6" width="20" height="14" rx="2"></rect>`,
    heart: `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>`,
    star: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>`,
    globe: `<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>`,
    book: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15z"></path>`,
    code: `<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>`,
    compass: `<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>`,
    terminal: `<polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line>`,
    shopping: `<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>`,
    video: `<polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>`,
    inbox: `<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>`,
    folder: `<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2 2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>`
  };

  const WALLPAPERS = [
    { name: "Green abstract", val: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop" },
    { name: "Cool Slate", val: "linear-gradient(135deg, #090d16 0%, #111827 50%, #1e1b4b 100%)" },
    { name: "Aurora Glow", val: "linear-gradient(135deg, #050b14 0%, #1a103c 40%, #2e0854 75%, #0d2b45 100%)" },
    { name: "Midnight Forest", val: "linear-gradient(135deg, #021a15 0%, #063e30 50%, #011410 100%)" },
    { name: "Cyberpunk Glow", val: "linear-gradient(135deg, #0b0214 0%, #160724 45%, #2a033f 75%, #580c2e 100%)" },
    { name: "Deep Cosmic", val: "linear-gradient(135deg, #020617 0%, #0f172a 100%)" }
  ];

  const HSL_COLORS = [
    "hsl(142, 70%, 55%)", // Green (default)
    "hsl(210, 85%, 65%)", // Blue
    "hsl(280, 85%, 65%)", // Purple
    "hsl(330, 80%, 65%)", // Pink
    "hsl(30, 95%, 60%)",  // Orange
    "hsl(0, 85%, 65%)",   // Red
    "hsl(180, 75%, 50%)",  // Cyan
    "hsl(45, 95%, 60%)"   // Yellow
  ];

  // --- UI SELECTORS ---
  const topTabsSlider = document.getElementById("top-tabs-slider");
  const sliderLeftBtn = document.getElementById("slider-left-btn");
  const sliderRightBtn = document.getElementById("slider-right-btn");
  const addPageTopBtn = document.getElementById("add-page-top-btn");
  
  const activePageTitle = document.getElementById("active-page-title");
  const boardsGrid = document.getElementById("boards-grid");
  const globalSearch = document.getElementById("global-search");
  const searchOverlay = document.getElementById("search-overlay");
  const searchTriggerBtn = document.getElementById("search-trigger-btn");
  const searchCloseBtn = document.getElementById("search-close-btn");
  
  const privacyToggleBtn = document.getElementById("privacy-toggle-btn");
  const privacyEyeOpen = document.getElementById("privacy-eye-open");
  const privacyEyeClosed = document.getElementById("privacy-eye-closed");
  
  const addBoardBtn = document.getElementById("add-board-btn");
  const exportTriggerBtn = document.getElementById("export-trigger-btn");
  const wpPickerTriggerBtn = document.getElementById("wp-picker-trigger-btn");

  // Modals
  const settingsModal = document.getElementById("settings-modal");
  const settingsTriggerBtn = document.getElementById("settings-trigger-btn");
  const settingsCloseBtn = document.getElementById("settings-close-btn");
  
  const trashModal = document.getElementById("trash-modal");
  const trashTriggerBtn = document.getElementById("trash-trigger-btn");
  const trashCloseBtn = document.getElementById("trash-close-btn");
  
  const bookmarkModal = document.getElementById("bookmark-modal");
  const bookmarkCloseBtn = document.getElementById("bookmark-close-btn");
  const bookmarkSaveBtn = document.getElementById("bookmark-save-btn");
  
  const iconModal = document.getElementById("icon-modal");
  const iconCloseBtn = document.getElementById("icon-close-btn");

  // --- INITIALIZATION ---
  function init() {
    loadState();
    setupEventListeners();
  }

  // --- DATABASE & STATE MANAGEMENT ---
  function loadState() {
    chrome.storage.local.get(["pages", "settings", "trash"], (result) => {
      if (result.pages && result.pages.length > 0) {
        pages = result.pages;
        settings = result.settings || { theme: "dark", wallpaper: WALLPAPERS[0].val, privacyMode: false };
        trash = result.trash || { bookmarks: [], boards: [] };
        
        activePageId = settings.currentPageId || pages[0].id;
        
        applySettings();
        render();
      } else {
        setTimeout(loadState, 200);
      }
    });
  }

  function saveState() {
    settings.currentPageId = activePageId;
    chrome.storage.local.set({ pages, settings, trash });
  }

  function applySettings() {
    // 1. Theme
    document.body.dataset.theme = settings.theme || "dark";

    // 2. Wallpaper
    const wallpaperBackdrop = document.getElementById("wallpaper-backdrop");
    const wpVal = settings.wallpaper || WALLPAPERS[0].val;
    if (wpVal.startsWith("linear") || wpVal.startsWith("radial")) {
      wallpaperBackdrop.style.backgroundImage = "none";
      wallpaperBackdrop.style.background = wpVal;
    } else {
      wallpaperBackdrop.style.background = "none";
      wallpaperBackdrop.style.backgroundImage = `url('${wpVal}')`;
    }

    // 3. Privacy mode
    if (settings.privacyMode) {
      document.body.classList.add("privacy-active");
      privacyEyeOpen.classList.add("hidden");
      privacyEyeClosed.classList.remove("hidden");
      privacyToggleBtn.classList.add("active");
    } else {
      document.body.classList.remove("privacy-active");
      privacyEyeOpen.classList.remove("hidden");
      privacyEyeClosed.classList.add("hidden");
      privacyToggleBtn.classList.remove("active");
    }
  }

  // --- RENDER UTILITIES ---
  function render() {
    renderTopSlider();
    renderBoards();
  }

  function renderTopSlider() {
    topTabsSlider.innerHTML = "";
    
    pages.forEach((page) => {
      const pageEl = document.createElement("div");
      pageEl.className = `top-page-item ${page.id === activePageId ? "active" : ""}`;
      pageEl.dataset.id = page.id;
      
      pageEl.innerHTML = `
        <span>${escapeHTML(page.title)}</span>
        <div class="page-item-actions">
          <button class="page-action-btn edit-icon-btn" title="Choose Icon">
            <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </button>
          <button class="page-action-btn delete-btn" title="Delete Category">
            <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      `;

      pageEl.addEventListener("click", (e) => {
        if (e.target.closest(".page-action-btn")) return;
        activePageId = page.id;
        render();
        saveState();
        
        // Reset search triggers
        searchOverlay.classList.add("hidden");
        searchTriggerBtn.classList.remove("active");
        globalSearch.value = "";
        activeSearchQuery = "";
      });

      pageEl.querySelector(".edit-icon-btn").addEventListener("click", () => {
        openIconPicker(page.id);
      });

      pageEl.querySelector(".delete-btn").addEventListener("click", () => {
        deletePage(page.id);
      });

      topTabsSlider.appendChild(pageEl);
    });

    const activePage = pages.find(p => p.id === activePageId) || pages[0];
    if (activePage) {
      activePageTitle.textContent = activePage.title;
      activePageId = activePage.id;
      
      // Auto-scroll selected tab into view center
      const activeTabEl = topTabsSlider.querySelector(`.top-page-item[data-id="${activePageId}"]`);
      if (activeTabEl) {
        topTabsSlider.scrollTo({
          left: activeTabEl.offsetLeft - topTabsSlider.offsetWidth / 2 + activeTabEl.offsetWidth / 2,
          behavior: "smooth"
        });
      }
    }
  }

  function renderBoards() {
    boardsGrid.innerHTML = "";
    
    const activePage = pages.find(p => p.id === activePageId);
    if (!activePage) return;

    if (!activePage.boards || activePage.boards.length === 0) {
      boardsGrid.innerHTML = `
        <div class="empty-board-indicator" style="grid-column: 1/-1; padding: 64px 0; width: 100%;">
          <div style="text-align: center; color: var(--text-muted); width: 100%;">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.35;">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
            <h3 style="margin-top: 16px; font-weight: 600; color: #fff;">No boards in this category</h3>
            <p style="margin-top: 4px; font-size: 13px;">Click the Add Board icon (third button on the right) to start organizing.</p>
          </div>
        </div>
      `;
      return;
    }

    activePage.boards.forEach((board) => {
      const boardEl = document.createElement("div");
      boardEl.className = "board-card";
      boardEl.dataset.id = board.id;
      boardEl.draggable = true;

      const accentColor = board.color || HSL_COLORS[0];

      let filteredBookmarks = board.bookmarks || [];
      if (activeSearchQuery) {
        filteredBookmarks = filteredBookmarks.filter(b => 
          b.title.toLowerCase().includes(activeSearchQuery) || 
          b.url.toLowerCase().includes(activeSearchQuery)
        );
        if (filteredBookmarks.length === 0 && !board.title.toLowerCase().includes(activeSearchQuery)) {
          return; // Hide empty boards during search if no query fits
        }
      }

      boardEl.innerHTML = `
        <div class="board-header">
          <div class="board-header-left">
            <span class="board-color-indicator" style="background: ${accentColor};" title="Change color"></span>
            <span class="board-title" contenteditable="true" title="Click to rename board">${escapeHTML(board.title)}</span>
          </div>
          <div class="board-header-actions">
            <button class="board-action-btn add-link-btn" title="Add Bookmark">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
            <button class="board-action-btn delete delete-board-btn" title="Delete Board">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div class="bookmarks-list" data-board-id="${board.id}">
          <!-- Bookmarks populated dynamically -->
        </div>
      `;

      const titleEl = boardEl.querySelector(".board-title");
      titleEl.addEventListener("blur", () => {
        const newTitle = titleEl.textContent.trim();
        if (newTitle && newTitle !== board.title) {
          board.title = newTitle;
          saveState();
        } else {
          titleEl.textContent = board.title;
        }
      });
      titleEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          titleEl.blur();
        }
      });

      const colorIndicator = boardEl.querySelector(".board-color-indicator");
      colorIndicator.addEventListener("click", (e) => {
        e.stopPropagation();
        openColorPicker(e, board);
      });

      boardEl.querySelector(".delete-board-btn").addEventListener("click", () => {
        deleteBoard(board.id);
      });

      boardEl.querySelector(".add-link-btn").addEventListener("click", () => {
        openBookmarkModal(null, board.id);
      });

      const bookmarksListEl = boardEl.querySelector(".bookmarks-list");
      if (filteredBookmarks.length === 0) {
        bookmarksListEl.innerHTML = `
          <div class="empty-board-indicator">
            <p>Empty Board</p>
          </div>
        `;
      } else {
        filteredBookmarks.forEach((bm) => {
          const bmEl = document.createElement("div");
          bmEl.className = "bookmark-item";
          bmEl.dataset.id = bm.id;
          bmEl.dataset.boardId = board.id;
          bmEl.draggable = true;

          const hostname = getHostName(bm.url);
          
          const faviconUrl = chrome.runtime.id === "mock-extension-id" 
            ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=32`
            : `chrome-extension://${chrome.runtime.id}/_favicon/?pageUrl=${encodeURIComponent(bm.url)}&size=32`;

          const displayTitle = activeSearchQuery ? highlightMatch(bm.title, activeSearchQuery) : escapeHTML(bm.title);

          bmEl.innerHTML = `
            <a href="${bm.url}" target="_blank" class="bookmark-link-wrapper" title="${escapeHTML(bm.title)}\n${escapeHTML(bm.url)}">
              <span class="bookmark-favicon">
                <img src="${faviconUrl}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'%2364748b\\' stroke-width=\\'2\\'><circle cx=\\'12\\' cy=\\'12\\' r=\\'10\\'/><line x1=\\'2\\' y1=\\'12\\' x2=\\'22\\' y2=\\'12\\'/><path d=\\'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\\'/></svg>';">
              </span>
              <div class="bookmark-text-area">
                <span class="bookmark-title-label">${displayTitle}</span>
              </div>
            </a>
            <div class="bookmark-item-actions">
              <button class="board-action-btn edit-bookmark-btn" title="Edit Link">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </button>
              <button class="board-action-btn delete delete-bookmark-btn" title="Delete Link">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          `;

          bmEl.querySelector(".edit-bookmark-btn").addEventListener("click", (e) => {
            e.preventDefault();
            openBookmarkModal(bm, board.id);
          });

          bmEl.querySelector(".delete-bookmark-btn").addEventListener("click", (e) => {
            e.preventDefault();
            deleteBookmark(bm.id, board.id);
          });

          if (settings.privacyMode) {
            bmEl.classList.add("privacy-blur");
          }

          bmEl.addEventListener("dragstart", (e) => {
            dragType = "bookmark";
            draggedBookmarkId = bm.id;
            sourceBoardId = board.id;
            bmEl.classList.add("dragging");
            e.dataTransfer.effectAllowed = "move";
          });

          bmEl.addEventListener("dragend", () => {
            bmEl.classList.remove("dragging");
            document.querySelectorAll(".bookmarks-list").forEach(list => list.classList.remove("dragover"));
          });

          bookmarksListEl.appendChild(bmEl);
        });
      }

      // Drag over board bookmark list area
      bookmarksListEl.addEventListener("dragover", (e) => {
        if (dragType !== "bookmark") return;
        e.preventDefault();
        bookmarksListEl.classList.add("dragover");
      });

      bookmarksListEl.addEventListener("dragleave", () => {
        bookmarksListEl.classList.remove("dragover");
      });

      bookmarksListEl.addEventListener("drop", (e) => {
        if (dragType !== "bookmark") return;
        e.preventDefault();
        bookmarksListEl.classList.remove("dragover");

        const targetBoardId = bookmarksListEl.dataset.boardId;
        const targetBoard = activePage.boards.find(b => b.id === targetBoardId);
        const sourceBoard = activePage.boards.find(b => b.id === sourceBoardId);

        if (!targetBoard || !sourceBoard) return;

        const bmIndex = sourceBoard.bookmarks.findIndex(b => b.id === draggedBookmarkId);
        if (bmIndex === -1) return;

        const bookmark = sourceBoard.bookmarks.splice(bmIndex, 1)[0];

        const afterElement = getDragAfterElement(bookmarksListEl, e.clientY);
        if (afterElement == null) {
          targetBoard.bookmarks.push(bookmark);
        } else {
          const insertId = afterElement.dataset.id;
          const insertIdx = targetBoard.bookmarks.findIndex(b => b.id === insertId);
          targetBoard.bookmarks.splice(insertIdx, 0, bookmark);
        }

        renderBoards();
        saveState();
      });

      // Board Drag triggers
      boardEl.addEventListener("dragstart", (e) => {
        if (e.target.closest(".bookmark-item") || e.target.closest("button") || e.target.closest(".board-title")) {
          e.preventDefault();
          return;
        }
        dragType = "board";
        draggedBoardId = board.id;
        boardEl.classList.add("dragging");
      });

      boardEl.addEventListener("dragend", () => {
        boardEl.classList.remove("dragging");
        document.querySelectorAll(".board-card").forEach(bc => bc.style.border = "");
      });

      boardEl.addEventListener("dragover", (e) => {
        if (dragType !== "board") return;
        e.preventDefault();
        boardEl.style.border = "1px dashed var(--accent-emerald)";
      });

      boardEl.addEventListener("dragleave", () => {
        if (dragType !== "board") return;
        boardEl.style.border = "";
      });

      boardEl.addEventListener("drop", (e) => {
        if (dragType !== "board") return;
        e.preventDefault();
        boardEl.style.border = "";

        const targetIdx = activePage.boards.findIndex(b => b.id === board.id);
        const sourceIdx = activePage.boards.findIndex(b => b.id === draggedBoardId);

        if (targetIdx === -1 || sourceIdx === -1 || targetIdx === sourceIdx) return;

        const boardToMove = activePage.boards.splice(sourceIdx, 1)[0];
        activePage.boards.splice(targetIdx, 0, boardToMove);

        renderBoards();
        saveState();
      });

      boardsGrid.appendChild(boardEl);
    });
  }

  function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll(".bookmark-item:not(.dragging)")];
    
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }

  function addPage(title = "New category", icon = "folder") {
    const newPage = {
      id: `page-${Date.now()}`,
      title: title,
      icon: icon,
      boards: [
        {
          id: `board-${Date.now()}`,
          title: "Quick Saves",
          color: HSL_COLORS[0],
          bookmarks: []
        }
      ]
    };
    pages.push(newPage);
    activePageId = newPage.id;
    render();
    saveState();
  }

  function deletePage(pageId) {
    if (pages.length <= 1) {
      alert("You must keep at least one category page in your workspace.");
      return;
    }
    const idx = pages.findIndex(p => p.id === pageId);
    if (idx === -1) return;

    if (confirm(`Are you sure you want to delete category page "${pages[idx].title}"? All its boards will be permanently deleted.`)) {
      pages.splice(idx, 1);
      if (activePageId === pageId) {
        activePageId = pages[0].id;
      }
      render();
      saveState();
    }
  }

  activePageTitle.addEventListener("blur", () => {
    const activePage = pages.find(p => p.id === activePageId);
    if (!activePage) return;
    
    const newTitle = activePageTitle.textContent.trim();
    if (newTitle && newTitle !== activePage.title) {
      activePage.title = newTitle;
      renderTopSlider();
      saveState();
    } else {
      activePageTitle.textContent = activePage.title;
    }
  });

  activePageTitle.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      activePageTitle.blur();
    }
  });

  function addBoard() {
    const activePage = pages.find(p => p.id === activePageId);
    if (!activePage) return;

    const newBoard = {
      id: `board-${Date.now()}`,
      title: "New Board",
      color: HSL_COLORS[Math.floor(Math.random() * HSL_COLORS.length)],
      bookmarks: []
    };

    activePage.boards.push(newBoard);
    renderBoards();
    
    const gridViewport = document.querySelector(".boards-viewport");
    setTimeout(() => {
      gridViewport.scrollTo({ top: gridViewport.scrollHeight, behavior: "smooth" });
    }, 100);
    saveState();
  }

  function deleteBoard(boardId) {
    const activePage = pages.find(p => p.id === activePageId);
    if (!activePage) return;

    const idx = activePage.boards.findIndex(b => b.id === boardId);
    if (idx === -1) return;

    const board = activePage.boards[idx];
    
    trash.boards.push({
      board: board,
      originalPageId: activePageId,
      deletedAt: Date.now()
    });

    activePage.boards.splice(idx, 1);
    renderBoards();
    saveState();
  }

  function openColorPicker(event, board) {
    const existingMenu = document.querySelector(".board-color-menu");
    if (existingMenu) existingMenu.remove();

    const menu = document.createElement("div");
    menu.className = "board-color-menu";
    
    HSL_COLORS.forEach((color) => {
      const opt = document.createElement("div");
      opt.className = "color-option";
      opt.style.backgroundColor = color;
      opt.addEventListener("click", () => {
        board.color = color;
        renderBoards();
        saveState();
        menu.remove();
      });
      menu.appendChild(opt);
    });

    const closeMenu = (e) => {
      if (!menu.contains(e.target) && e.target !== event.target) {
        menu.remove();
        document.removeEventListener("click", closeMenu);
      }
    };

    document.body.appendChild(menu);
    
    const rect = event.target.getBoundingClientRect();
    menu.style.top = `${rect.bottom + window.scrollY + 6}px`;
    menu.style.left = `${rect.left + window.scrollX}px`;

    document.addEventListener("click", closeMenu);
  }

  function openBookmarkModal(bm = null, boardId = null) {
    const bmIdEl = document.getElementById("bookmark-modal-id");
    const bmBoardIdEl = document.getElementById("bookmark-modal-board-id");
    const titleInput = document.getElementById("bm-title-input");
    const urlInput = document.getElementById("bm-url-input");
    const modalTitle = document.getElementById("bookmark-modal-title");

    bmBoardIdEl.value = boardId || "";

    if (bm) {
      modalTitle.textContent = "Edit Bookmark";
      bmIdEl.value = bm.id;
      titleInput.value = bm.title;
      urlInput.value = bm.url;
    } else {
      modalTitle.textContent = "Add Bookmark";
      bmIdEl.value = "";
      titleInput.value = "";
      urlInput.value = "";
    }

    bookmarkModal.classList.remove("hidden");
    titleInput.focus();
  }

  function saveBookmarkFromModal() {
    const bmId = document.getElementById("bookmark-modal-id").value;
    const boardId = document.getElementById("bookmark-modal-board-id").value;
    const title = document.getElementById("bm-title-input").value.trim();
    const url = document.getElementById("bm-url-input").value.trim();

    if (!title || !url || !boardId) return;

    const activePage = pages.find(p => p.id === activePageId);
    if (!activePage) return;

    const board = activePage.boards.find(b => b.id === boardId);
    if (!board) return;

    if (bmId) {
      const bm = board.bookmarks.find(b => b.id === bmId);
      if (bm) {
        bm.title = title;
        bm.url = url;
      }
    } else {
      board.bookmarks.push({
        id: `bookmark-${Date.now()}`,
        title: title,
        url: url,
        addedAt: Date.now()
      });
    }

    bookmarkModal.classList.add("hidden");
    renderBoards();
    saveState();
  }

  function deleteBookmark(bookmarkId, boardId) {
    const activePage = pages.find(p => p.id === activePageId);
    if (!activePage) return;

    const board = activePage.boards.find(b => b.id === boardId);
    if (!board) return;

    const idx = board.bookmarks.findIndex(b => b.id === bookmarkId);
    if (idx === -1) return;

    const bookmark = board.bookmarks[idx];
    
    trash.bookmarks.push({
      bookmark: bookmark,
      originalBoardId: boardId,
      originalPageId: activePageId,
      deletedAt: Date.now()
    });

    board.bookmarks.splice(idx, 1);
    renderBoards();
    saveState();
  }

  let targetIconPageId = null;

  function openIconPicker(pageId) {
    targetIconPageId = pageId;
    const grid = document.getElementById("icon-selector-grid");
    grid.innerHTML = "";

    Object.keys(ICON_MAP).forEach((iconName) => {
      const card = document.createElement("div");
      card.className = "icon-choice-card";
      card.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">${ICON_MAP[iconName]}</svg>`;
      
      card.addEventListener("click", () => {
        const page = pages.find(p => p.id === targetIconPageId);
        if (page) {
          page.icon = iconName;
          renderTopSlider();
          saveState();
        }
        iconModal.classList.add("hidden");
      });

      grid.appendChild(card);
    });

    iconModal.classList.remove("hidden");
  }

  function openTrashModal() {
    const boardsListEl = document.getElementById("trash-boards-list");
    const bookmarksListEl = document.getElementById("trash-bookmarks-list");

    boardsListEl.innerHTML = "";
    bookmarksListEl.innerHTML = "";

    if (trash.boards.length === 0) {
      boardsListEl.innerHTML = `<div class="empty-trash-msg">No deleted boards</div>`;
    } else {
      trash.boards.forEach((tb, index) => {
        const item = document.createElement("div");
        item.className = "trash-item";
        item.innerHTML = `
          <span class="trash-item-title">${escapeHTML(tb.board.title)}</span>
          <div class="trash-item-actions">
            <button class="trash-btn restore restore-board-btn" title="Restore Board">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
            </button>
            <button class="trash-btn delete-perm delete-perm-board-btn" title="Delete Permanently">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        `;

        item.querySelector(".restore-board-btn").addEventListener("click", () => {
          restoreBoard(index);
        });

        item.querySelector(".delete-perm-board-btn").addEventListener("click", () => {
          trash.boards.splice(index, 1);
          openTrashModal();
          saveState();
        });

        boardsListEl.appendChild(item);
      });
    }

    if (trash.bookmarks.length === 0) {
      bookmarksListEl.innerHTML = `<div class="empty-trash-msg">No deleted bookmarks</div>`;
    } else {
      trash.bookmarks.forEach((tbm, index) => {
        const item = document.createElement("div");
        item.className = "trash-item";
        item.innerHTML = `
          <span class="trash-item-title">${escapeHTML(tbm.bookmark.title)}</span>
          <div class="trash-item-actions">
            <button class="trash-btn restore restore-bookmark-btn" title="Restore Bookmark">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
            </button>
            <button class="trash-btn delete-perm delete-perm-bookmark-btn" title="Delete Permanently">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        `;

        item.querySelector(".restore-bookmark-btn").addEventListener("click", () => {
          restoreBookmark(index);
        });

        item.querySelector(".delete-perm-bookmark-btn").addEventListener("click", () => {
          trash.bookmarks.splice(index, 1);
          openTrashModal();
          saveState();
        });

        bookmarksListEl.appendChild(item);
      });
    }

    trashModal.classList.remove("hidden");
  }

  function restoreBoard(index) {
    const tb = trash.boards[index];
    if (!tb) return;

    let targetPage = pages.find(p => p.id === tb.originalPageId);
    if (!targetPage) {
      targetPage = pages.find(p => p.id === activePageId) || pages[0];
    }

    if (targetPage) {
      targetPage.boards.push(tb.board);
      trash.boards.splice(index, 1);
      renderBoards();
      openTrashModal();
      saveState();
    }
  }

  function restoreBookmark(index) {
    const tbm = trash.bookmarks[index];
    if (!tbm) return;

    let targetPage = pages.find(p => p.id === tbm.originalPageId);
    if (!targetPage) {
      targetPage = pages.find(p => p.id === activePageId) || pages[0];
    }

    if (targetPage) {
      let targetBoard = targetPage.boards.find(b => b.id === tbm.originalBoardId);
      if (!targetBoard) {
        if (targetPage.boards.length > 0) {
          targetBoard = targetPage.boards[0];
        } else {
          targetBoard = {
            id: `board-${Date.now()}`,
            title: "Quick Saves",
            color: HSL_COLORS[0],
            bookmarks: []
          };
          targetPage.boards.push(targetBoard);
        }
      }

      targetBoard.bookmarks.push(tbm.bookmark);
      trash.bookmarks.splice(index, 1);
      renderBoards();
      openTrashModal();
      saveState();
    }
  }

  function emptyTrash() {
    if (confirm("Are you sure you want to permanently empty the trash? All deleted items will be lost forever.")) {
      trash.bookmarks = [];
      trash.boards = [];
      openTrashModal();
      saveState();
    }
  }

  function openSettingsModal() {
    const picker = document.getElementById("wallpaper-picker");
    picker.innerHTML = "";

    WALLPAPERS.forEach((wp) => {
      const card = document.createElement("div");
      card.className = `wallpaper-card ${settings.wallpaper === wp.val ? "active" : ""}`;
      
      if (wp.val.startsWith("linear") || wp.val.startsWith("radial")) {
        card.style.background = wp.val;
      } else {
        card.style.backgroundImage = `url('${wp.val}')`;
        card.style.backgroundSize = "cover";
      }

      card.innerHTML = `<span class="wallpaper-preview-label">${wp.name}</span>`;

      card.addEventListener("click", () => {
        settings.wallpaper = wp.val;
        applySettings();
        openSettingsModal();
        saveState();
      });

      picker.appendChild(card);
    });

    settingsModal.classList.remove("hidden");
  }

  function importChromeBookmarks() {
    if (!chrome.bookmarks) {
      alert("Chrome Bookmark API is unavailable in this environment.");
      return;
    }

    if (confirm("This will read your local Chrome Bookmarks and create a new Page named 'Imported Bookmarks' filled with boards matching your bookmark folders. Do you want to proceed?")) {
      chrome.bookmarks.getTree((treeNodes) => {
        const importPage = {
          id: `page-import-${Date.now()}`,
          title: "Imported Bookmarks",
          icon: "folder",
          boards: []
        };

        traverseBookmarkTree(treeNodes[0], importPage.boards);

        if (importPage.boards.length === 0) {
          alert("No bookmark folders or links found in your browser to import.");
          return;
        }

        pages.push(importPage);
        activePageId = importPage.id;
        
        render();
        saveState();
        settingsModal.classList.add("hidden");
        alert(`Successfully imported ${importPage.boards.length} folders as boards into your new page.`);
      });
    }
  }

  function traverseBookmarkTree(node, boardsList) {
    if (node.children) {
      const bookmarkLinks = [];
      
      node.children.forEach((child) => {
        if (!child.children && child.url) {
          bookmarkLinks.push({
            id: `bookmark-import-${child.id}-${Date.now()}`,
            title: child.title || getHostName(child.url),
            url: child.url,
            addedAt: Date.now()
          });
        }
      });

      if (bookmarkLinks.length > 0) {
        boardsList.push({
          id: `board-import-${node.id}-${Date.now()}`,
          title: node.title || "Untitled Folder",
          color: HSL_COLORS[Math.floor(Math.random() * HSL_COLORS.length)],
          bookmarks: bookmarkLinks
        });
      }

      node.children.forEach((child) => {
        if (child.children) {
          traverseBookmarkTree(child, boardsList);
        }
      });
    }
  }

  function exportConfig() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ pages, settings, trash }, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `list_manager_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  function triggerImportConfig() {
    document.getElementById("import-json-file").click();
  }

  function handleImportConfig(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.pages && Array.isArray(parsed.pages)) {
          pages = parsed.pages;
          settings = parsed.settings || settings;
          trash = parsed.trash || trash;

          activePageId = pages[0].id;
          
          applySettings();
          render();
          saveState();
          
          settingsModal.classList.add("hidden");
          alert("Configuration successfully restored!");
        } else {
          alert("Invalid backup file. Missing 'pages' entry.");
        }
      } catch (err) {
        alert("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
  }

  function resetAllData() {
    if (confirm("CRITICAL WARNING: This will delete ALL pages, boards, bookmarks, and custom wallpapers. There is NO UNDO. Are you absolutely sure?")) {
      chrome.storage.local.clear(() => {
        window.location.reload();
      });
    }
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(tc => tc.classList.add("hidden"));
      
      btn.classList.add("active");
      document.getElementById(btn.dataset.target).classList.remove("hidden");
    });
  });

  function setupEventListeners() {
    // 1. Horizontal scroll actions for pages slider
    sliderLeftBtn.addEventListener("click", () => {
      topTabsSlider.scrollBy({ left: -140, behavior: "smooth" });
    });

    sliderRightBtn.addEventListener("click", () => {
      topTabsSlider.scrollBy({ left: 140, behavior: "smooth" });
    });

    // 2. Add Category page tab
    addPageTopBtn.addEventListener("click", () => {
      const pageName = prompt("Enter new category name:", "New Category");
      if (pageName && pageName.trim()) {
        addPage(pageName.trim(), "folder");
      }
    });

    // 3. Right circular floating buttons routing
    searchTriggerBtn.addEventListener("click", () => {
      const isOpen = !searchOverlay.classList.contains("hidden");
      if (isOpen) {
        searchOverlay.classList.add("hidden");
        searchTriggerBtn.classList.remove("active");
        globalSearch.value = "";
        activeSearchQuery = "";
        renderBoards();
      } else {
        searchOverlay.classList.remove("hidden");
        searchTriggerBtn.classList.add("active");
        globalSearch.focus();
      }
    });

    searchCloseBtn.addEventListener("click", () => {
      searchOverlay.classList.add("hidden");
      searchTriggerBtn.classList.remove("active");
      globalSearch.value = "";
      activeSearchQuery = "";
      renderBoards();
    });

    // Global Search filter
    globalSearch.addEventListener("input", (e) => {
      activeSearchQuery = e.target.value.toLowerCase().trim();
      renderBoards();
    });

    exportTriggerBtn.addEventListener("click", exportConfig);

    privacyToggleBtn.addEventListener("click", () => {
      settings.privacyMode = !settings.privacyMode;
      applySettings();
      renderBoards();
      saveState();
    });

    addBoardBtn.addEventListener("click", addBoard);
    
    trashTriggerBtn.addEventListener("click", openTrashModal);
    
    settingsTriggerBtn.addEventListener("click", openSettingsModal);

    // 4. Bottom-Left background picker trigger
    wpPickerTriggerBtn.addEventListener("click", () => {
      // Open settings directly on appearance tab
      document.querySelectorAll(".tab-btn").forEach(b => {
        if (b.dataset.target === "settings-tab-appearance") b.classList.add("active");
        else b.classList.remove("active");
      });
      document.getElementById("settings-tab-appearance").classList.remove("hidden");
      document.getElementById("settings-tab-data").classList.add("hidden");
      openSettingsModal();
    });

    // 5. Standard modals buttons
    settingsCloseBtn.addEventListener("click", () => settingsModal.classList.add("hidden"));
    
    trashCloseBtn.addEventListener("click", () => trashModal.classList.add("hidden"));
    emptyTrashBtn.addEventListener("click", emptyTrash);

    bookmarkCloseBtn.addEventListener("click", () => bookmarkModal.classList.add("hidden"));
    bookmarkSaveBtn.addEventListener("click", saveBookmarkFromModal);

    iconCloseBtn.addEventListener("click", () => iconModal.classList.add("hidden"));

    document.getElementById("bm-url-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        saveBookmarkFromModal();
      }
    });

    document.getElementById("apply-custom-wallpaper-btn").addEventListener("click", () => {
      const customUrl = document.getElementById("custom-wallpaper-url").value.trim();
      if (customUrl) {
        settings.wallpaper = customUrl;
        applySettings();
        saveState();
      }
    });

    document.getElementById("import-chrome-bookmarks-btn").addEventListener("click", importChromeBookmarks);
    document.getElementById("export-json-btn").addEventListener("click", exportConfig);
    document.getElementById("import-json-trigger").addEventListener("click", triggerImportConfig);
    document.getElementById("import-json-file").addEventListener("change", handleImportConfig);
    document.getElementById("reset-data-btn").addEventListener("click", resetAllData);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        settingsModal.classList.add("hidden");
        trashModal.classList.add("hidden");
        bookmarkModal.classList.add("hidden");
        iconModal.classList.add("hidden");
        
        searchOverlay.classList.add("hidden");
        searchTriggerBtn.classList.remove("active");
        globalSearch.value = "";
        activeSearchQuery = "";
        renderBoards();

        const menu = document.querySelector(".board-color-menu");
        if (menu) menu.remove();
      }
    });
  }

  function getIconSvg(iconName) {
    const path = ICON_MAP[iconName] || ICON_MAP.folder;
    return `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  }

  function getHostName(url) {
    try {
      const match = url.match(/^(?:https?:\/\/)?(?:[^@\n]+@)?(?:www\.)?([^:\/\n?]+)/im);
      if (match && match[1]) {
        return match[1];
      }
      return url;
    } catch (e) {
      return url;
    }
  }

  function escapeHTML(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function highlightMatch(text, query) {
    if (!text) return "";
    const idx = text.toLowerCase().indexOf(query);
    if (idx === -1) return escapeHTML(text);
    
    const before = text.substring(0, idx);
    const match = text.substring(idx, idx + query.length);
    const after = text.substring(idx + query.length);
    
    return escapeHTML(before) + `<span class="search-highlight">${escapeHTML(match)}</span>` + escapeHTML(after);
  }

  const emptyTrashBtn = document.getElementById("empty-trash-btn");

  init();
});
