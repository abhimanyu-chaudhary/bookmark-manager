// List Manager - Background Service Worker

const DEFAULT_WALPAPER = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop";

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

// Initialize extension on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(["pages", "settings", "trash"], (result) => {
    if (!result.pages) {
      chrome.storage.local.set(DEFAULT_STATE);
    }
  });

  // Create Context Menu Items
  chrome.contextMenus.create({
    id: "save-page",
    title: "Save current page to List Manager",
    contexts: ["page"]
  });

  chrome.contextMenus.create({
    id: "save-link",
    title: "Save link to List Manager",
    contexts: ["link"]
  });
});

// Handle Context Menu Clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "save-page") {
    saveBookmark(tab.title || "Untitled", tab.url);
  } else if (info.menuItemId === "save-link") {
    const title = info.selectionText || "Linked Bookmark";
    saveBookmark(title, info.linkUrl);
  }
});

// Handle global command keyboard shortcut
chrome.commands.onCommand.addListener((command) => {
  if (command === "save-current-tab") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        saveBookmark(tabs[0].title || "Untitled", tabs[0].url);
      }
    });
  }
});

// Helper function to save bookmark to storage
function saveBookmark(title, url) {
  if (!url) return;

  chrome.storage.local.get(["pages", "settings"], (result) => {
    let pages = result.pages || DEFAULT_STATE.pages;
    let settings = result.settings || DEFAULT_STATE.settings;
    let currentPageId = settings.currentPageId || pages[0]?.id;

    let page = pages.find(p => p.id === currentPageId);
    if (!page) {
      page = pages[0];
    }

    if (!page) return;

    let quickSavesBoard = page.boards.find(b => b.title === "Quick Saves");
    if (!quickSavesBoard) {
      quickSavesBoard = {
        id: `board-quick-${Date.now()}`,
        title: "Quick Saves",
        color: "hsl(280, 85%, 65%)",
        bookmarks: []
      };
      page.boards.unshift(quickSavesBoard);
    }

    const exists = quickSavesBoard.bookmarks.some(b => b.url === url);
    if (!exists) {
      const newBookmark = {
        id: `bookmark-${Date.now()}`,
        title: title,
        url: url,
        addedAt: Date.now()
      };
      quickSavesBoard.bookmarks.push(newBookmark);

      chrome.storage.local.set({ pages }, () => {
        chrome.notifications.create({
          type: "basic",
          iconUrl: "icons/icon.svg",
          title: "Saved to List Manager!",
          message: `"${title}" has been saved to "${page.title} -> Quick Saves"`,
          priority: 1
        });
      });
    } else {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon.svg",
        title: "Already Saved",
        message: `"${title}" is already in your "${page.title} -> Quick Saves" board.`,
        priority: 1
      });
    }
  });
}
