# Using ChatSweeper

**Select. Manage. Keep or Sweep.** · [Back to README](../README.md)

## Install or update

1. Download `chatsweeper-extension-vX.Y.Z.zip` from the [latest release](https://github.com/okmikaelaok/chat-sweeper/releases/latest) and extract it (on Windows: right-click → **Extract All**).
2. Open your browser's extensions page, for example `chrome://extensions` in Chrome or `edge://extensions` in Edge, and enable **Developer mode**.
3. Click **Load unpacked** and select the extracted **`chatsweeper-extension-vX.Y.Z`** folder, the one containing `manifest.json`. From the source code, select the **`extension/`** folder instead.
4. Refresh ChatGPT, Claude or Gemini, expand the chat sidebar, and click **ChatSweeper**.
5. To update, copy the new zip's files into the folder your browser already loaded, click **Reload** on its extension card, then refresh the chat tabs. Do not remove/reinstall if you want to keep protected chats and settings.

On other pages, the toolbar icon opens the ChatSweeper landing page, a live demo with links to every supported site. Supported sites are `chatgpt.com` (plus the legacy `chat.openai.com` hostname), `claude.ai` and `gemini.google.com`.

On Claude, the sidebar only shows recent chats. Open **View all** in Claude's sidebar (`claude.ai/chats`) to list every chat; ChatSweeper then reads that full list instead of the sidebar, and **Load more chats** scrolls it to load older chats. On other Claude pages, Status shows "Recent only. Open View all."

## Find and select chats

- The count covers unique chats **discovered in this tab**, not a verified account total. Chats you delete on the site itself leave the list once they disappear from the open sidebar. A chat missing only from the end of the loaded list stays, because the site may have unloaded older history. On ChatGPT, chats inside a closed project folder are not on the page, so ChatSweeper cannot list them; Status then shows **Open project folders to list.** Open **Projects** and each project folder in the sidebar to include them. **Load more chats** first checks current entries, returns to the top to check for new chats, then resumes older-history scanning from the previous scroll position. Collapsed sections, searches, archived chats, virtualised lists and site changes can limit coverage. Scans stop at a stable bottom or after 150 steps.
- **50 chats per page** are rendered by default; choose 25 or 100 in [Settings](#settings). Previous/Next changes the page. Search, Show and Sort reset to the first page, so every matching result remains accessible.
- **Show** filters the single list: All, Selected, Protected, Unprotected or Deleted.
- **Sort by** includes Discovery order and title A–Z/Z–A. Chat dates, date sorting and date ranges are not included.
- **Select all** selects/deselects only the current page's unprotected chats. Selections on other pages remain selected and are included in the Selected total and the note about chats outside this page in Status.
- New sidebar rows, titles and chat IDs are detected automatically while the panel is open, including rows whose text/attributes update in place. Unrelated message streaming does not postpone sidebar updates. Empty unsaved drafts are not counted before the site exposes a saved chat and stable ID. Search, Show filters or the current page may hide a newly discovered entry.
- Chat IDs appear below every title. Display titles are capped at **80 characters**, including "..." for longer titles, and may shorten further to fit the row. Hover over the title to read it in full. Search and sorting still use the full title.
- Click a chat's title or ID to select it, the same as its checkbox. Clicking a row no longer opens the chat.
- The **eye** button next to the shield opens the chat. With the site's sidebar expanded, the chat opens without reloading the page, so the panel stays open with your selection, search and page. If the chat is not in the sidebar, the chat opens by loading its page and the panel reopens; selections are cleared in that case. Ctrl-, Cmd-, Shift- or middle-click opens it in a new tab or window.
- The chat open in this tab has a ring around its row and a filled eye button, and moves when you switch chats from the panel or the site's sidebar.
- Refresh after switching accounts or workspaces. Discovery and selections are session-only.

## Protect chats

Use the shield button to keep a chat: protected chats are excluded from ChatSweeper deletion. Protection persists across reloads. Protecting a selected chat deselects it. Protection is stored by provider and ID in local extension storage, shared between supported tabs and ChatGPT's current/legacy hosts. It is not synced to other devices. Clearing cookies or browsing data does not remove it; it is removed only when you unprotect the chat or remove the extension.

Find protected chats through **Show → Protected**. Saved IDs that have not been discovered in this tab appear there with an ID label; they do not inflate the discovered count. Click their shield to unprotect. Protection applies to extension operations, not manual actions on the websites.

## Delete and follow progress

The red **Delete selected chats** button deletes a single selected chat directly. With **2 or more** chats selected, it first asks for confirmation (you can switch this off in [Settings](#settings)): a dialog shows how many chats will be deleted. **Cancel**, Escape or Enter (Cancel has focus) close it without deleting anything; **Delete N** starts the deletion. With the site’s sidebar closed, nothing starts and the button explains that the sidebar must be open. Before clicking, check the Selected total and the note in Status about any selected chats outside the current page. Protected chats are excluded.

During the run, the list follows the active chat, switches pages automatically and labels rows **Queued**, **Deleting…**, **Deleted**, **Protected · skipped** or **Check required**. It shows the discovered chats in a fixed order, including protected neighbours, so filters cannot hide the active item. Only the selected, unprotected IDs enter the queue. At most one page of rows (your chats-per-page setting) renders at once. Search, Show and Sort are locked while deletion runs. Select all stays visible and is disabled during deletion.

Chats are processed sequentially through the site's visible English menus and confirmation dialogs. **Stop** ends the queue after the current operation; a deletion already confirmed may finish. Protection is checked again before every deletion and immediately before the site's confirmation. Protection changes in another tab stop the run. The extension waits for the dialog to close and the sidebar entry to disappear before labelling a row Deleted. This is page-level verification, not proof of server-side deletion.

When deletion finishes, stops or fails, the normal chat list and controls return automatically. Verified deleted rows are removed, your search, Show and Sort settings stay in place, and remaining selections are preserved. The Status message shows the outcome.

Missing/ambiguous controls, existing site menus/dialogs, unavailable protection storage or a timeout stop deletion with an error. There is no automatic retry. A timeout after confirmation can mean the site completed deletion without verification: inspect the site, close any remaining dialog/menu, and refresh before retrying.

Status uses short messages of up to five words and 32 characters. Hover over the message for the full explanation, including error details and selections on other pages. Screen readers receive those full details too. The Status label matches the dropdown height, and messages wrap on narrow screens rather than being cut off.

**Project-folder management is omitted for now** because detection was unreliable. This version does not delete projects.

### Find deleted chats

After a run, Status shows how many chats were deleted. Choose **Show → Deleted** to see them: titles are crossed out and the rows have no controls, because the chats no longer exist on the site. That list is only kept in memory in this tab; it clears when you reload, and **Clear list** empties it sooner. It never deletes anything else.

## Settings

The **gear** button beside About opens Settings. Changes save immediately, stay across reloads and apply to every supported tab.

- **Confirm before deleting** (on by default): asks for confirmation before deleting 2 or more chats. Switch it off to start deletion straight away.
- **Open panel on load** (off by default): opens the ChatSweeper panel whenever ChatGPT, Claude or Gemini loads. Switching it on doesn't open the panel in tabs that are already loaded; it applies from their next load.
- **Chats per page**: 25, 50 (default) or 100. Changing it keeps the chats you were viewing on screen, and Select all and the page buttons follow the new size.

## Appearance and About

Choose **System**, **Light** or **Dark** beside the site badge. System follows OS changes automatically. Manual preferences are stored locally and shared across supported tabs. Both themes use the same status colours: Discovered and Load more are blue, Selected is purple, Protected is green, and Stop and Delete are red. Text, controls and borders have been enlarged for readability. The **Status:** area below the scan controls contains discovered, selected/deleted and protected totals, operation results and selection details. Select all and page controls sit in the same area. Search, dropdowns and buttons use matching 2px borders that highlight on focus and hover, without an extra outline or ring. About keeps the normal field background on hover. The Status section has no enclosing background, border or divider. Select all and its page scope appear inline with the page controls; selection checkboxes match their adjacent button sizes.

The **About** button in the header opens a dialog over the panel, immediately below the button, with author/copyright, GPLv3 license, short explanations of Protect and where deleted chats appear, and [the GitHub source](https://github.com/okmikaelaok/chat-sweeper). The name is shown inside About instead of in the panel footer. About stays within the viewport and uses a dimmed backdrop without blur. Deletion progress stays in the main list.

## Privacy and checks

No messages or titles are saved to disk, no analytics/remote servers/private API calls are used, and all UI assets are bundled. Only protected IDs, the theme preference and Settings are saved locally. Permissions are `activeTab` and `storage`, with static content scripts limited to the three supported HTTPS hosts. Full details: [privacy policy](https://chatsweeper.com/privacy).

Tests simulate the sites and extension storage. A user has confirmed signed-in chat discovery and deletion on both sites. The updated deletion flow still needs checking on the live sites; UI changes can affect compatibility. Start with a disposable chat. See [development](DEVELOPMENT.md) for build/test commands and limitations.

## If Gemini shows no chats

Keep Gemini's side panel expanded with the previous chat titles visible, reload ChatSweeper on your browser's extensions page (`chrome://extensions` or `edge://extensions`), then refresh Gemini. Each tab scans that site's own sidebar; ChatGPT and Gemini are detected independently.

Gemini can render chat entries as clickable rows rather than links. ChatSweeper now recognises IDs in those rows' metadata, along with regular chat URLs, and preserves account-specific URLs. It never uses a title as an identifier. If rows are present without a reliable ID, the empty-state message explains that the layout needs an update, and those rows are not offered for deletion.

Report the empty-state message if chats still are not detected. Do not send chat contents or account credentials.
