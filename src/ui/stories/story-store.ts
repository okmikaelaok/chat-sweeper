import { action } from "storybook/actions";
import {
  createPanelStore,
  type ChatRowModel,
  type PanelActions,
  type PanelState,
} from "@/lib/panel-store";

export function createStoryStore(
  state: Partial<PanelState>,
  overrides: Partial<PanelActions> = {},
) {
  const store = createPanelStore(state);
  const logged = Object.entries(store.actions).map(([name, handler]) => {
    const log = action(name);
    const run = handler as (...args: unknown[]) => unknown;
    return [
      name,
      (...args: unknown[]) => {
        log(...args);
        return run(...args);
      },
    ];
  });
  store.setActions(Object.fromEntries(logged) as Partial<PanelActions>);
  store.setActions(overrides);
  return store;
}

export function chatRow(
  id: string,
  title: string,
  changes: Partial<ChatRowModel> = {},
): ChatRowModel {
  return {
    id,
    title,
    url: `https://chatgpt.com/c/${id}`,
    unresolved: false,
    protected: false,
    saving: false,
    selected: false,
    current: false,
    gone: false,
    state: "",
    inDeletion: false,
    locked: false,
    ready: true,
    ...changes,
  };
}
