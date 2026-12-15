<div align="center">
  <img src="extension/assets/icon-128.png" width="64" height="64" alt="ChatSweeper icon">
  <h1>ChatSweeper</h1>
  <p><strong>v0.15.0</strong> · Early release</p>
  <p><strong>Select. Manage. Keep or Sweep.</strong></p>
  <p>Find, organise and delete ChatGPT, Claude and Gemini chats from one panel.</p>
  <p><a href="#gallery">Gallery</a> · <a href="#install">Install</a> · <a href="docs/USAGE.md">Usage</a> · <a href="docs/DEVELOPMENT.md">Development</a> · <a href=".storybook/README.md">Storybook</a> · <a href="LICENSE">GPLv3</a></p>
</div>

## Features

Dark mode and the main chat management features are ready for this early release. Light mode works fully, but its appearance is still being refined.

- **Detect:** recognises ChatGPT, Claude or Gemini automatically. Open ChatSweeper in a tab for each site and switch between them; each tab manages its own site's chats.
- **Discover:** count sidebar chats and check for new entries before loading older history. View 25, 50 or 100 chats per page.
- **Select:** choose individual chats or the whole current page. Selections carry across pages.
- **Open:** the eye button opens a chat like the site's own sidebar, and the open chat is highlighted.
- **Search and show:** search full titles and filter by selection, protection or deleted chats.
- **Sort:** title A–Z/Z–A or discovery order.
- **Protect:** save chats you want to keep. Protection persists across reloads and prevents ChatSweeper from deleting those chats.
- **Delete:** review the selected count in Status, then use **Delete selected chats** to start permanent deletion. Deleting 2 or more chats asks for confirmation first. The list follows the active row and marks protected chats as skipped, and **Show → Deleted** lists what was deleted in this tab.
- **Settings:** confirm before deleting, chats per page and opening the panel when the site loads.
- **Appearance:** shadcn/ui, Tailwind CSS and Lucide icons, with automatic system detection and saved System / Light / Dark themes.
- **Privacy:** no analytics, private chat API calls or external data collection. Only protected IDs, theme preferences and settings are saved locally.

## Gallery

**ChatGPT**

<a href="docs/images/v0.2.1/full-chatgpt-chatsweeper.png"><img src="docs/images/v0.2.1/full-chatgpt-chatsweeper.png" width="800" alt="ChatSweeper beside a ChatGPT chat, deleting chats with the open chat highlighted"></a>

**Gemini**

<a href="docs/images/v0.2.1/full-gemini-chatsweeper.png"><img src="docs/images/v0.2.1/full-gemini-chatsweeper.png" width="800" alt="ChatSweeper beside a Gemini chat, deleting chats with deleted, protected and skipped rows"></a>

**Panel close-up**

<a href="docs/images/v0.2.1/panel-hero.png"><img src="docs/images/v0.2.1/panel-hero.png" width="360" alt="ChatSweeper panel deleting chats on ChatGPT, with deleted, deleting and protected rows"></a>

<details>
<summary>More examples: settings, deleted view, search, filters, sorting etc.</summary>

**Deleted view**

<a href="docs/images/v0.2.1/full-chatsweeper-deleted-chats.png"><img src="docs/images/v0.2.1/full-chatsweeper-deleted-chats.png" width="800" alt="ChatSweeper's Deleted view on ChatGPT, listing crossed-out deleted chats and a Clear list button"></a>

**Settings and delete confirmation**

<a href="docs/images/v0.2.1/settings.png"><img src="docs/images/v0.2.1/settings.png" width="360" alt="ChatSweeper Settings with Confirm before deleting, Open panel on load and Chats per page"></a>
<a href="docs/images/v0.2.1/confirm-del.png"><img src="docs/images/v0.2.1/confirm-del.png" width="360" alt="ChatSweeper asking to confirm before deleting 12 chats on Gemini"></a>

**Open chat highlight**

<a href="docs/images/v0.2.1/panel-chatsweeper-chatgpt.png"><img src="docs/images/v0.2.1/panel-chatsweeper-chatgpt.png" width="360" alt="ChatSweeper panel on ChatGPT with the open chat highlighted by its eye button"></a>
<a href="docs/images/v0.2.1/panel-chatsweeper-gemini.png"><img src="docs/images/v0.2.1/panel-chatsweeper-gemini.png" width="360" alt="ChatSweeper panel on Gemini with selected, protected and the open chat highlighted"></a>

**Search chat titles**

<a href="docs/images/v0.2.1/search-chatgpt.png"><img src="docs/images/v0.2.1/search-chatgpt.png" width="360" alt="Searching chat titles for sun in ChatSweeper on ChatGPT"></a>
<a href="docs/images/v0.2.1/search-gemini.png"><img src="docs/images/v0.2.1/search-gemini.png" width="360" alt="Searching chat titles for why in ChatSweeper on Gemini"></a>

**Show**

<a href="docs/images/v0.2.1/show-selected.png"><img src="docs/images/v0.2.1/show-selected.png" width="240" alt="ChatSweeper Show dropdown filtering to selected chats"></a>
<a href="docs/images/v0.2.1/show-protected.png"><img src="docs/images/v0.2.1/show-protected.png" width="240" alt="ChatSweeper Show dropdown filtering to protected chats"></a>
<a href="docs/images/v0.2.1/show-unprotected.png"><img src="docs/images/v0.2.1/show-unprotected.png" width="240" alt="ChatSweeper Show dropdown filtering to unprotected chats on Gemini"></a>

