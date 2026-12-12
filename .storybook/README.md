# Storybook

### New to Storybook? The [Storybook docs](https://storybook.js.org/docs) explain how to install Storybook, stories, args and controls.


> [!NOTE]
> Storybook is **experimental and a work in progress**. The sidebar groups, the stories and their controls are still changing. So far the **Status panel** and **Chat list** stories have controls for content, colors, text sizes and font, with separate colors for light and dark mode.

## UI development with Storybook

Storybook is where I test designs for ChatSweeper. You can see how each part of the panel and welcome page looks in different states, in both light and dark mode, without loading the extension on a chat site. You can try new colors, sizes, or wording in Storybook.

## Run Storybook

In a terminal, open the chat-sweeper folder, then run:

| Command                   | What it does                                           |
| ------------------------- | ------------------------------------------------------ |
| `npm run storybook`       | Starts Storybook at http://localhost:6006 and opens it |
| `npm run build-storybook` | Builds a static copy into `storybook-static/`          |

Stories reload when you save them. Changes to files in `.storybook/` only apply after you restart Storybook.

## Storybook controls example

Open a story e.g. Status panel > Ready and use the `Controls tab` to change the story live.

**Before:** the controls are pre-filled with the values the app uses today.

![Storybook showing the Status panel's Ready story in light mode with the app's own values: an orange Status label, a blue Discovered card with 24, a purple Selected card with 0 and a green Protected card with 3. The Controls tab on the right lists the Content controls and the Light theme colors, each with its CSS variable, its default from styles.css and a pre-filled color picker.](storybook-controls-1.png)

**After:** the chat counts and the light theme colors are changed. The panel updates live, and a bar at the bottom of the Controls tab offers to save the changes.

![The same story after changing its controls: Discovered, Selected and Protected show 100, 67 and 42, the Status label is yellow, and the cards are pink, light blue and light green. The color pickers show the new values, and a bar at the bottom asks whether to update the story, create a new story or reset.](storybook-controls-2.png)

Use the **theme** button in the toolbar to switch between light and dark.

Controls are grouped this way for this example:

- **Content**: what the component shows, such as the status message or the number of selected chats. In the Chat list, **Rows shown** switches between row sets; pick **One row I set up** to build a single row from its title, deletion state, selected and protected.
- **Light theme colors** and **Dark theme colors**: the colors of this component. Each group only applies in its own theme.
- **Text size and font**: shared by both themes.

Each color and size control shows:

- **Description**: the CSS variable it changes, such as `--discovered-card-bg`.
- **Default**: the value in `src/ui/styles.css`. A `var(...)` value means the token points to a shared one, such as `var(--info-bg)`.
- **Control**: pre-filled with the value the app uses today.

## Changing the design

Controls are a sketchpad: changes reset when you reload. To keep a change:

- **Colors and sizes**: copy the value into `src/ui/styles.css`. That file is the single source of truth; Storybook reads its values from there.
- **Content**: click **Update story** (or **Create new story**) at the bottom of the Controls tab. This only works with `npm run storybook`. Then run `npm run format` and check the change with `git diff`.

Don't save color or size values into a story: the app never reads story files, so the real panel would not change.

## Checks

Some stories test themselves when they open. See the **Interactions** tab: a green check means the component shows what it should, such as "Deleted" and "2/5" while chats are being deleted.

## How it works

- `.storybook/main.ts`: where stories live, Tailwind, the `@` import path
- `.storybook/preview.ts`: the theme toolbar
- `.storybook/fake-chrome.ts`: a stand-in for the browser extension storage API
- `src/ui/stories/`: the stories and their helpers. The panel renders inside a shadow root, like in the real extension (`shadow-frame.tsx`); `app-tokens.ts` reads token values from `styles.css`, and `token-controls.ts` turns them into the color, size and font controls.
