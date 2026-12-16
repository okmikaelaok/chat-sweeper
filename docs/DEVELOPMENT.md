# Developing ChatSweeper

Node.js 22+ and npm are required to rebuild the UI. Normal installation uses the already-built `extension/` folder and needs no Node.js or API keys.

```sh
npm ci
npm run typecheck
npm run build
npm test
npm run package
npm run site
```

`npm run site` builds the website for chatsweeper.com into `dist/site/` from the built `extension/` folder (run `npm run build` first): the landing demo becomes `index.html` at the site root, next to the scripts, icons and chat pictures it loads, plus the privacy policy from `src/site/`. The extension's manifest and background script are left out. `.github/workflows/pages.yml` runs the same command and deploys `dist/site/` to GitHub Pages whenever a GitHub release is published; it can also be started by hand from the Actions tab. `npm test` builds the site into `.tools/site-test/`, checks that every file the pages load is there, that the privacy policy names every manifest permission and the stored keys, and that the panel runs on the built page.

`npm test` needs a local Chrome/Chromium installation. Set `CHROME_BIN` to its executable if automatic discovery fails. Browser fixtures run headlessly in isolated profiles under `.tools/`; they never sign in to accounts or delete real chats. The package command also needs Python 3 (`py` on Windows or `python3` elsewhere; override with `PYTHON_BIN`). It writes `dist/chatsweeper-extension-vX.Y.Z.zip` and `dist/chatsweeper-source-vX.Y.Z.zip`, using the version in `package.json`. The second archive includes corresponding editable source and build instructions for GPLv3 distribution. Publish both together if distributing a generated release.

The TypeScript compiler and React, React DOM and Node type definitions are pinned development dependencies. `npm run typecheck` checks the React source in `src/ui/` using `tsconfig.json` without emitting files. Run it before rebuilding.

## Structure

| Path | Purpose |
| --- | --- |
| `src/` | Site adapters, queue and protection logic; shared theme controller |
| `src/ui/` | React components, stores, preview states, shadcn/ui source, Tailwind styles and palette tokens |
| `src/demo/` | Demo chat site with fake `chrome` APIs, used by the landing page and by Storybook |
| `extension/` | Loadable build, manifest and locally bundled assets; committed for easy installation |
| `tests/` | Behaviour, sorting, theme and UI fixtures with simulated extension storage |
| `scripts/` | Build, local tests, packaging, attribution and preview generation |
| `docs/` | Usage details, development notes and gallery images |
| `licenses/` | Upstream license texts and generated dependency notices |

Clicking the toolbar icon on a supported site toggles the panel; on any other page `src/background.js` opens `demo/landing.html` in a new tab. The demo pages are listed in the manifest's `sandbox.pages`, so they run in an opaque origin with no real extension APIs and can never read or change the real protected chats. `demo/index.html?open` marks the tips as seen and opens the panel on load. A page can ask for the same with `data-demo-open` on `<html>`, and set the demo's starting theme with `data-demo-theme`. `fake-site.js` also accepts `postMessage({ chatsweeperDemoTheme })` from its parent and writes it to the fake `chatsweeper:theme`.

