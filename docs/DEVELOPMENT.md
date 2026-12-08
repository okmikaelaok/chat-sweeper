# Developing ChatSweeper

Node.js 22+ and npm are required to rebuild the UI. Normal installation uses the already-built `extension/` folder and needs no Node.js or API keys.

```sh
npm ci
npm run typecheck
npm run build
npm test
npm run package
```

`npm test` needs a local Chrome/Chromium installation. Set `CHROME_BIN` to its executable if automatic discovery fails. Browser fixtures run headlessly in isolated profiles under `.tools/`; they never sign in to accounts or delete real chats. The package command also needs Python 3 (`py` on Windows or `python3` elsewhere; override with `PYTHON_BIN`). It writes `dist/chatsweeper-extension-vX.Y.Z.zip` and `dist/chatsweeper-source-vX.Y.Z.zip`, using the version in `package.json`. The second archive includes corresponding editable source and build instructions for GPLv3 distribution. Publish both together if distributing a generated release.

The TypeScript compiler and React, React DOM and Node type definitions are pinned development dependencies. `npm run typecheck` checks the React source in `src/ui/` using `tsconfig.json` without emitting files. Run it before rebuilding.

## Structure

| Path | Purpose |
| --- | --- |
| `src/` | Site adapters, queue and protection logic; shared theme controller |
| `src/ui/` | React components, stores, preview states, the welcome page, shadcn/ui source, Tailwind styles and palette tokens |
| `extension/` | Loadable build, manifest and locally bundled assets; committed for easy installation |
| `tests/` | Behaviour, sorting, theme and UI fixtures with simulated extension storage |
| `scripts/` | Build, local tests, packaging, attribution and preview generation |
| `docs/` | Usage details, development notes and gallery images |
| `licenses/` | Upstream license texts and generated dependency notices |

Current screenshots are in `docs/images/v0.2.1/`; older screenshots are archived in `docs/images/v0.1.2/` and `docs/images/v0.1.0/`. The build synchronizes the current images into `extension/assets/previews/`. The welcome-page hero uses `panel-hero.png`, and the 13-image carousel shows the rest; each slide gets its screenshot's `aspect-ratio` (from the width and height in `src/ui/start/gallery.ts`), so wide browser shots and tall panel shots keep their proportions; `npm test` checks this. Expand shows the screenshot almost window-sized.

The panel components live in `src/ui/components/`. `src/ui/main.tsx` is bundled by esbuild, with React and the compiled Tailwind CSS, into `extension/ui.js`; its `mount()` renders the panel into a shadow root **in the browser**. `src/content.js` is the controller: it keeps the chat, protection and deletion logic, reports what the panel should show to the panel store (`src/ui/lib/panel-store.ts`) and registers the handlers that React components call as store actions. React renders from the store when it schedules an update, so browser tests use the async helpers in `tests/user-actions.js` (`await click(...)`, `await fireChange(...)`) and an `assert` that retries until React has rendered. The fallback (welcome) page is React too: `src/ui/start/main.tsx` is bundled into `extension/start.js` and renders `StartPage` into the `extension/start.html` shell in the browser, with its own theme store (`chatsweeper:start-theme`). Lucide supplies inline SVG icons. Rebuild `extension/` after changing source; reload the extension and refresh supported tabs.

The panel can also render from data alone. `src/ui/previews/panel-states.ts` defines named states (`selected`, `about`, `completed`) as typed `PanelState` values, and `src/ui/previews/preview.tsx` renders one into `tests/preview.html` without `content.js`: open `tests/preview.html?state=completed&theme=dark` after `npm run build` (the preview bundle is built to `.tools/preview.js`). `?focus=<id>` focuses an element.

The same states are Storybook stories. `npm run storybook` starts Storybook at http://localhost:6006 and opens it; edits to components or `src/ui/styles.css` show up without `npm run build`. `src/ui/stories/panel.stories.tsx` passes each state as the story's args (`<Panel panelStore={createPanelStore(args)} />`), so the Controls tab edits the state live, and every store action is logged in the Actions tab instead of reaching `content.js`. `src/ui/stories/shadow-frame.tsx` renders the story in a shadow root with the Tailwind CSS, like the extension, and applies the toolbar theme through a theme store. `.storybook/main.ts` configures Vite with the `@` alias and the Tailwind plugin and turns telemetry off; `.storybook/fake-chrome.ts` stands in for `chrome.storage`. Vite is used only by Storybook; the extension is still built by esbuild. `npm run build-storybook` writes a static copy to `storybook-static/` (ignored by git). Keep stories in `src/ui/stories/`, outside the `components/` folder that Tailwind scans. Storybook is experimental and its sidebar groups are still changing; see `.storybook/README.md`. Currently: **App** (the whole panel, including closed, dialogs open, deleting and Gemini), **Components** (each panel component in its states, plus Button and Fields limited to the variants the app uses) and **Welcome page** (the fallback page, with `start.css` added only while its stories are shown). The Status panel stories also have color and size controls, one set per theme, pre-filled from `src/ui/styles.css` by `src/ui/stories/app-tokens.ts`. States that live in component state, such as tooltips, the expanded screenshot and the welcome page About, are reached with play functions (`userEvent.hover` or `userEvent.click` from `storybook/test`). Storybook serves `extension/assets` at `/assets` for the screenshots and defines `APP_VERSION` from `package.json` like the build. Stories import the real components and their data, such as `buttonVariantStyles` and `filterOptions`, instead of copying them. Component stories render inside `#panel` (`panel-surface.tsx`), because the panel CSS is scoped to it; `store-story.tsx` builds a store from the story's args and logs its actions. Its `region` option places a component where the CSS expects it: inside `.control-panel` or `.chat-list`, directly in `#panel` (the footer, for `#panel > footer`), or beside the panel in the shadow root (dialogs). `.storybook/main.ts` capitalizes a lowercase drive letter in the working directory, because Storybook builds started from `c:` otherwise generate story paths that never match and every story fails with `importers[path] is not a function`.

The panel uses `src/ui/styles.css`, which builds to `extension/assets/styles.css` and is embedded in `extension/ui.js`. Its dark palette matches the panel screenshots: `#18181F` panel surfaces, `#0B0B10` fields and rows, `#302740` selection backgrounds and `#A78BFA` accents. The published v0.1.0 source had the primary/accent colours reversed; restoring that release alone does not restore the screenshot palette. Browser theme checks guard these colours. The fallback page uses its own `src/ui/start.css`, built to `extension/assets/start.css`. Keep fallback layout and palette changes in that separate file. Its saved theme uses `chatsweeper:start-theme`; the panel retains `chatsweeper:theme`, so switching themes on the fallback does not recolour the panel.

Palette tokens are in `src/ui/styles.css`. Theme choices are `system`, `light`, and `dark`; `system` follows OS changes, manual overrides persist in local extension storage, and changes propagate between tabs. Dark mode is ready; light mode is still being refined. No remote fonts, styles, scripts or icon services are used.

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
