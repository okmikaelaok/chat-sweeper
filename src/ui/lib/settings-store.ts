export const PAGE_SIZES = [25, 50, 100] as const;

export type PageSize = (typeof PAGE_SIZES)[number];

export type Settings = {
  confirmDelete: boolean;
  pageSize: PageSize;
  openOnLoad: boolean;
};

export type SettingsStore = ReturnType<typeof createSettingsStore>;

const SETTINGS_KEY = "chatsweeper:settings";

function normalize(stored: unknown): Settings {
  const values =
    stored && typeof stored === "object"
      ? (stored as Record<string, unknown>)
      : {};
  return {
    confirmDelete:
      typeof values.confirmDelete === "boolean" ? values.confirmDelete : true,
    pageSize: PAGE_SIZES.includes(values.pageSize as PageSize)
      ? (values.pageSize as PageSize)
      : 50,
    openOnLoad: values.openOnLoad === true,
  };
}

export function createSettingsStore(onError: (message: string) => void) {
  let settings = normalize(undefined);
  let revision = 0;
  const listeners = new Set<() => void>();

  function replace(next: Settings) {
    settings = next;
    listeners.forEach((listener) => listener());
  }

  const ready = chrome.storage.local
    .get(SETTINGS_KEY)
    .then((values) => {
      if (revision === 0) replace(normalize(values[SETTINGS_KEY]));
    })
    .catch(() => onError("Settings could not be loaded."));

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[SETTINGS_KEY]) return;
    revision++;
    replace(normalize(changes[SETTINGS_KEY].newValue));
  });

  return {
    ready,
    get: () => settings,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    update(change: Partial<Settings>) {
      revision++;
      replace(normalize({ ...settings, ...change }));
      chrome.storage.local
        .set({ [SETTINGS_KEY]: settings })
        .catch(() =>
          onError("Setting changed for this tab, but could not be saved."),
        );
    },
  };
}
