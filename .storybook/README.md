# Storybook

### New to Storybook? The [Storybook docs](https://storybook.js.org/docs) explain how to install Storybook, stories, args and controls.

> [!NOTE]
> Storybook is **experimental and a work in progress**. It has one story for now, **Experimental > Light Mode > Full App**, and it covers light mode only.

## UI development with Storybook

Storybook is where I test designs for ChatSweeper. The Full App story runs the real extension on a demo chat site, the way it runs in Chrome, so I can try new colors on the whole panel without loading the extension on a chat site.

## Run Storybook

The story runs the **built** extension, so build it first. In a terminal, open the chat-sweeper folder, then run:

| Command                   | What it does                                           |
| ------------------------- | ------------------------------------------------------ |
| `npm run build`           | Builds the extension into `extension/`                 |
| `npm run storybook`       | Starts Storybook at http://localhost:6006 and opens it |
| `npm run build-storybook` | Builds a static copy into `storybook-static/`          |

After changing the extension's code, run `npm run build` again and reload the story. Changes to files in `.storybook/` only apply after you restart Storybook; the first load after a restart is slow.

## Using the Full App story

Open **Experimental > Light Mode > Full App**. The demo site works like a real chat site:

- Open the panel with the launcher at the bottom right or the ChatSweeper icon at the top.
- Load, select, protect, view and delete demo chats. Deleting goes through the site's own row menu and "Delete chat?" dialog, as on a real site.
- Scroll the site's sidebar or use **Load more chats** to load older chats.
- The first-run tips appear once. Everything resets when you reload.

## Colors

The **Controls** tab lists every light theme color, grouped into Base, Feedback, Status panel, Buttons, Select all and Protect all, and Chat list. Each control shows:

- **Description**: the CSS variable it changes, such as `--scan-bg`.
- **Default**: the value in `src/ui/styles.css`. A `var(...)` value means the token points to a shared one, such as `var(--info-bg)`.
- **Control**: pre-filled with the value the app uses today.

Only the colors you change are applied, so tokens that point to a shared one still follow it: change **Primary purple** and the selected rows, checkboxes and Deselect all follow, unless you changed those too.

## Changing the design

Controls are a sketchpad: changes reset when you reload. To keep a color, copy its value into `src/ui/styles.css`. That file is the single source of truth; Storybook reads its values from there. The app never reads story files, so saving a color into the story would not change the real panel.

## How it works

- `.storybook/main.ts`: where the story lives, Tailwind (to read `styles.css`), and the folders Storybook serves: `extension/` at `/extension` and `live-app/` at `/live-app`
- `.storybook/preview.ts`: shows the story full-screen
- `.storybook/live-app/`: the demo chat site. `fake-site.js` fakes the chat list, the row menus, the delete dialog, the page address and the `chrome` APIs; `index.html` then loads the built extension scripts.
- `src/ui/stories/light-mode.stories.tsx`: the story. It shows the demo site in a frame and sets the colors you change on the panel's `#chatsweeper-root` element.
- `src/ui/stories/app-tokens.ts`: reads the light theme values from `styles.css` to fill in the controls.
