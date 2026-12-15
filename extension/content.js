(() => {
  const site = ChatSites.forLocation(location);
  if (!site) return;
  if (document.getElementById("chatsweeper-root")) return;
  const host = document.createElement("div");
  host.id = "chatsweeper-root";
  document.documentElement.append(host);
  const root = host.attachShadow({ mode: "open" });
  const ui = ChatSweeperUI;
  const { settings, panel } = ui.mount(root, site.name, {
    onError: (message) => status(message),
  });
  const panelHidden = () => !panel.get().panelOpen;
  const dialogOpen = () => panel.get().dialog !== null;
  const chats = new Map();
  const deletedChats = new Map();
  const filterNews = new Set();
  const newlyProtected = new Set();
  const selected = new Set();
  const savingProtection = new Set();
  let pageSize = 50;
  let currentPage = 0;
  let busy = false,
    stopped = false,
    deletionRun = null;
  let scheduled = null,
    needsSidebarRefresh = false;
  const REOPEN_KEY = "chatsweeper:reopen-panel";
  let openRequestedAt = 0;
  let sidebarShown = null,
    closedFolders = 0,
    listSource = null,
    discoveredFrom = null;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const visible = (el) => !!el && el.getClientRects().length > 0;
  const status = (message, source = null, detail = message) =>
    panel.setStatus(message, source, detail);
  const protectionError = (error) =>
    status(
      error.message,
      null,
      "Protection unavailable. Deletion is disabled; reload this tab to retry." +
        (error.cause?.message ? " Browser error: " + error.cause.message : ""),
    );
  function applyPageSize() {
    const size = settings.get().pageSize;
    if (size === pageSize) return;
    currentPage = Math.floor((currentPage * pageSize) / size);
    pageSize = size;
    panel.setPageSize(pageSize);
    render();
  }
  settings.subscribe(applyPageSize);
  settings.ready.then(() => {
    if (settings.get().openOnLoad && panelHidden()) toggle();
  });
  const protection = ChatProtection.create(
    site.name.toLowerCase(),
    (changedIds) => {
      for (const id of selected) if (protection.has(id)) selected.delete(id);
      if (busy) stopped = true;
      if (!changedIds.every((id) => savingProtection.has(id)))
        status("Protection changed; review selection.");
      render();
    },
  );
  protection
    .refresh()
    .then(render)
    .catch((e) => {
      protectionError(e);
      render();
    });
  const chatId = site.id;
  const links = site.links;
  function forgetChatsDeletedOnSite(present) {
    const container = scroller();
    let anchored = !container || container.scrollTop <= 4;
    let missing = [];
    for (const [id, chat] of chats) {
      if (chat.unresolved) continue;
      if (!present.has(id)) {
        missing.push(id);
        continue;
      }
      if (anchored)
        for (const gone of missing) {
          chats.delete(gone);
          selected.delete(gone);
        }
      missing = [];
      anchored = true;
    }
  }
  function titleOf(link) {
    return (
      link.querySelector(site.title)?.textContent ||
      link.getAttribute("title") ||
      link.textContent ||
      link.getAttribute("aria-label") ||
      ""
    ).trim();
  }
  function discover({ prioritizeTop = false } = {}) {
    const seen = [];
    const present = new Set();
    for (const link of links()) {
      const id = chatId(link);
      present.add(id);
      const title = titleOf(link);
      if (!title) continue;
      const previous = chats.get(id);
      if (previous?.unresolved) chats.delete(id); // Restore actual sidebar order when a saved ID is discovered.
      chats.set(id, { id, title, url: site.url(link) });
      seen.push(id);
    }
    const sidebarVisible = links().some(visible);
    const source = site.listSource();
    if (sidebarVisible && source === discoveredFrom)
      forgetChatsDeletedOnSite(present);
    if (sidebarVisible) discoveredFrom = source;
    if (prioritizeTop && sidebarVisible && seen.length) {
      const container = scroller();
      if (!container || container.scrollTop <= 4) {
        const ordered = new Map(seen.map((id) => [id, chats.get(id)]));
        for (const [id, chat] of chats)
          if (!ordered.has(id)) ordered.set(id, chat);
        chats.clear();
        for (const [id, chat] of ordered) chats.set(id, chat);
      }
    }
    updateSidebarNotice();
  }
  function updateSidebarNotice() {
    const shown = links().some(visible);
    const closed = shown ? site.closedProjects() : 0;
    const source = site.listSource();
    if (
      shown === sidebarShown &&
      closed === closedFolders &&
      source === listSource
    )
      return;
    sidebarShown = shown;
    closedFolders = closed;
    listSource = source;
    if (busy || deletionRun) return;
    if (!shown)
      status(
        [...chats.values()].some((c) => !c.unresolved)
          ? "Sidebar hidden; the chat list may be out of date. Expand " +
              site.name +
              "’s sidebar to update it."
          : site.emptyMessage(),
        "sidebar",
      );
    else if (closed)
      status(
        "Closed project folders hide their chats. Open Projects and each project folder in " +
          site.name +
          "’s sidebar to list them.",
        "sidebar",
      );
    else if (site.listHint && source === "sidebar")
      status(site.listHint, "sidebar");
    else if (panel.get().status.source === "sidebar")
      panel.setStatusSource("protection");
  }
  function filtered() {
    if (deletionRun) return deletionRun.rows;
    const { query: search, filter } = panel.get().view;
    const query = search.toLocaleLowerCase().trim();
    if (filter === "deleted")
      return orderRows(
        [...deletedChats.values()].filter((c) =>
          c.title.toLocaleLowerCase().includes(query),
        ),
      );
    const rows = [...chats.values()].filter(
      (c) =>
        (!c.unresolved || filter === "protected") &&
        c.title.toLocaleLowerCase().includes(query) &&
        (filter === "all" ||
          (filter === "selected" && selected.has(c.id)) ||
          (filter === "protected" && protection.has(c.id)) ||
          (filter === "unprotected" && !protection.has(c.id))),
    );
    return orderRows(rows);
  }
  function orderRows(rows) {
    const { sort } = panel.get().view;
    if (sort === "az" || sort === "za")
      rows.sort(
        (a, b) => a.title.localeCompare(b.title) * (sort === "az" ? 1 : -1),
      );
    return rows;
  }
  function syncSavedProtection() {
    for (const [id, chat] of chats)
      if (chat.unresolved && !protection.has(id)) chats.delete(id);
    for (const id of protection.ids)
      if (!chats.has(id)) {
        chats.set(id, {
          id,
          title: "Protected chat · " + id,
          url: site.urlForId(id),
          unresolved: true,
        });
      }
  }
  function pageRows(rows = filtered()) {
    return rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  }
  const shortTitle = ui.shortTitle;
  function render() {
    syncSavedProtection();
    const rows = filtered();
    currentPage = Math.max(
      0,
      Math.min(currentPage, Math.ceil(rows.length / pageSize) - 1),
    );
    const visibleRows = pageRows(rows);
    const selectable = visibleRows.filter(
      (c) =>
        chats.has(c.id) && !protection.has(c.id) && !savingProtection.has(c.id),
    );
    const deletedView = !deletionRun && panel.get().view.filter === "deleted";
    panel.setDeletedNote(deletedView && deletedChats.size > 0);
    for (const id of newlyProtected)
      if (!protection.has(id)) newlyProtected.delete(id);
    panel.setFilterDots(
      newlyProtected.size ? [...filterNews, "protected"] : [...filterNews],
    );
    panel.setClearList(
      deletedView ? { disabled: busy || !deletedChats.size } : null,
    );
    const navigatingLocked = busy || dialogOpen();
    const locked = navigatingLocked || !!deletionRun;
    panel.setPager({
      label: rows.length
        ? "Page " +
          (currentPage + 1) +
          " of " +
          Math.ceil(rows.length / pageSize)
        : "No chats",
      caption: rows.length
        ? "Showing " +
          (currentPage * pageSize + 1) +
          "–" +
          (currentPage * pageSize + visibleRows.length) +
          " of " +
          rows.length +
          (rows.length === 1 ? " chat" : " chats") +
          " · max " +
          pageSize +
          " per page"
        : "",
      previousDisabled: navigatingLocked || currentPage === 0,
      nextDisabled:
        navigatingLocked || (currentPage + 1) * pageSize >= rows.length,
    });
    const allChecked =
      selectable.length > 0 && selectable.every((c) => selected.has(c.id));
    panel.setSelectAll({
      checked: allChecked,
      indeterminate: !allChecked && selectable.some((c) => selected.has(c.id)),
      disabled: locked || !protection.ready || !selectable.length,
    });
    const protectable = visibleRows.filter((c) => chats.has(c.id));
    panel.setProtectAll({
      protect:
        !protectable.length || !protectable.every((c) => protection.has(c.id)),
      disabled:
        locked ||
        !protection.ready ||
        savingProtection.size > 0 ||
        !protectable.length,
    });
    const eligible = [...selected].filter(
      (id) => chats.has(id) && !protection.has(id) && !savingProtection.has(id),
    );
    const shown = new Set(visibleRows.map((c) => c.id));
    const hidden = eligible.filter((id) => !shown.has(id)).length;
    panel.setCounts({
      discovered: [...chats.values()].filter((c) => !c.unresolved).length,
      protected: protection.count,
      selected: eligible.length,
      deletion: deletionRun
        ? { done: deletionRun.done, total: deletionRun.total }
        : null,
    });
    const deleteDisabled = locked || !protection.ready || !eligible.length;
    panel.setDeleteControls({
      disabled: deleteDisabled,
      busy: deleteDisabled || savingProtection.size > 0,
      deleting: !!deletionRun,
    });
    if (panel.get().status.source === "selection") {
      status(
        eligible.length
          ? "Deletion is permanent" +
              (hidden ? " · " + hidden + " off-page" : "") +
              "."
          : "",
        "selection",
      );
    }
    panel.setViewLocked(locked);
    panel.setScan({
      disabled: locked,
      busy: locked || savingProtection.size > 0,
    });
    if (panel.get().status.source === "protection") {
      status(
        !protection.ready
          ? "Loading protection; deletion disabled."
          : protection.count
            ? "Protected chats excluded."
            : "",
        "protection",
      );
    }
    panel.setRunning(busy);
    renderChatRows(visibleRows, locked);
  }
  function emptyMessage() {
    const { filter, query } = panel.get().view;
    if (filter === "deleted" && !deletedChats.size)
      return "No deleted chats in this tab yet.";
    if (
      ![...chats.values()].some((c) => !c.unresolved) &&
      filter === "all" &&
      !query.trim()
    )
      return site.emptyMessage();
    return "No chats match the current search or filter.";
  }
  function rowState(chat) {
    const recordedState = deletionRun?.states.get(chat.id);
    if (recordedState === "deleted" || (!deletionRun && !chats.has(chat.id)))
      return "deleted";
    if (protection.has(chat.id)) return "protected";
    return recordedState || "";
  }
  function renderChatRows(visibleRows, locked) {
    const currentId = site.currentId();
    panel.setList({
      busy: savingProtection.size > 0 || (busy && !!deletionRun),
      empty: visibleRows.length ? null : emptyMessage(),
      rows: visibleRows.map((chat) => ({
        id: chat.id,
        title: chat.title,
        url: chat.url,
        unresolved: !!chat.unresolved,
        protected: protection.has(chat.id),
        saving: savingProtection.has(chat.id),
        selected: selected.has(chat.id),
        current: chat.id === currentId,
        gone: !deletionRun && !chats.has(chat.id),
        state: rowState(chat),
        inDeletion: !!deletionRun,
        leaving: !!deletionRun?.leaving.has(chat.id),
        locked,
        ready: protection.ready,
      })),
    });
  }
  function addFilterNews(filter) {
    if (panel.get().view.filter !== filter) filterNews.add(filter);
  }
  function noteProtected(ids) {
    if (panel.get().view.filter === "protected") return;
    for (const id of ids) newlyProtected.add(id);
  }
  async function setProtection(id, protect) {
    if (busy || deletionRun || !protection.ready || savingProtection.has(id))
      return;
    savingProtection.add(id);
    selected.delete(id);
    render();
    try {
      await protection.set(id, protect);
      if (protect) noteProtected([id]);
    } catch (e) {
      protectionError(e);
    } finally {
      savingProtection.delete(id);
      render();
      resumeSidebarRefresh();
    }
  }
  async function protectAllOnPage() {
    if (busy || deletionRun || !protection.ready || savingProtection.size)
      return;
    const rows = pageRows().filter((c) => chats.has(c.id));
    const protect = !rows.every((c) => protection.has(c.id));
    const changed = rows
      .filter((c) => protection.has(c.id) !== protect)
      .map((c) => c.id);
    if (!changed.length) return;
    for (const id of changed) {
      savingProtection.add(id);
      selected.delete(id);
    }
    render();
    try {
      await protection.setMany(changed, protect);
      if (protect) noteProtected(changed);
      status(
        (protect ? "Protected " : "Unprotected ") +
          changed.length +
          (changed.length === 1 ? " chat." : " chats."),
      );
    } catch (e) {
      protectionError(e);
    } finally {
      for (const id of changed) savingProtection.delete(id);
      render();
      resumeSidebarRefresh();
    }
  }
  function openChat(event, id) {
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    openRequestedAt = Date.now();
    const link = links().find((el) => chatId(el) === id);
    if (!link) return;
    event.preventDefault();
    const anchor = link.matches("a[href]")
      ? link
      : link.querySelector("a[href]") || link.closest("a[href]");
    (anchor || link).click();
  }
  function toggle() {
    panel.setPanelOpen(panelHidden());
    if (!panelHidden()) {
      if (!deletionRun) {
        needsSidebarRefresh = false;
        currentPage = 0;
        discover({ prioritizeTop: true });
      }
      render();
      showTipsOnce();
    }
  }
  const TIPS_KEY = "chatsweeper:tips-seen";
  async function showTipsOnce() {
    try {
      const values = await chrome.storage.local.get(TIPS_KEY);
      if (values[TIPS_KEY] || panelHidden() || dialogOpen() || busy) return;
      await chrome.storage.local.set({ [TIPS_KEY]: true });
      panel.openDialog("tips");
      render();
    } catch {}
  }
  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "toggle-manager") toggle();
  });
  panel.setActions({
    togglePanel: toggle,
    openDialog: (name) => {
      panel.openDialog(name);
      render();
    },
    closeDialog: (name) => {
      panel.closeDialog(name);
      render();
    },
    changeView: (change) => {
      panel.setView(change);
      if (change.filter) filterNews.delete(change.filter);
      if (change.filter === "protected") newlyProtected.clear();
      currentPage = 0;
      status("", "sort");
      if ("sort" in change) discover();
      render();
    },
    selectChat: (id, checked) => {
      checked && !protection.has(id) && !savingProtection.has(id)
        ? selected.add(id)
        : selected.delete(id);
      status("", "selection");
      render();
    },
    protectedClick: (id) => {
      panel.nudgeRow(id);
      status(
        `“${shortTitle(chats.get(id)?.title || id)}” is protected, so it can't be selected for deletion. Click its shield to unprotect it first.`,
      );
    },
    toggleProtection: (id) => setProtection(id, !protection.has(id)),
    protectAll: protectAllOnPage,
    openChat,
    selectAll: (checked) => {
      for (const c of pageRows())
        checked && !protection.has(c.id) && !savingProtection.has(c.id)
          ? selected.add(c.id)
          : selected.delete(c.id);
      status("", "selection");
      render();
    },
    previousPage: () => {
      if (currentPage > 0) currentPage--;
      render();
    },
    nextPage: () => {
      if ((currentPage + 1) * pageSize < filtered().length) currentPage++;
      render();
    },
    clearDeleted: () => {
      deletedChats.clear();
      currentPage = 0;
      status("Deleted list cleared.");
      render();
    },
    scan: loadMoreChats,
  });
  function showDeleteConfirm(targets) {
    panel.setConfirmCount(targets.size);
    panel.openDialog("delete");
    render();
  }
  function scroller() {
    for (const link of links())
      for (
        let el = link.parentElement;
        el && el !== document.body;
        el = el.parentElement
      ) {
        if (
          el.scrollHeight > el.clientHeight + 30 &&
          /auto|scroll/.test(getComputedStyle(el).overflowY)
        )
          return el;
      }
    return null;
  }
  async function loadMoreChats() {
    if (busy || deletionRun || savingProtection.size) return;
    const scanStatus = (message) => status(message, "scan");
    const knownIds = new Set(
      [...chats.values()].filter((c) => !c.unresolved).map((c) => c.id),
    );
    const completionMessage = () => {
      const added = [...chats.values()].filter(
        (c) => !c.unresolved && !knownIds.has(c.id),
      ).length;
      return added
        ? "Found " + added + " new " + (added === 1 ? "chat." : "chats.")
        : "No new chats found.";
    };
    busy = true;
    stopped = false;
    currentPage = 0;
    render();
    try {
      scanStatus("Checking for new chats…");
      discover({ prioritizeTop: true });
      const container = scroller();
      if (!container) {
        render();
        scanStatus(
          links().some(visible) ? completionMessage() : site.emptyMessage(),
        );
        return;
      }
      const resumeScrollTop = container.scrollTop;
      container.scrollTop = 0;
      // Let the site mount and update the latest rows before scanning older history.
      for (let pass = 0; pass < 4 && !stopped; pass++) {
        await sleep(300);
        discover({ prioritizeTop: true });
        render();
      }
      if (stopped) {
        scanStatus("Scan stopped.");
        return;
      }
      scanStatus("Loading older chats…");
      if (resumeScrollTop > 4) {
        container.scrollTop = resumeScrollTop;
        await sleep(300);
        discover();
        render();
      }
      let stable = 0,
        reachedEnd = false;
      for (let i = 0; i < 150 && !stopped; i++) {
        const before = chats.size,
          height = container.scrollHeight;
        container.scrollTop += Math.max(200, container.clientHeight * 0.8);
        await sleep(700);
        discover();
        render();
        scanStatus("Loading older chats…");
        const bottom =
          container.scrollTop + container.clientHeight >=
          container.scrollHeight - 5;
        stable =
          bottom && before === chats.size && height === container.scrollHeight
            ? stable + 1
            : 0;
        if (stable >= 4) {
          reachedEnd = true;
          break;
        }
      }
      scanStatus(
        stopped
          ? "Scan stopped."
          : reachedEnd
            ? completionMessage()
            : "Scan limit reached; load more to resume.",
      );
    } catch (e) {
      scanStatus(e.message);
    } finally {
      busy = false;
      render();
      resumeSidebarRefresh();
    }
  }
  function missingControl() {
    return new Error(
      `${site.name}’s expected control did not appear. Deletion stopped; check the page before retrying.`,
    );
  }
  async function poll(find, timeout) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      const result = find();
      if (result) return result;
      await sleep(100);
    }
    return null;
  }
  async function waitFor(find, timeout = 5000) {
    const result = await poll(find, timeout);
    if (result) return result;
    throw missingControl();
  }
  const label = site.label;
  const menuSelector = '[role="menu"], .mat-mdc-menu-panel';
  const dialogSelector = '[role="dialog"], [role="alertdialog"], dialog[open]';
  const notificationArea =
    '[data-toasts], [data-sonner-toaster], [role="region"][aria-label="Notifications" i]';
  const isSitePopup = (el) => visible(el) && !el.closest(notificationArea);
  async function assertUnprotected(chat) {
    await protection.refresh();
    if (protection.has(chat.id))
      throw new Error(
        `“${shortTitle(chat.title)}” is protected. Deletion stopped.`,
      );
  }
  function openSitePopups() {
    return [
      ...document.querySelectorAll(dialogSelector + ", " + menuSelector),
    ].filter(isSitePopup);
  }
  async function waitForNoSitePopup() {
    if (await poll(() => !openSitePopups().length, 3000)) return;
    const popup = openSitePopups()[0];
    const kind = popup?.matches(menuSelector) ? "menu" : "dialog";
    const name = (popup?.getAttribute("aria-label") || popup?.textContent || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 60);
    throw new Error(
      `Close the open ${site.name} ${kind}${name ? ` (“${name}”)` : ""} before deleting.`,
    );
  }
  const menuPresses = [
    (button) => button.click(),
    (button) => {
      const mouse = { bubbles: true, cancelable: true, composed: true };
      const pointer = { ...mouse, pointerType: "mouse", isPrimary: true };
      button.dispatchEvent(
        new PointerEvent("pointerdown", { ...pointer, buttons: 1 }),
      );
      button.dispatchEvent(
        new MouseEvent("mousedown", { ...mouse, buttons: 1 }),
      );
      button.dispatchEvent(new PointerEvent("pointerup", pointer));
      button.dispatchEvent(new MouseEvent("mouseup", mouse));
      button.click();
    },
    (button) => {
      button.focus();
      button.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Enter",
          code: "Enter",
          bubbles: true,
          cancelable: true,
          composed: true,
        }),
      );
    },
  ];
  let workingMenuPress = 0;
  function openMenuOf(button) {
    const controlled = button.getAttribute("aria-controls");
    if (controlled) {
      const el = document.getElementById(controlled);
      return visible(el) && el.matches(menuSelector) ? el : null;
    }
    const menus = [...document.querySelectorAll(menuSelector)].filter(
      (el) => visible(el) && !el.parentElement?.closest(menuSelector),
    );
    return menus.length === 1 ? menus[0] : null;
  }
  async function openSiteMenu(button) {
    for (let i = 0; i < menuPresses.length; i++) {
      const press = (workingMenuPress + i) % menuPresses.length;
      menuPresses[press](button);
      const popup = await poll(() => openMenuOf(button), 1000);
      if (popup) {
        workingMenuPress = press;
        return popup;
      }
    }
    throw missingControl();
  }
  async function openDeleteDialog(link) {
    link.scrollIntoView({ block: "nearest" });
    const menu = site.menu(link);
    if (!menu)
      throw new Error(
        `Could not identify this chat’s menu. Expand the sidebar and try again.`,
      );
    const popup = await openSiteMenu(menu);
    const remove = await waitFor(() => {
      const pattern = /^(?:delete|delete chat|delete conversation)$/i;
      const buttons = [
        ...popup.querySelectorAll('[role="menuitem"], button'),
      ].filter((el) => visible(el) && pattern.test(label(el)));
      return buttons.length === 1 ? buttons[0] : null;
    });
    if (stopped)
      throw new Error(
        "Stopped before deletion. Close the open menu to cancel.",
      );
    remove.click();
    const dialog = await waitFor(() => {
      const dialogs = [...document.querySelectorAll(dialogSelector)].filter(
        isSitePopup,
      );
      return dialogs.length === 1 ? dialogs[0] : null;
    });
    const pattern = /delete\s+(?:this\s+)?(?:chat|conversation|session)/i;
    if (!pattern.test(dialog.textContent))
      throw new Error("Unrecognised confirmation dialog. Deletion stopped.");
    return dialog;
  }
  async function deleteChat(chat) {
    await assertUnprotected(chat);
    await waitForNoSitePopup();
    let link = links().find((a) => chatId(a) === chat.id && visible(a));
    if (!link) {
      const container = scroller();
      if (container) {
        container.scrollTop = 0;
        await sleep(500);
        for (let i = 0; i < 150 && !stopped; i++) {
          link = links().find((a) => chatId(a) === chat.id && visible(a));
          if (link) break;
          const top = container.scrollTop;
          container.scrollTop += Math.max(200, container.clientHeight * 0.8);
          await sleep(400);
          if (container.scrollTop === top) break;
        }
      }
    }
    if (stopped) throw new Error("Deletion stopped.");
    if (!link && !links().some(visible))
      throw new Error(
        "Sidebar closed during deletion. Expand " +
          site.name +
          "’s sidebar and try again; no further chats were deleted.",
      );
    if (!link)
      throw new Error(
        `Cannot locate “${shortTitle(chat.title)}” in the sidebar. Deletion stopped.`,
      );
    const dialog = await openDeleteDialog(link);
    const confirmations = [...dialog.querySelectorAll("button")].filter(
      (b) =>
        /^(delete|delete chat|delete conversation)$/i.test(label(b)) &&
        !b.disabled &&
        visible(b),
    );
    if (confirmations.length !== 1)
      throw new Error(`Could not identify ${site.name}’s Delete confirmation.`);
    await assertUnprotected(chat);
    if (stopped)
      throw new Error(
        `Stopped before confirmation. Close the ${site.name} dialog to cancel.`,
      );
    confirmations[0].click();
    await waitFor(
      () => !visible(dialog) && !links().some((a) => chatId(a) === chat.id),
      10000,
    );
    chats.delete(chat.id);
    deletedChats.set(chat.id, {
      id: chat.id,
      title: chat.title,
      url: chat.url,
    });
    selected.delete(chat.id);
    addFilterNews("deleted");
  }
  const ROW_LEAVE_MS = 350;
  async function retireDeleted(run, keepId = null) {
    const ids = run.rows
      .filter((c) => c.id !== keepId && run.states.get(c.id) === "deleted")
      .map((c) => c.id);
    if (!ids.length) return;
    for (const id of ids) run.leaving.add(id);
    render();
    panel.nudgeFilter();
    await sleep(ROW_LEAVE_MS);
    run.rows = run.rows.filter((c) => !ids.includes(c.id));
    for (const id of ids) run.leaving.delete(id);
    if (keepId && deletionRun === run) followDeletion(keepId);
    else render();
  }
  function followDeletion(id) {
    const index = deletionRun.rows.findIndex((chat) => chat.id === id);
    currentPage = Math.floor(index / pageSize);
    render();
    panel.revealRow(id);
  }
  const bulk = site.bulk;
  function bulkRows() {
    const list = bulk && document.querySelector(site.lists);
    return list ? [...list.querySelectorAll(bulk.rows)] : [];
  }
  const rowTitle = (row) =>
    (row.querySelector(bulk.name)?.textContent || "").trim();
  const rowBox = (row) => row.querySelector(bulk.checkbox);
  const ticked = (row) => rowBox(row)?.getAttribute("aria-checked") === "true";
  const inSelection = () => !!document.querySelector(bulk.toolbar);
  async function closeSiteMenu(popup) {
    for (const target of [popup, document.activeElement, document])
      target?.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Escape",
          code: "Escape",
          bubbles: true,
          cancelable: true,
          composed: true,
        }),
      );
    await poll(() => !visible(popup), 1000);
  }
  async function leaveSelection() {
    if (!inSelection()) return;
    const exit = [...document.querySelectorAll(bulk.exit)].find(visible);
    exit?.click();
    await poll(() => !inSelection(), 3000);
  }
  async function cancelSiteDialog(dialog) {
    [...dialog.querySelectorAll("button")]
      .find((b) => /^cancel$/i.test(label(b)))
      ?.click();
    await poll(() => !visible(dialog), 2000);
    await leaveSelection();
  }
  async function sweepWithSiteSelection(run, queue) {
    if (!bulk || site.listSource() !== "list") return false;
    const targets = new Set(
      queue.filter((c) => !protection.has(c.id)).map((c) => c.id),
    );
    if (targets.size < 2) return false;
    const listed = links().map((link) => ({
      id: chatId(link),
      title: titleOf(link),
    }));
    if (listed.length !== bulkRows().length) return false;
    if (![...targets].every((id) => listed.some((chat) => chat.id === id)))
      return false;
    const shared = (title) =>
      listed.filter((chat) => chat.title === title).length > 1;
    if (listed.some((chat) => targets.has(chat.id) && shared(chat.title)))
      return false;
    await waitForNoSitePopup();
    const first = links().find((link) => targets.has(chatId(link)));
    first.scrollIntoView({ block: "nearest" });
    const menu = site.menu(first);
    if (!menu) return false;
    const popup = await openSiteMenu(menu);
    const enter = await poll(
      () =>
        [...popup.querySelectorAll('[role="menuitem"], button')].find(
          (el) => visible(el) && el.matches(bulk.enter),
        ),
      2000,
    );
    if (!enter) {
      await closeSiteMenu(popup);
      return false;
    }
    enter.click();
    if (!(await poll(() => inSelection() && bulkRows().length, 3000))) {
      await leaveSelection();
      return false;
    }
    const sameList = () => {
      const rows = bulkRows();
      return (
        rows.length === listed.length &&
        rows.every((row, i) => rowTitle(row) === listed[i].title)
      );
    };
    const exact = () =>
      sameList() &&
      bulkRows().every((row, i) => ticked(row) === targets.has(listed[i].id));
    if (!sameList()) {
      await leaveSelection();
      return false;
    }
    for (let i = 0; i < listed.length; i++) {
      const want = targets.has(listed[i].id);
      if (ticked(bulkRows()[i]) === want) continue;
      rowBox(bulkRows()[i])?.click();
      await poll(() => ticked(bulkRows()[i]) === want, 1000);
    }
    await protection.refresh();
    if (!exact() || stopped || [...targets].some((id) => protection.has(id))) {
      await leaveSelection();
      return false;
    }
    const remove = [
      ...(document.querySelector(bulk.toolbar)?.querySelectorAll(bulk.remove) ||
        []),
    ].find((b) => visible(b) && !b.disabled);
    if (!remove) {
      await leaveSelection();
      return false;
    }
    remove.click();
    const dialog = await poll(() => {
      const dialogs = [...document.querySelectorAll(dialogSelector)].filter(
        isSitePopup,
      );
      return dialogs.length === 1 ? dialogs[0] : null;
    }, 5000);
    if (!dialog) {
      await leaveSelection();
      throw missingControl();
    }
    const text = dialog.textContent.replace(/\s+/g, " ");
    const count = text.match(
      /(\d+)\s+(?:chats?|sessions?|conversations?)\s+will be deleted/i,
    );
    if (
      !/delete\s+selected/i.test(text) ||
      Number(count?.[1]) !== targets.size
    ) {
      await cancelSiteDialog(dialog);
      throw new Error("Unrecognised confirmation dialog. Deletion stopped.");
    }
    const confirmations = [...dialog.querySelectorAll("button")].filter(
      (b) => /^delete$/i.test(label(b)) && !b.disabled && visible(b),
    );
    if (confirmations.length !== 1) {
      await cancelSiteDialog(dialog);
      throw new Error(`Could not identify ${site.name}’s Delete confirmation.`);
    }
    await protection.refresh();
    if (stopped || !exact() || [...targets].some((id) => protection.has(id))) {
      await cancelSiteDialog(dialog);
      if (stopped)
        throw new Error(
          "Deletion stopped before confirmation; nothing was deleted.",
        );
      return false;
    }
    for (const id of targets) run.states.set(id, "deleting");
    status("Deleting…", "deletion");
    render();
    confirmations[0].click();
    const titles = new Set(
      listed.filter((chat) => targets.has(chat.id)).map((chat) => chat.title),
    );
    await waitFor(
      () =>
        !visible(dialog) &&
        !bulkRows().some((row) =>
          titles.has(inSelection() ? rowTitle(row) : titleOf(row)),
        ),
      15000,
    );
    await leaveSelection();
    for (const chat of queue) {
      if (!targets.has(chat.id)) {
        selected.delete(chat.id);
        run.states.set(chat.id, "protected");
        continue;
      }
      chats.delete(chat.id);
      deletedChats.set(chat.id, {
        id: chat.id,
        title: chat.title,
        url: chat.url,
      });
      selected.delete(chat.id);
      addFilterNews("deleted");
      run.done++;
      run.states.set(chat.id, "deleted");
    }
    render();
    return true;
  }
  const deleteChats = async (confirmed = false) => {
    if (busy || savingProtection.size || dialogOpen()) return;
    if (!protection.ready) return;
    const targets = new Set(
      [...selected].filter((id) => chats.has(id) && !protection.has(id)),
    );
    if (!targets.size) {
      status("No unprotected chats selected.");
      return;
    }
    if (!links().some(visible)) {
      sidebarShown = false;
      panel.nudgeDelete();
      status(
        "Sidebar closed; ChatSweeper deletes chats through " +
          site.name +
          "’s sidebar menus. Expand the sidebar and try again.",
      );
      return;
    }
    if (targets.size >= 2 && settings.get().confirmDelete && !confirmed) {
      showDeleteConfirm(targets);
      return;
    }
    // Keep a fixed view, including protected neighbours, while site rows disappear.
    const rows = orderRows(
      [...chats.values()].filter((c) => !c.unresolved).map((c) => ({ ...c })),
    );
    const queue = rows.filter((chat) => targets.has(chat.id));
    const run = {
      rows,
      states: new Map(queue.map((c) => [c.id, "queued"])),
      total: queue.length,
      done: 0,
      activeId: null,
      leaving: new Set(),
    };
    deletionRun = run;
    busy = true;
    stopped = false;
    status("Starting deletion…", "deletion");
    render();
    try {
      await protection.refresh();
      const swept = await sweepWithSiteSelection(run, queue);
      for (const chat of swept ? [] : queue) {
        if (stopped) break;
        if (protection.has(chat.id)) {
          selected.delete(chat.id);
          run.states.set(chat.id, "protected");
          followDeletion(chat.id);
          await sleep(250);
          continue;
        }
        run.activeId = chat.id;
        run.states.set(chat.id, "deleting");
        status("Deleting…", "deletion");
        followDeletion(chat.id);
        await sleep(150);
        if (stopped) break;
        await deleteChat(chat);
        run.done++;
        run.states.set(chat.id, "deleted");
        run.activeId = null;
        render();
        await Promise.all([sleep(400), retireDeleted(run, chat.id)]);
      }
      status(
        stopped
          ? "Deletion stopped."
          : run.done
            ? `Deleted ${run.done} ${run.done === 1 ? "chat" : "chats"}. Choose Show → Deleted to see them; that list is only kept in this tab.`
            : "Deletion finished.",
        "deletion",
      );
    } catch (e) {
      if (run.activeId)
        run.states.set(
          run.activeId,
          protection.has(run.activeId) ? "protected" : "error",
        );
      status(e.message, "deletion");
    } finally {
      await retireDeleted(run);
      busy = false;
      deletionRun = null;
      render();
      resumeSidebarRefresh();
    }
  };
  panel.setActions({
    delete: () => deleteChats(),
    confirmDelete: () => {
      panel.closeDialog("delete");
      deleteChats(true);
    },
    stop: () => {
      stopped = true;
      status("Stopping…");
    },
    canShowDeleteTip: () => !deletionRun && !links().some(visible),
  });
  function scheduleSidebarRefresh() {
    needsSidebarRefresh = true;
    if (scheduled !== null) return;
    scheduled = setTimeout(() => {
      scheduled = null;
      if (!needsSidebarRefresh || busy || deletionRun || panelHidden()) return;
      needsSidebarRefresh = false;
      discover({ prioritizeTop: true });
      render();
    }, 250);
  }
  function resumeSidebarRefresh() {
    if (needsSidebarRefresh && !busy && !deletionRun && !panelHidden())
      scheduleSidebarRefresh();
  }
  new MutationObserver((records) => {
    if (records.some(site.isRelevantMutation)) scheduleSidebarRefresh();
  }).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [
      "href",
      "data-conversation-id",
      "data-chat-id",
      "data-test-id",
      "data-testid",
      "jslog",
      "id",
      "title",
      "aria-label",
      "class",
    ],
  });
  window.addEventListener("focus", scheduleSidebarRefresh);
  window.addEventListener("popstate", scheduleSidebarRefresh);
  window.navigation?.addEventListener(
    "navigatesuccess",
    scheduleSidebarRefresh,
  );
  window.addEventListener("pagehide", () => {
    if (panelHidden() || Date.now() - openRequestedAt > 10000) return;
    try {
      sessionStorage.setItem(REOPEN_KEY, "1");
    } catch {}
  });
  try {
    if (sessionStorage.getItem(REOPEN_KEY)) {
      sessionStorage.removeItem(REOPEN_KEY);
      toggle();
    }
  } catch {}
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) scheduleSidebarRefresh();
  });
})();
