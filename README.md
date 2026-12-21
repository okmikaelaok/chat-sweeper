<div align="center">
  <img src="extension/assets/icon-128.png" width="64" height="64" alt="ChatSweeper icon">
  <h1>ChatSweeper</h1>
  <p><strong>v1.0.1</strong></p>
  <p><strong>Select. Manage. Keep or Sweep.</strong></p>
  <p>Find, organize and delete ChatGPT, Claude and Gemini chats from one panel.</p>
  <p>
    <a href="https://chatsweeper.com"><img src="docs/images/buttons/live-demo.svg" width="272" height="64" alt="Try the live demo on chatsweeper.com, no install"></a>
    <a href="https://chromewebstore.google.com/detail/chatsweeper/debcjnmpnaookhohgfhlgmpppaofkmpk"><img src="docs/images/buttons/chrome-web-store.svg" width="272" height="64" alt="Get ChatSweeper from the Chrome Web Store"></a>
    <a href="#install"><img src="docs/images/buttons/edge-add-ons-soon.svg" width="232" height="64" alt="Edge Add-ons: coming soon"></a>
  </p>
  <p><strong>Works on:</strong> <a href="https://chatgpt.com/">ChatGPT</a> · <a href="https://claude.ai/new">Claude</a> · <a href="https://gemini.google.com/app">Gemini</a></p>
  <p><strong>Browsers:</strong> Chrome, Edge, Brave and Opera, and other desktop Chromium browsers. Firefox and Safari are on the <a href="#roadmap">roadmap</a>: plans, not dates.</p>
  <p><a href="#gallery">Gallery</a> · <a href="#install">Install</a> · <a href="#roadmap">Roadmap</a> · <a href="docs/USAGE.md">Usage</a> · <a href="docs/DEVELOPMENT.md">Development</a> · <a href=".storybook/README.md">Storybook</a> · <a href="LICENSE">GPLv3</a></p>
</div>

## Features

The main chat management features are ready, in both light and dark mode.

