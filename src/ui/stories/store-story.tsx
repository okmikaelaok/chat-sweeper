import { useMemo, type ComponentProps, type ReactNode } from "react";
import type { PanelActions, PanelState, PanelStore } from "@/lib/panel-store";
import type { ThemeMode, ThemeStore } from "@/lib/theme-store";
import { PanelSurface } from "./panel-surface";
import { createStoryStore } from "./story-store";

type StoreStoryProps = {
  state: Partial<PanelState>;
  mode: ThemeMode;
  region?: ComponentProps<typeof PanelSurface>["region"];
  actions?: Partial<PanelActions>;
  children: (store: PanelStore, theme: ThemeStore) => ReactNode;
};

export function StoreStory({
  state,
  mode,
  region,
  actions,
  children,
}: StoreStoryProps) {
  const store = useMemo(
    () => createStoryStore(state, actions),
    [state, actions],
  );
  return (
    <PanelSurface mode={mode} region={region}>
      {(theme) => children(store, theme)}
    </PanelSurface>
  );
}