`src/demo/landing.html` (with `landing.css`) is the landing page: the demo site itself, working as both the live preview and the landing page. The panel opens on load only on screens from 1280px wide (`data-demo-open="(min-width: 1280px)"`, a media query that `fake-site.js` checks with `matchMedia`); a **Try it now** button in the greeting opens it if closed and focuses Search chat titles. A **LIVE DEMO** badge (rotating gradient ring via a registered `--live-angle` property, pinging red dot) sits exactly in the middle of the top bar, which is a three-column grid with equal outer columns; container queries drop badges and theme labels so the left side always fits. The top bar shows the brand and four badges (Free, Open source (GPLv3), No API calls, No subscription) on the left, the LIVE DEMO badge in the middle and a System / Light / Dark switch on the right; the sidebar has a sticky nav menu in the same order as the conversation (Overview, Download, Supported sites, How it works, Limitations, Roadmap, then Source code on GitHub) above the demo chats; the main area tells the ChatSweeper story as a conversation: a greeting, where to get it (GitHub now, Chrome Web Store and Edge Add-ons marked coming soon), which sites (with a note that it is built for desktop Chromium browsers), subscription (Free, Open source and No subscription tiles) and the three steps, the limitations (the same six as the About dialog, which `scripts/test.mjs` checks), and the roadmap (mobile and small screens, Firefox, Safari). The nav highlight assumes the nav links follow the page order. `landing.js` runs those parts through the same fake `chrome.storage` as the panel, so the theme switch and the panel's own theme menu stay in step; it also highlights the nav item for the section in view, makes the section a nav link leads to glow briefly (`.turn.is-highlighted`), and reserves room for the panel only while it is open. Nav links use `#section` hrefs, which never match a chat link, so ChatSweeper doesn't count them as chats. Opening a chat (from the sidebar or the panel's eye link) swaps the landing conversation for a short pretend chat: `fake-site.js` sends a `live-demo-chat` event from `showChat`, and any `#section` link calls `liveDemoShowChat(null)` to bring the overview back. The demo pages never change their own URL or history: `landing.js` handles `#section` links itself (it scrolls to and focuses the section instead of following the hash), and `showChat` tells `content.js` about a new chat with a synthetic `popstate` event instead of `history.replaceState`. Chrome refuses to reload a sandboxed extension page from a history entry the page made itself (`ERR_BLOCKED_BY_CLIENT`), so a hash link or `replaceState` would break reloading the tab. Each demo chat opens a short, realistic conversation from `landing-chats.js` (keyed by title; blocks are paragraphs, lists, code, quotes and pictures). Six chats show SVG illustrations (`chat-*.svg`) that ship with the page, so nothing loads from the network. `scripts/test.mjs` checks that every demo title has a conversation and every picture exists. It is listed in the manifest's `sandbox.pages` too, loads `demo.css` shared with `index.html`, and its links open in the same tab, because a popup from a sandboxed page would stay sandboxed. The build replaces `__APP_VERSION__` in the demo files with the package version. `scripts/test.mjs` checks that both demo pages are sandboxed and that the landing page has the version, the site and download links, the nav sections in page order, the theme choices, the badges, and the extension scripts in order with `landing.js` last. Storybook shows it as **Experimental > Landing Demo**.

Current screenshots are in `docs/images/v0.15.1/`; older screenshots are archived in `docs/images/v0.2.1/`, `docs/images/v0.1.2/` and `docs/images/v0.1.0/`. The README gallery uses them; the extension itself ships no screenshots.

The panel components live in `src/ui/components/`. `src/ui/main.tsx` is bundled by esbuild, with React and the compiled Tailwind CSS, into `extension/ui.js`; its `mount()` renders the panel into a shadow root **in the browser**. `src/content.js` is the controller: it keeps the chat, protection and deletion logic, reports what the panel should show to the panel store (`src/ui/lib/panel-store.ts`) and registers the handlers that React components call as store actions. React renders from the store when it schedules an update, so browser tests use the async helpers in `tests/user-actions.js` (`await click(...)`, `await fireChange(...)`) and an `assert` that retries until React has rendered. Lucide supplies inline SVG icons. Rebuild `extension/` after changing source; reload the extension and refresh supported tabs.

The panel can also render from data alone. `src/ui/previews/panel-states.ts` defines named states (`selected`, `about`, `completed`) as typed `PanelState` values, and `src/ui/previews/preview.tsx` renders one into `tests/preview.html` without `content.js`: open `tests/preview.html?state=completed&theme=dark` after `npm run build` (the preview bundle is built to `.tools/preview.js`). `?focus=<id>` focuses an element.

Storybook has one experimental story, **Experimental > Full App**, which runs the built extension (`npm run build` first) on the demo chat site from `src/demo/` (copied to `extension/demo/` by the build): `fake-site.js` fakes a ChatGPT-shaped sidebar, its row menus and delete dialog, the page address and the `chrome` APIs, and `index.html` loads the extension scripts from `extension/`, with `demo-site.js` pinning `ChatSites.forLocation` to the chatgpt.com adapter (a separate file because extension pages block inline scripts). `src/ui/stories/full-app.stories.tsx` shows that page in an iframe. Its Theme control (Light, Dark, System) writes `chatsweeper:theme` through the demo site's fake `chrome.storage`, the same key as Settings > Theme, and follows that key back when the theme is changed in the panel; `fake-site.js` sets the demo page's `color-scheme` from the same key. Every color has a light control and a dark control (the dark arg name ends in `Dark`), pre-filled from `src/ui/styles.css` by `src/ui/stories/app-tokens.ts`, and only the active theme's set is shown. A changed color is set on the iframe's `#chatsweeper-root` as `light-dark(light, dark)`, with the unchanged half kept as written in `styles.css` (for example `var(--info-bg)`), so a light change never leaks into dark mode. `npm run storybook` starts Storybook at http://localhost:6006 and opens it. `.storybook/main.ts` serves `extension/` at `/extension` (the story loads `/extension/demo/index.html`), adds the Tailwind plugin so `styles.css` can be read, and turns telemetry off. Vite is used only by Storybook; the extension is still built by esbuild. `npm run build-storybook` writes a static copy to `storybook-static/` (ignored by git). Keep stories in `src/ui/stories/`, outside the `components/` folder that Tailwind scans. See `.storybook/README.md`. `.storybook/main.ts` also capitalizes a lowercase drive letter in the working directory, because Storybook builds started from `c:` otherwise generate story paths that never match and every story fails with `importers[path] is not a function`.

The panel uses `src/ui/styles.css`, which builds to `extension/assets/styles.css` and is embedded in `extension/ui.js`. Its dark palette matches the panel screenshots: `#18181F` panel surfaces, `#0B0B10` fields and rows, `#302740` selection backgrounds and `#A78BFA` accents. The published v0.1.0 source had the primary/accent colours reversed; restoring that release alone does not restore the screenshot palette. Browser theme checks guard these colours.

Palette tokens are in `src/ui/styles.css`. Theme choices are `system`, `light`, and `dark`; `system` follows OS changes, manual overrides persist in local extension storage, and changes propagate between tabs. Both light and dark mode are ready. No remote fonts, styles, scripts or icon services are used.

The brand source is `extension/assets/chat-sweeper-icon.png` (512×512). Builds preserve the artwork and produce 16, 32, 48 and 128-pixel PNGs for the manifest. The original 512-pixel PNG is retained as the only master copy. The supplied icon is also used in the launcher, header, chooser, favicon and README. A white icon tile keeps black lettering visible in both themes. Chrome's [icon guidance](https://developer.chrome.com/docs/extensions/develop/ui/configure-icons) lists the standard sizes; the full wordmark can be hard to read at toolbar scale.

Protection intentionally retains the pre-rebrand `chat-manager:protected:<provider>:<chat-id>` storage keys. Do not rename or clear those keys without a migration: existing protected chats must remain protected after upgrading. The theme preference uses `chatsweeper:theme` and Settings use `chatsweeper:settings` (an object such as `{ confirmDelete: true, pageSize: 50, openOnLoad: false }`); neither stores chat data.

The shadcn/ui components are copied source, not a runtime component service. `components.json` records the registry configuration and `scripts/vendor.mjs` records source URLs. Normal builds do not fetch registry files. The lockfile pins dependencies. `scripts/notices.mjs` assembles their license notices during builds; third-party license terms remain attached to the generated distribution.

Before releasing, run the browser tests and compare a disposable chat on each live site. Site UI changes and virtualised lists still limit coverage; see [usage](USAGE.md). Firefox requires a separate manifest/background adaptation and is not supported by this package.

## UI structure

Only 50 chat rows are rendered per page. Selection applies to the visible page while the delete action accounts for selections elsewhere. Protected and unprotected filters share one list; unresolved protected IDs are shown only in the Protected filter. Sorting supports discovery order and full titles A–Z/Z–A. Unreliable project-folder management is omitted. About contains credits and the repository link. The stronger control-border token supplements the original surface palette.

## Gemini detection and About positioning

The adapter supports both chat anchors and non-link Gemini chat rows. Identifiers come from same-origin chat URLs, explicit chat ID attributes, c_-prefixed row IDs or unambiguous c_ metadata tokens. Title-only and conflicting identities are rejected. Sidebar scoping, row-level menu checks, deduplication and disappearance verification also apply to non-link entries.

The panel's dialogs render through `AnchoredDialog` (`src/ui/components/anchored-dialog.tsx`), which opens the native dialog from the panel store and positions it next to its trigger within the panel bounds using `src/ui/lib/position-dialog.ts`. It clamps the dialog to the viewport, scrolls its contents when needed, and repositions on resize/scroll. The native dialog retains its focus handling and Escape behaviour. Dialogs open above their trigger if insufficient space is available below. The fallback page uses the same About dialog; its screenshot viewer is an `AnchoredDialog` without an anchor, so it stays centered. Dialog backdrops are dimmed without blur.

## New-chat updates

The mutation observer watches relevant sidebar child, text and identity/title attribute updates. It uses a bounded scheduled refresh rather than resetting its timer for every page mutation; message streaming outside the sidebar is ignored. Refreshes suppressed during scanning/deletion resume afterward. Opening the panel and returning to the tab also refresh the list.

Load more chats harvests the current rows, checks the top for new entries, then returns to its previous scroll position before continuing older history. Current top-of-sidebar entries are prioritised in the cached order. No private API requests or forced page reloads are used.

The discovery fixtures cover reused rows, character-data titles, identity attributes, streaming, newly inserted entries, closed/reopened panels, recent-before-old ordering, scroll resumption, non-scrollable lists and Stop.

## Protection updates

Chat rows are reused by ID instead of replaced on every update. Protection saves mark only their shield button as busy; search, filters, pagination and other rows remain usable. Pending saves are excluded from selection and must settle before scanning or deletion can start. Successful local saves update the protected count and shield without inserting a status box. External storage changes still update selection eligibility and stop active operations.

The protected highlight is drawn inside the existing row border so title spacing stays fixed. Browser fixtures simulate delayed storage writes and check row identity, focus, scroll, geometry and pending-save guards.

## Sorting and scan notices

Sorting uses discovery order or the full chat title. Changing Sort rereads current sidebar entries without starting a scan. Ordinary rows show their title and ID without an empty metadata line; protection and deletion state labels and unresolved-protection notes remain available when relevant.

Selection, sorting, scanning and deletion replace the previous Status message when the user takes a new action. Visible summaries use at most five words and 32 characters; known long errors have concise messages, and unexpected errors direct the user to the full details. The full message remains in the hover tooltip and accessible label. Status is at least 44px tall to match dropdowns, and summaries wrap on narrow screens without an ellipsis. A visible non-scrollable sidebar gets a neutral completion message rather than instructions to expand it. Status, sorting and discovery fixtures cover these cases.

Chat dates, timestamp extraction, date sorting and date ranges have been removed. They are a potential future feature if OpenAI and Google expose reliable timestamps through supported interfaces. Do not infer dates from sidebar order or add private API calls to obtain them.

## List-based deletion

The extension preview dialog has been removed. The list always displays IDs, and Status shows the exact eligible count and selections outside the current page before direct deletion starts. Titles are capped at 80 Unicode code points including the ellipsis; full titles remain in hover/accessibility labels and are used for searching and sorting. CSS also truncates the visible title to a single line.

A deletion run snapshots discovered rows in the chosen sort order and freezes its selected IDs. Its list view temporarily overrides filters to keep the active row visible, moves between 50-row pages, and scrolls only the list container. Protected rows are visibly skipped. When the run finishes, stops or fails, normal filters and controls return automatically and verified deleted rows are removed. Remaining selections are preserved, and normal discovery resumes.

The existing site-menu queue, persistent protection checks, Stop behaviour and disappearance verification remain in use. Browser fixtures cover direct deletion, stopping before a menu opens, protection added during confirmation, failures, title truncation, full-title searching, hidden targets, protected neighbours, automatic page/scroll following and automatic return to the normal list.

Global totals, selection details and operation results share the Status area. During a deletion run, the Deleted metric carries progress while the message simply says “Deleting…”. Select all stays visible and disabled during deletion. The provider name has a green detection dot and no button border.

Shared sizing tokens keep search/dropdown text, header controls and checkbox targets consistent. Controls and chat rows use 2px borders; counters use 1px borders. Focus and hover highlight the existing control border without an extra outline or ring. About retains the field background when hovered. Native checkbox semantics are preserved with custom checked/indeterminate visuals and a forced-colours fallback. The Status section has no enclosing background, border or divider.
