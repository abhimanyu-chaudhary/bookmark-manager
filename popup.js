// Polyfill chrome APIs for local browser testing
if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.local) {
  window.chrome = {
    tabs: {
      query: (options, callback) => {
        setTimeout(() => callback([{
          id: 1,
          title: "List Manager - A Visual Bookmark Dashboard",
          url: "https://github.com/list-manager"
        }]), 0);
      }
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
        }
      }
    }
  };
}

// List Manager - Popup Logic

document.addEventListener("DOMContentLoaded", () => {
  const titleInput = document.getElementById("title-input");
  const urlInput = document.getElementById("url-input");
  const pageSelect = document.getElementById("page-select");
  const boardSelect = document.getElementById("board-select");
  const saveBtn = document.getElementById("save-btn");
  const formScreen = document.getElementById("form-screen");
  const successScreen = document.getElementById("success-screen");
  const successDesc = document.getElementById("success-desc");

  let appState = null;

  // 1. Fetch current tab info
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      titleInput.value = tabs[0].title || "";
      urlInput.value = tabs[0].url || "";
    }
  });

  // 2. Load pages and boards from chrome.storage.local
  chrome.storage.local.get(["pages", "settings"], (result) => {
    if (result.pages && result.pages.length > 0) {
      appState = result;
      populatePages(result.pages, result.settings?.currentPageId);
    } else {
      titleInput.placeholder = "Failed to load boards. Open a new tab first.";
    }
  });

  // Page select change listener
  pageSelect.addEventListener("change", () => {
    const selectedPageId = pageSelect.value;
    const page = appState.pages.find(p => p.id === selectedPageId);
    if (page) {
      populateBoards(page.boards);
    }
  });

  function populatePages(pages, currentPageId) {
    pageSelect.innerHTML = "";
    pages.forEach((page) => {
      const option = document.createElement("option");
      option.value = page.id;
      option.textContent = page.title;
      if (page.id === currentPageId) {
        option.selected = true;
      }
      pageSelect.appendChild(option);
    });

    const initialPageId = pageSelect.value;
    const initialPage = pages.find(p => p.id === initialPageId);
    if (initialPage) {
      populateBoards(initialPage.boards);
    }
  }

  function populateBoards(boards) {
    boardSelect.innerHTML = "";
    
    if (boards.length === 0) {
      const option = document.createElement("option");
      option.value = "new-quick-saves";
      option.textContent = "+ Create Quick Saves";
      boardSelect.appendChild(option);
      return;
    }

    boards.forEach((board) => {
      const option = document.createElement("option");
      option.value = board.id;
      option.textContent = board.title;
      if (board.title === "Quick Saves") {
        option.selected = true;
      }
      boardSelect.appendChild(option);
    });
  }

  // 3. Save bookmark
  saveBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const url = urlInput.value.trim();
    const pageId = pageSelect.value;
    let boardId = boardSelect.value;

    if (!title || !url || !pageId) return;

    chrome.storage.local.get(["pages"], (result) => {
      const pages = result.pages || [];
      const page = pages.find(p => p.id === pageId);
      
      if (!page) return;

      if (boardId === "new-quick-saves") {
        const newBoard = {
          id: `board-quick-${Date.now()}`,
          title: "Quick Saves",
          color: "hsl(280, 85%, 65%)",
          bookmarks: []
        };
        page.boards.unshift(newBoard);
        boardId = newBoard.id;
      }

      const board = page.boards.find(b => b.id === boardId);
      if (!board) return;

      const exists = board.bookmarks.some(b => b.url === url);
      
      if (!exists) {
        board.bookmarks.push({
          id: `bookmark-${Date.now()}`,
          title: title,
          url: url,
          addedAt: Date.now()
        });

        chrome.storage.local.set({ pages }, () => {
          showSuccess(`Added to "${board.title}"`);
        });
      } else {
        showSuccess(`Already in "${board.title}"`);
      }
    });
  });

  function showSuccess(message) {
    successDesc.textContent = message;
    formScreen.style.opacity = "0";
    formScreen.style.transform = "scale(0.95)";
    setTimeout(() => {
      formScreen.classList.add("hidden");
      successScreen.classList.remove("hidden");
      setTimeout(() => {
        window.close();
      }, 1200);
    }, 200);
  }
});