**Sort**

<a href="docs/images/v0.2.1/sortby.png"><img src="docs/images/v0.2.1/sortby.png" width="360" alt="ChatSweeper Sort by dropdown with discovery order and title A–Z and Z–A"></a>

</details>

## Install

No build step or API key is needed.

1. Download `chatsweeper-extension-vX.Y.Z.zip` from the [latest release](https://github.com/okmikaelaok/chat-sweeper/releases/latest).
2. Extract it. On Windows, right-click the zip and choose **Extract All**. This creates a `chatsweeper-extension-vX.Y.Z` folder.
3. Open `chrome://extensions` and switch on **Developer mode** (top right).
4. Click **Load unpacked** and select the extracted `chatsweeper-extension-vX.Y.Z` folder, the one that contains `manifest.json`.

   <img src="docs/images/load-chatsweeper.png" width="563" alt="Chrome's Extensions page: click Load unpacked, then select the extracted chatsweeper-extension folder in the file picker">

5. Refresh [ChatGPT](https://chatgpt.com/), [Claude](https://claude.ai/new) or [Gemini](https://gemini.google.com/app), sign in and expand the chat sidebar.
6. Open ChatSweeper with the purple **ChatSweeper** button in the bottom-right corner, or the browser's extension icon.

   <img src="docs/images/floating-action-button.png" width="450" alt="The purple ChatSweeper button in the bottom-right corner of ChatGPT">

**Installing from the source code instead?** Download or clone this repository, then in step 4 select the `extension/` folder inside it.

To update, extract the new zip and copy its files into the folder you loaded before (replace them), click **Reload** on the extension card, then refresh your chat tabs. Don't remove the extension: that deletes your protected chats and settings.

**Browsers:** Chrome is locally tested; other desktop Chromium browsers are expected to work. Firefox is unsupported. Access is limited to ChatGPT (and its legacy hostname), Claude and Gemini, with `activeTab` and `storage` permissions.

## Limitations

- **Works through the page, not an API.** ChatSweeper presses the site's own sidebar menus, confirms the site's own Delete dialog and waits for the chat to disappear. It uses no private APIs. If a site changes its layout or wording (English only), ChatSweeper stops rather than guessing. Server-side deletion is not independently confirmed.
- **Only lists what the sidebar shows.** Discovery reads chat links on the page, so counts cover chats discovered in the current tab. Collapsed sections (Recents, ChatGPT Projects and project folders), searches, archived chats and unloaded older history limit what it finds; **Load more chats** scrolls to load more. Chats deleted on the site leave the list; a chat missing from the end of the loaded list stays, since it may only be unloaded.
- **On Claude, use View all.** Claude's sidebar only shows recent chats. Open **View all** in the sidebar (`claude.ai/chats`) and ChatSweeper lists the full list instead, including older chats loaded with **Load more chats**. On other Claude pages, Status suggests opening View all. Claude support is new: it follows the same steps as the other sites (the chat's **…** menu, **Delete**, then Claude's own confirmation), built from Claude's current page layout. Try it on a disposable chat first.
- **Protection is local and ChatSweeper-only.** Protected chat IDs are stored per site in the browser's extension storage, checked before each deletion and again right before confirming. A change in another tab stops the run. Protection does not block manual deletion on the site.
- **Deletion needs the tab in front.** Chats are deleted one at a time in the active tab. Chrome slows down background tabs, so a run stops if you switch away; interacting with that tab during a run can also interfere. Expect roughly 2 to 4 seconds per chat.
- **The Deleted list is per tab and in memory only**; it clears on reload.
- Chat dates and date sorting are not included. They may return if OpenAI and Google expose reliable timestamps through supported interfaces.
- Project-folder deletion is unavailable.

**Signed-in discovery and deletion have been confirmed in user testing on both sites.** Automated checks use simulated pages; the updated deletion flow still needs live testing. Try a disposable chat first. [Full usage and limitations →](docs/USAGE.md)

## Build & Test

**Development requires Node.js 22+ and npm, Chrome/Chromium for browser tests, and Python 3 for ZIP packaging.**

```sh
npm ci
npm run typecheck
npm run build
npm test
npm run package
```

React, shadcn/ui components, Tailwind CSS and Lucide icons are bundled locally at build time; the panel renders with React in the browser. Clicking the toolbar icon on any other site opens the landing page, which is a live demo of the panel on a pretend chat site. `npm run storybook` runs the same demo in Storybook, with a light and a dark control for every theme color; it is experimental and a work in progress ([Storybook guide →](.storybook/README.md)). [Development details →](docs/DEVELOPMENT.md)

## License & Credits

**© 2026 Mikaela Marie Punzalan** · [@okmikaelaok](https://github.com/okmikaelaok)

Licensed under **GNU General Public License v3 only (GPLv3)**. See [LICENSE](LICENSE), [NOTICE](NOTICE) and [third-party attribution](THIRD_PARTY_NOTICES.md).

Independent project; not affiliated with Google or OpenAI.
