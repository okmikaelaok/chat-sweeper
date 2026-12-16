(() => {
  const themeKey = "chatsweeper:theme";
  const page = document.documentElement;
  const themeButtons = [...document.querySelectorAll("[data-theme-choice]")];
  const showTheme = (theme = "system") =>
    themeButtons.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.themeChoice === theme),
      ),
    );
  chrome.storage.local
    .get(themeKey)
    .then((saved) => showTheme(saved[themeKey]));
  chrome.storage.onChanged.addListener((changes) => {
    if (themeKey in changes) showTheme(changes[themeKey].newValue);
  });
  themeButtons.forEach((button) =>
    button.addEventListener("click", () =>
      chrome.storage.local.set({ [themeKey]: button.dataset.themeChoice }),
    ),
  );

  const view = document.querySelector(".chat-view");
  const navLinks = [...document.querySelectorAll(".landing-nav a[href^='#']")];
  const sections = navLinks.map((link) =>
    document.querySelector(link.getAttribute("href")),
  );
  const landingThread = document.getElementById("landing-thread");
  const chatThread = document.getElementById("chat-thread");
  const markCurrent = () => {
    if (landingThread.hidden) {
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
      return;
    }
    const line = view.getBoundingClientRect().top + 120;
    const atEnd =
      view.scrollTop + view.clientHeight >= view.scrollHeight - 4 &&
      view.scrollTop > 0;
    let current = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= line) current = index;
    });
    if (atEnd) current = sections.length - 1;
    navLinks.forEach((link, index) =>
      index === current
        ? link.setAttribute("aria-current", "location")
        : link.removeAttribute("aria-current"),
    );
  };
  view.addEventListener("scroll", markCurrent, { passive: true });
  addEventListener("resize", markCurrent);
  markCurrent();

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const botAvatar = () => {
    const avatar = make("span", "bot-avatar");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute(
      "d",
      "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
    );
    svg.append(path);
    avatar.append(svg);
    return avatar;
  };
  const renderBlock = (block) => {
    if (typeof block === "string") return make("p", "", block);
    if (block.list) {
      const list = make("ul", "chat-list");
      list.append(...block.list.map((item) => make("li", "", item)));
      return list;
    }
    if (block.code) {
      const pre = make("pre");
      pre.append(make("code", "", block.code));
      return pre;
    }
    if (block.quote) return make("blockquote", "", block.quote);
    const figure = make("figure", "chat-image");
    const image = make("img");
    Object.assign(image, {
      src: block.image,
      alt: block.alt,
      width: 640,
      height: 360,
    });
    figure.append(image, make("figcaption", "", block.caption));
    return figure;
  };
  const renderChat = (title) => {
    const turns = globalThis.liveDemoChats?.[title] ?? [
      { ask: title, reply: [] },
    ];
    chatThread.replaceChildren(
      ...turns.map((turn) => {
        const section = make("section", "turn");
        const answer = make("div", "answer");
        const body = make("div", "answer-body");
        body.append(...turn.reply.map(renderBlock));
        answer.append(botAvatar(), body);
        section.append(make("p", "ask", turn.ask), answer);
        return section;
      }),
    );
  };

  addEventListener("live-demo-chat", (event) => {
    const { title } = event.detail;
    landingThread.hidden = !!title;
    chatThread.hidden = !title;
    if (title) {
      renderChat(title);
      view.scrollTop = 0;
    }
    markCurrent();
  });
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href^='#']");
    const turn = link && document.querySelector(link.getAttribute("href"));
    if (!turn) return;
    event.preventDefault();
    if (!chatThread.hidden) liveDemoShowChat(null);
    turn.scrollIntoView({ block: "start" });
    if (!turn.hasAttribute("tabindex")) turn.setAttribute("tabindex", "-1");
    turn.focus({ preventScroll: true });
    if (!turn.classList.contains("turn")) return;
    document
      .querySelectorAll(".turn.is-highlighted")
      .forEach((lit) => lit.classList.remove("is-highlighted"));
    void turn.offsetWidth;
    turn.classList.add("is-highlighted");
  });
  for (const type of ["animationend", "animationcancel"])
    landingThread.addEventListener(type, (event) =>
      event.target.classList.remove("is-highlighted"),
    );

  const shadow = document.getElementById("chatsweeper-root")?.shadowRoot;
  const focusSearch = (tries = 0) => {
    const search = shadow?.getElementById("search");
    if (search && shadow.getElementById("panel")?.hidden === false)
      search.focus();
    else if (tries < 30) requestAnimationFrame(() => focusSearch(tries + 1));
  };
  document.getElementById("try-now").addEventListener("click", () => {
    if (shadow?.getElementById("panel")?.hidden)
      shadow.getElementById("launch")?.click();
    focusSearch();
  });
  const syncPanelRoom = () =>
    page.toggleAttribute(
      "data-panel-open",
      shadow?.getElementById("panel")?.hidden === false,
    );
  if (shadow)
    new MutationObserver(syncPanelRoom).observe(shadow, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });
  syncPanelRoom();
})();
