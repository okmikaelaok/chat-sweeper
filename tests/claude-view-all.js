(() => {
  const fixture = {
    rows: [],
    older: [],
    deleted: [],
    menusOpened: [],
    perChatDeletes: [],
    bulkConfirms: [],
    everChecked: new Set(),
    selectEntered: 0,
    exits: 0,
    selecting: false,
    checked: new Set(),
    options: { reorderOnSelect: false, wrongCount: false, preselect: true },
  };
  let pane = null,
    olderLoaded = false;

  function menuItem(text, key, testId) {
    const item = document.createElement("div");
    item.setAttribute("role", "menuitem");
    item.dataset.testid = testId;
    item.innerHTML = `<span>${text}</span><span aria-hidden="true"><kbd>${key}</kbd></span>`;
    return item;
  }

  function claudeButton(text) {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span aria-hidden="true"><span data-cds-part="paint"></span></span><span>${text}</span>`;
    return button;
  }

  function confirmDialog(title, text, onConfirm) {
    const dialog = document.createElement("div");
    dialog.setAttribute("role", "alertdialog");
    dialog.innerHTML = `<h2>${title}</h2><p>${text}</p>`;
    const cancel = claudeButton("Cancel");
    cancel.onclick = () => dialog.remove();
    const confirm = claudeButton("Delete");
    confirm.onclick = () => {
      dialog.remove();
      onConfirm();
    };
    dialog.append(cancel, confirm);
    document.body.append(dialog);
  }

  function removeChats(ids) {
    for (const id of ids) {
      fixture.deleted.push(id);
      document.querySelector(`[data-row-key="chat:${id}"]`)?.remove();
    }
    fixture.rows = fixture.rows.filter((row) => !ids.includes(row.id));
  }

  function openMenu(chat) {
    fixture.menusOpened.push(chat.id);
    const popup = document.createElement("div");
    popup.setAttribute("role", "menu");
    popup.addEventListener("keydown", (event) => {
      if (event.key === "Escape") popup.remove();
    });
    const select = menuItem("Select", "S", "select-for-bulk-trigger");
    select.onclick = () => {
      popup.remove();
      fixture.selectEntered++;
      fixture.selecting = true;
      if (fixture.options.preselect) {
        fixture.checked.add(chat.id);
        fixture.everChecked.add(chat.id);
      }
      if (fixture.options.reorderOnSelect)
        fixture.rows.unshift(fixture.rows.pop());
      render();
    };
    const archive = menuItem("Archive", "A", "archive-chat-trigger");
    archive.onclick = () => {
      throw new Error("Archive must never be used");
    };
    const remove = menuItem("Delete", "D", "delete-chat-trigger");
    remove.onclick = () => {
      popup.remove();
      confirmDialog(
        "Delete chat?",
        "This chat will be permanently deleted. This can’t be undone.",
        () => {
          fixture.perChatDeletes.push(chat.id);
          removeChats([chat.id]);
          render();
        },
      );
    };
    popup.append(select, archive, remove);
    document.body.append(popup);
  }

  function name(title) {
    return `<span data-row-name=""><span><span>${title}</span></span></span>`;
  }

  function rowElement(chat) {
    const row = document.createElement("tr");
    row.setAttribute("data-history-row", "");
    row.style.height = "48px";
    const time = '<time datetime="2026-12-14T23:49:53.188Z">6m ago</time>';
    if (!fixture.selecting) {
      row.innerHTML = `<td><a href="/chat/${chat.id}"><span>${name(chat.title)}<span aria-hidden="true"><span>New reply</span>${time}</span></span></a></td><td><span>Unread response</span>${time}<button type="button" aria-label="More options for ${chat.title}" aria-haspopup="menu" aria-expanded="false"></button></td>`;
      row.querySelector("button").onclick = () => openMenu(chat);
      return row;
    }
    const checked = fixture.checked.has(chat.id);
    row.dataset.selected = String(checked);
    row.innerHTML = `<td><span><span role="checkbox" tabindex="0" aria-checked="${checked}"></span><input type="checkbox" aria-hidden="true" tabindex="-1"></span>${name(chat.title)}</td><td>${time}</td>`;
    row.querySelector('[role="checkbox"]').onclick = (event) => {
      const box = event.currentTarget;
      if (fixture.checked.has(chat.id)) fixture.checked.delete(chat.id);
      else {
        fixture.checked.add(chat.id);
        fixture.everChecked.add(chat.id);
      }
      const now = fixture.checked.has(chat.id);
      box.setAttribute("aria-checked", String(now));
      row.dataset.selected = String(now);
    };
    return row;
  }

  function header() {
    const head = document.createElement("header");
    head.innerHTML =
      '<span role="checkbox" aria-label="Select all" aria-checked="mixed"></span><button type="button" aria-label="Exit selection"></button><div role="group" aria-label="Actions for the selection"><button type="button" aria-label="Mark as read"></button><button type="button" aria-label="Delete"></button></div>';
    head.querySelector('[aria-label="Select all"]').onclick = () => {
      throw new Error("Select all must never be used");
    };
    head.querySelector('[aria-label="Mark as read"]').onclick = () => {
      throw new Error("Mark as read must never be used");
    };
    head.querySelector('[aria-label="Exit selection"]').onclick = () => {
      fixture.exits++;
      fixture.selecting = false;
      fixture.checked.clear();
      render();
    };
    head.querySelector('[aria-label="Delete"]').onclick = () => {
      const ids = fixture.rows
        .map((row) => row.id)
        .filter((id) => fixture.checked.has(id));
      const shown = ids.length + (fixture.options.wrongCount ? 1 : 0);
      confirmDialog(
        "Delete selected?",
        `${shown} chats will be deleted. This can’t be undone.`,
        () => {
          fixture.bulkConfirms.push(ids.length);
          removeChats(ids);
          fixture.checked.clear();
          render();
        },
      );
    };
    return head;
  }

  function render() {
    if (!pane) return;
    const panel = pane.querySelector("[data-history-panel]");
    panel.querySelector("header")?.remove();
    if (fixture.selecting) panel.prepend(header());
    panel
      .querySelector("tbody")
      .replaceChildren(...fixture.rows.map(rowElement));
  }

  fixture.setup = ({ titles, older = [], sidebar = [] }) => {
    fixture.rows = titles.map(([id, title]) => ({ id, title }));
    fixture.older = older.map(([id, title]) => ({ id, title }));
    const recents = document.getElementById("recents");
    for (const [id, title] of sidebar) {
      const row = document.createElement("li");
      row.dataset.rowKey = "chat:" + id;
      row.innerHTML = `<a href="/chat/${id}" data-row-main-button="true"><span dir="auto">${title}</span></a><button type="button" aria-label="More options for ${title}" aria-haspopup="menu" data-action="row"></button>`;
      recents.append(row);
    }
    fixture.show();
  };

  fixture.show = () => {
    pane = document.createElement("div");
    pane.dataset.testid = "pane-scroller";
    pane.style.cssText = "height: 200px; overflow-y: auto";
    pane.innerHTML =
      '<div data-history-panel="" role="region" aria-label="Your library"><table><tbody></tbody></table></div>';
    const current = pane;
    const loadOlder = setInterval(() => {
      if (current !== pane) return clearInterval(loadOlder);
      if (
        olderLoaded ||
        !fixture.older.length ||
        pane.scrollTop + pane.clientHeight < pane.scrollHeight - 5
      )
        return;
      clearInterval(loadOlder);
      olderLoaded = true;
      setTimeout(() => {
        fixture.rows.push(...fixture.older);
        render();
      }, 100);
    }, 50);
    document.getElementById("main").replaceChildren(pane);
    render();
  };

  fixture.hide = () => {
    pane = null;
    document.getElementById("main").replaceChildren();
  };

  fixture.add = (id, title) => {
    fixture.rows.push({ id, title });
    render();
  };

  fixture.rename = (id, title) => {
    fixture.rows.find((row) => row.id === id).title = title;
    render();
  };

  globalThis.ClaudeViewAll = fixture;
})();