- **Live demo:** click the extension icon on any other site to open the ChatSweeper landing page, a pretend chat site where you can try the panel without signing in. Nothing you do there touches your real chats.
- **Detect:** recognizes ChatGPT, Claude or Gemini automatically. Open ChatSweeper in a tab for each site and switch between them; each tab manages its own site's chats.
- **Discover:** count sidebar chats and check for new entries before loading older history. View 25, 50 or 100 chats per page.
- **Select:** choose individual chats or the whole current page. Selections carry across pages.
- **Open:** the eye button opens a chat like the site's own sidebar, and the open chat is highlighted.
- **Search and show:** search full titles and filter by selection, protection or deleted chats. After a change, a green dot beside Protected or a red dot beside Deleted in the **Show** menu points you to it.
- **Sort:** title A–Z/Z–A or discovery order.
- **Protect:** save chats you want to keep. Protection persists across reloads and prevents ChatSweeper from deleting those chats.
- **Protect all:** protect every chat on the current page (after search and filters) in one click; the button then becomes **Unprotect all**.
- **Delete:** review the selected count in Status, then use **Delete selected chats** to start permanent deletion. Deleting 2 or more chats asks for confirmation first. The list follows the active row and marks protected chats as skipped, and **Show → Deleted** lists what was deleted in this tab, with **Clear list** to empty it.
- **Tips:** a short "Before you start" dialog the first time the panel opens. The same tips, plus the limitations, stay in About.
- **Settings:** confirm before deleting, chats per page and opening the panel when the site loads.
- **Appearance:** shadcn/ui, Tailwind CSS and Lucide icons, with automatic system detection and saved System / Light / Dark themes.
- **Privacy:** no analytics, private chat API calls or external data collection. Only protected IDs, theme preferences and settings are saved locally. [Privacy policy →](https://chatsweeper.com/privacy)

## Gallery

**ChatGPT** (dark theme): deleting chats, with deleted, deleting, queued and protected rows

<a href="docs/images/v0.15.1/fullscreen-deleting-dark-chatgpt.png"><img src="docs/images/v0.15.1/fullscreen-deleting-dark-chatgpt.png" width="800" alt="ChatSweeper in dark mode beside a ChatGPT chat, deleting 15 chats: a deleted row is crossed out, one row is deleting, one is queued and protected rows are skipped"></a>

**Claude** (light theme)

<a href="docs/images/v0.15.1/fullscreen-deleting-light-claude.png"><img src="docs/images/v0.15.1/fullscreen-deleting-light-claude.png" width="800" alt="ChatSweeper in light mode beside a Claude chat, deleting 13 chats with deleted, queued and protected rows"></a>

**Gemini** (light theme)

<a href="docs/images/v0.15.1/fullscreen-deleting-light-gemini.png"><img src="docs/images/v0.15.1/fullscreen-deleting-light-gemini.png" width="800" alt="ChatSweeper in light mode beside a Gemini chat, deleting 19 chats, with the open chat highlighted by its eye button"></a>

**Landing page and live demo**

<a href="docs/images/v0.15.1/landing-page-demo-1.png"><img src="docs/images/v0.15.1/landing-page-demo-1.png" width="800" alt="The ChatSweeper landing page: a pretend chat site with a nav menu, badges, a LIVE DEMO badge, the ChatSweeper story told as a chat, and the ChatSweeper panel open on the right"></a>

<details>
<summary>More examples: a demo chat, Claude View all, chat list, search, Load more chats, Show, Sort and the Deleted view</summary>

**A demo chat on the landing page**

<a href="docs/images/v0.15.1/landing-page-demo-2.png"><img src="docs/images/v0.15.1/landing-page-demo-2.png" width="800" alt="A pretend chat about planning a weekend in Kyoto on the ChatSweeper landing page, with an illustration of a torii gate, and the open chat highlighted in the ChatSweeper panel"></a>

**Claude View all, showing protected chats**

<a href="docs/images/v0.15.1/fullscreen-protected-dark-claude.png"><img src="docs/images/v0.15.1/fullscreen-protected-dark-claude.png" width="800" alt="ChatSweeper in dark mode on Claude's View all page, with the Show menu open and the list filtered to 24 protected chats"></a>

**Panel close-ups**

<a href="docs/images/v0.15.1/panel-chatlist-dark.png"><img src="docs/images/v0.15.1/panel-chatlist-dark.png" width="260" alt="ChatSweeper panel in dark mode on Gemini with selected and protected chats, sorted by title A–Z"></a>
<a href="docs/images/v0.15.1/panel-search-light.png"><img src="docs/images/v0.15.1/panel-search-light.png" width="260" alt="ChatSweeper panel in light mode on ChatGPT, searching chat titles for Expla with matching chats selected"></a>
<a href="docs/images/v0.15.1/panel-loading-dark.png"><img src="docs/images/v0.15.1/panel-loading-dark.png" width="260" alt="ChatSweeper panel in dark mode on ChatGPT after Load more chats, reporting Found 9 new chats"></a>

<a href="docs/images/v0.15.1/panel-showfilter-dark.png"><img src="docs/images/v0.15.1/panel-showfilter-dark.png" width="260" alt="ChatSweeper Show menu in dark mode with All chats, Selected, Protected, Unprotected and Deleted, filtered to protected chats"></a>
<a href="docs/images/v0.15.1/panel-sortby-light.png"><img src="docs/images/v0.15.1/panel-sortby-light.png" width="260" alt="ChatSweeper Sort menu in light mode with Discovery order, Title A–Z and Title Z–A, above protected chats and an Unprotect all button"></a>
<a href="docs/images/v0.15.1/panel-deletedlist-light.png"><img src="docs/images/v0.15.1/panel-deletedlist-light.png" width="260" alt="ChatSweeper Deleted view in light mode on Claude, listing crossed-out deleted chats above a Clear list button"></a>

</details>

## Install

### From the Chrome Web Store

1. Open [ChatSweeper on the Chrome Web Store](https://chromewebstore.google.com/detail/chatsweeper/debcjnmpnaookhohgfhlgmpppaofkmpk) and click **Add to Chrome**.
2. Refresh [ChatGPT](https://chatgpt.com/), [Claude](https://claude.ai/new) or [Gemini](https://gemini.google.com/app), sign in and expand the chat sidebar.
3. Open ChatSweeper with the purple **ChatSweeper** button in the bottom-right corner, or the browser's extension icon.

The store installs updates automatically. Most Chromium browsers, such as Edge, Brave and Opera, can install from the Chrome Web Store too; some ask you to allow extensions from other stores first.

### From GitHub

These steps work in any desktop Chromium browser, such as Chrome, Edge, Brave and Opera. No build step or API key is needed.

1. Download `chatsweeper-extension-vX.Y.Z.zip` from the [latest release](https://github.com/okmikaelaok/chat-sweeper/releases/latest).
2. Extract it. On Windows, right-click the zip and choose **Extract All**. This creates a `chatsweeper-extension-vX.Y.Z` folder.
3. Open your browser's extensions page, for example `chrome://extensions` in Chrome or `edge://extensions` in Edge, and switch on **Developer mode** (top right in Chrome, left side in Edge).
4. Click **Load unpacked** and select the extracted `chatsweeper-extension-vX.Y.Z` folder, the one that contains `manifest.json`.

   <img src="docs/images/load-chatsweeper.png" width="563" alt="Chrome's Extensions page: click Load unpacked, then select the extracted chatsweeper-extension folder in the file picker">

5. Refresh [ChatGPT](https://chatgpt.com/), [Claude](https://claude.ai/new) or [Gemini](https://gemini.google.com/app), sign in and expand the chat sidebar.
6. Open ChatSweeper with the purple **ChatSweeper** button in the bottom-right corner, or the browser's extension icon. On any other site, the extension icon opens the landing page with the live demo.

   <img src="docs/images/floating-action-button.png" width="450" alt="The purple ChatSweeper button in the bottom-right corner of ChatGPT">

**Installing from the source code instead?** Download or clone this repository, then in step 4 select the `extension/` folder inside it.

To update a GitHub install, extract the new zip and copy its files into the folder you loaded before (replace them), click **Reload** on the extension card, then refresh your chat tabs. Don't remove the extension: that deletes your protected chats and settings.

**Browsers:** ChatSweeper is designed for desktop Chromium browsers, such as Chrome, Edge, Brave and Opera. Chromium is the open-source engine those browsers share, so ChatSweeper is not Chrome-only. Chrome is locally tested; the others are expected to work. ChatSweeper is on the [Chrome Web Store](https://chromewebstore.google.com/detail/chatsweeper/debcjnmpnaookhohgfhlgmpppaofkmpk), and an Edge Add-ons listing is coming soon. In any Chromium browser, you can also load the zip from the [latest release](https://github.com/okmikaelaok/chat-sweeper/releases/latest) instead. Mobile and small screens, Firefox and Safari are on the [roadmap](#roadmap). Access is limited to ChatGPT (and its legacy hostname), Claude and Gemini, with `activeTab` and `storage` permissions.

## Limitations

- **Works through the page, not an API.** ChatSweeper presses the site's own sidebar menus, confirms the site's own Delete dialog and waits for the chat to disappear. It uses no private APIs. If a site changes its layout or wording (English only), ChatSweeper stops rather than guessing. Server-side deletion is not independently confirmed.
- **Only lists what the sidebar shows.** Discovery reads chat links on the page, so counts cover chats discovered in the current tab. Collapsed sections (Recents, ChatGPT Projects and project folders), searches, archived chats and unloaded older history limit what it finds; **Load more chats** scrolls to load more. Chats deleted on the site leave the list; a chat missing from the end of the loaded list stays, since it may only be unloaded.
- **On Claude, use View all.** Claude's sidebar only shows recent chats. Open **View all** in the sidebar (`claude.ai/chats`) and ChatSweeper lists the full list instead, including older chats loaded with **Load more chats**. On other Claude pages, Status suggests opening View all. Claude support is new: it follows the same steps as the other sites (the chat's **…** menu, **Delete**, then Claude's own confirmation), built from Claude's current page layout. Try it on a disposable chat first.
- **Protection is local and ChatSweeper-only.** Protected chat IDs are stored per site in the browser's extension storage, checked before each deletion and again right before confirming. A change in another tab stops the run. Protection does not block manual deletion on the site. Saved IDs and settings stay until you unprotect the chats or remove ChatSweeper: clearing cookies or browsing data does not remove them, and they are not synced to other devices.
- **Deletion needs the tab in front.** Chats are deleted one at a time in the active tab. Chrome slows down background tabs, so a run stops if you switch away; interacting with that tab during a run can also interfere. Expect roughly 2 to 4 seconds per chat.
- **The Deleted list is per tab and in memory only**; it clears on reload.
- Chat dates and date sorting are not included. They may return if OpenAI and Google expose reliable timestamps through supported interfaces.
- Project-folder deletion is unavailable.

**Signed-in discovery and deletion have been confirmed in user testing on ChatGPT, Claude and Gemini.** Automated checks use simulated pages; the updated deletion flow still needs live testing. Try a disposable chat first. [Full usage and limitations →](docs/USAGE.md)

## Roadmap

These are plans, not dates:

- **Mobile and small screens:** ChatSweeper is designed for desktop browsing today. Phones, tablets and narrow windows come later.
- **Firefox:** a version of ChatSweeper for Firefox.
- **Safari:** a version of ChatSweeper for Safari.

An Edge Add-ons listing is coming soon too. Until then, Edge can install ChatSweeper from the Chrome Web Store or from GitHub, as described in [Install](#install).

## Build & Test

**Development requires Node.js 22+ and npm, Chrome/Chromium for browser tests, and Python 3 for ZIP packaging.**

```sh
npm ci
npm run typecheck
npm run build
npm test
npm run package
npm run site
```

React, shadcn/ui components, Tailwind CSS and Lucide icons are bundled locally at build time; the panel renders with React in the browser. Clicking the toolbar icon on any other site opens the landing page, which is a live demo of the panel on a pretend chat site. `npm run storybook` runs the same demo in Storybook, with a light and a dark control for every theme color; it is experimental and a work in progress ([Storybook guide →](.storybook/README.md)). [Development details →](docs/DEVELOPMENT.md)

## License & Credits

**© 2026 Mikaela Marie Punzalan** · [@okmikaelaok](https://github.com/okmikaelaok)

Licensed under **GNU General Public License v3 only (GPLv3)**. See [LICENSE](LICENSE), [NOTICE](NOTICE) and [third-party attribution](THIRD_PARTY_NOTICES.md).

Independent project; not affiliated with OpenAI, Anthropic or Google.
