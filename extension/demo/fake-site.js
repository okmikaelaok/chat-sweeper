(() => {
  const page = document.documentElement;
  const openWhen = page.getAttribute("data-demo-open");
  const startsOpen =
    new URLSearchParams(location.search).has("open") ||
    openWhen === "" ||
    (!!openWhen && matchMedia(openWhen).matches);
  const data = { "chatsweeper:theme": page.dataset.demoTheme || "light" };
  if (startsOpen || openWhen !== null) data["chatsweeper:tips-seen"] = true;
  const storageListeners = [];
  let messageListener = null;
  const showDemoTheme = () => {
    const theme = data["chatsweeper:theme"];
    document.documentElement.style.colorScheme =
      theme === "light" || theme === "dark" ? theme : "light dark";
  };
  showDemoTheme();

  const pick = (keys) => {
    if (keys == null) return { ...data };
    const defaults =
      typeof keys === "object" && !Array.isArray(keys) ? keys : {};
    const list =
      typeof keys === "string"
        ? [keys]
        : Array.isArray(keys)
          ? keys
          : Object.keys(keys);
    return Object.fromEntries(
      list
        .filter((key) => key in data || key in defaults)
        .map((key) => [key, key in data ? data[key] : defaults[key]]),
    );
  };
  const notify = (changes) => {
    if (Object.keys(changes).length)
      storageListeners.forEach((listener) => listener(changes, "local"));
  };

  globalThis.chrome = {
    storage: {
      local: {
        async get(keys) {
          return pick(keys);
        },
        async set(values) {
          const changes = {};
          for (const [key, value] of Object.entries(values)) {
            changes[key] = { oldValue: data[key], newValue: value };
            data[key] = value;
          }
          showDemoTheme();
          notify(changes);
        },
        async remove(keys) {
          const changes = {};
          for (const key of [].concat(keys))
            if (key in data) {
              changes[key] = { oldValue: data[key] };
              delete data[key];
            }
          showDemoTheme();
          notify(changes);
        },
      },
      onChanged: {
        addListener(listener) {
          storageListeners.push(listener);
        },
      },
    },
    runtime: {
      onMessage: {
        addListener(listener) {
          messageListener = listener;
        },
      },
      getURL: (file) => "../" + file,
    },
  };

  const titles = [
    "Planning a weekend in Kyoto",
    "Ideas for the next chapter",
    "A better morning routine",
    "Portfolio website inspiration",
    "Holiday packing checklist",
    "Explain CSS grid like I'm five",
    "Sourdough starter troubleshooting",
    "Thesis outline feedback",
    "Birthday gift ideas for my sister",
    "Refactor this React component",
    "Weekly meal prep plan",
    "How do design tokens work?",
    "Cover letter for a UX role",
    "Learning TypeScript generics",
    "Houseplants for low light",
    "Budget spreadsheet formulas",
    "Summarize this research paper",
    "Running plan for a 10K",
    "Names for a board game cafe",
    "Fix my git merge conflict",
    "Accessible color palettes",
    "Interview questions to practice",
    "Bike commute gear list",
    "Write a haiku about rain",
    "Compare note-taking apps",
    "Python script to rename files",
    "Wedding toast draft",
    "Moving checklist",
    "Explain semantic versioning",
    "Ideas for a cozy reading nook",
    "Translate a menu from Finnish",
    "Storybook controls question",
    "Workout playlist suggestions",
    "Dark mode vs light mode research",
    "Podcast episode outline",
    "Camping trip food plan",
    "Regex for email validation",
    "Garden layout for tomatoes",
    "Mentor meeting agenda",
    "Debug a flaky test",
  ];
  const firstBatch = 25;
  const batch = 10;
  let shown = 0;
  let current = null;

  const site = document.getElementById("site-history");
  const heading = document.getElementById("chat-heading");
  const homeTitle = heading.textContent;
  const address = document.getElementById("address");
  const home = "https://chatgpt.com/";
  const url = (id) => home + "c/" + id;
  const demoLocation = new URL(home);
  globalThis.liveDemoLocation = demoLocation;

  const closePopups = () =>
    document
      .querySelectorAll('[data-live-popup="true"]')
      .forEach((popup) => popup.remove());

  function openDeleteDialog(id, title, row) {
    const backdrop = document.createElement("div");
    backdrop.className = "live-backdrop";
    backdrop.dataset.livePopup = "true";
    const dialog = document.createElement("div");
    dialog.setAttribute("role", "alertdialog");
    dialog.className = "live-dialog";
    const heading = document.createElement("h2");
    heading.textContent = "Delete chat?";
    const text = document.createElement("p");
    text.textContent = `This will delete “${title}”.`;
    const cancel = document.createElement("button");
    cancel.textContent = "Cancel";
    cancel.onclick = () => backdrop.remove();
    const confirm = document.createElement("button");
    confirm.textContent = "Delete";
    confirm.className = "live-danger";
    confirm.onclick = () => {
      row.remove();
      backdrop.remove();
      if (current === id) showChat(null);
    };
    dialog.append(heading, text, cancel, confirm);
    backdrop.append(dialog);
    document.body.append(backdrop);
  }

  function openMenu(id, title, row, button) {
    closePopups();
    const popup = document.createElement("div");
    popup.setAttribute("role", "menu");
    popup.id = "menu-" + id;
    popup.className = "live-menu";
    popup.dataset.livePopup = "true";
    button.setAttribute("aria-controls", popup.id);
    const box = button.getBoundingClientRect();
    popup.style.top = box.bottom + 4 + "px";
    popup.style.left = box.left + "px";
    const share = document.createElement("button");
    share.setAttribute("role", "menuitem");
    share.textContent = "Rename";
    share.onclick = closePopups;
    const remove = document.createElement("button");
    remove.setAttribute("role", "menuitem");
    remove.textContent = "Delete";
    remove.className = "live-danger-text";
    remove.onclick = () => {
      popup.remove();
      openDeleteDialog(id, title, row);
    };
    popup.append(share, remove);
    document.body.append(popup);
  }

  function showChat(id) {
    current = id;
    for (const link of site.querySelectorAll("a"))
      link.toggleAttribute("aria-current", link.dataset.liveId === id && !!id);
    const row = id && site.querySelector(`[data-live-id="${id}"]`);
    heading.textContent = row ? row.textContent : homeTitle;
    demoLocation.href = id ? url(id) : home;
    if (address) address.textContent = demoLocation.href;
    history.replaceState(null, "", location.href);
    dispatchEvent(
      new CustomEvent("live-demo-chat", {
        detail: { title: row ? row.textContent : null },
      }),
    );
  }
  globalThis.liveDemoShowChat = showChat;

  function addRow(index) {
    const id = "demo-" + String(index + 1).padStart(2, "0");
    const title = titles[index];
    const row = document.createElement("div");
    row.className = "conversation";
    row.dataset.testid = "history-item-" + id;
    const link = document.createElement("a");
    link.href = url(id);
    link.dataset.liveId = id;
    link.textContent = title;
    link.onclick = (event) => {
      event.preventDefault();
      showChat(id);
    };
    const menu = document.createElement("button");
    menu.className = "live-row-menu";
    menu.setAttribute("aria-label", "Open conversation options");
    menu.setAttribute("aria-haspopup", "menu");
    menu.textContent = "⋯";
    const open = (event) => {
      if (event.button !== 0 || event.ctrlKey) return;
      if (document.getElementById("menu-" + id)) return;
      openMenu(id, title, row, menu);
    };
    menu.addEventListener("pointerdown", open);
    menu.addEventListener("click", open);
    row.append(link, menu);
    site.append(row);
  }

  function loadMore(count) {
    const end = Math.min(titles.length, shown + count);
    while (shown < end) addRow(shown++);
  }

  loadMore(firstBatch);

  const scroller = document.getElementById("site-sidebar");
  let loading = false;
  setInterval(() => {
    const atBottom =
      scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 24;
    if (scroller.scrollTop === 0 || !atBottom) return;
    if (loading || shown >= titles.length) return;
    loading = true;
    setTimeout(() => {
      loadMore(batch);
      loading = false;
    }, 400);
  }, 150);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePopups();
  });
  document.addEventListener("pointerdown", (event) => {
    const popup = event.target.closest?.('[data-live-popup="true"]');
    const menuButton = event.target.closest?.(".live-row-menu");
    if (
      !popup &&
      !menuButton &&
      !event.composedPath().some((el) => el.id === "chatsweeper-root")
    )
      closePopups();
  });

  const extensionButton = document.getElementById("extension-button");
  if (extensionButton)
    extensionButton.onclick = () =>
      messageListener?.({ type: "toggle-manager" });

  addEventListener("message", (event) => {
    const theme = event.data?.chatsweeperDemoTheme;
    if (event.source !== parent || !["light", "dark", "system"].includes(theme))
      return;
    globalThis.chrome.storage.local.set({ "chatsweeper:theme": theme });
  });

  if (startsOpen)
    addEventListener("load", () =>
      messageListener?.({ type: "toggle-manager" }),
    );
})();
