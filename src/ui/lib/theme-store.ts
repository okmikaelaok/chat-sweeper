export type ThemeMode = "system" | "light" | "dark";

export const PANEL_THEME_KEY = "chatsweeper:theme";
export const START_THEME_KEY = "chatsweeper:start-theme";

type ThemeStoreOptions = {
  key?: string;
  onError?: (message: string) => void;
};

function valid(value: unknown): ThemeMode {
  return value === "light" || value === "dark" ? value : "system";
}

export type ThemeStore = ReturnType<typeof createThemeStore>;

export function createThemeStore(
  target: HTMLElement,
  { key = PANEL_THEME_KEY, onError = () => {} }: ThemeStoreOptions = {},
) {
  const media = matchMedia("(prefers-color-scheme: dark)");
  const listeners = new Set<() => void>();
  let mode: ThemeMode = "system";
  let revision = 0;

  function apply(next: ThemeMode) {
    mode = next;
    target.dataset.themeMode = mode;
    target.dataset.theme =
      mode === "system" ? (media.matches ? "dark" : "light") : mode;
    listeners.forEach((listener) => listener());
  }

  apply(mode);
  const initialRevision = revision;
  chrome.storage.local
    .get(key)
    .then((values) => {
      if (revision === initialRevision) apply(valid(values[key]));
    })
    .catch(() => onError("Theme preference could not be loaded."));
  media.addEventListener("change", () => {
    if (mode === "system") apply(mode);
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[key]) return;
    revision++;
    apply(valid(changes[key].newValue));
  });

  return {
    get: () => mode,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    setMode(value: string) {
      revision++;
      apply(valid(value));
      chrome.storage.local
        .set({ [key]: mode })
        .catch(() =>
          onError("Theme changed for this tab, but could not be saved."),
        );
    },
  };
}
