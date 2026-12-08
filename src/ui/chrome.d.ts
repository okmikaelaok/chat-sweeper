declare namespace chrome.storage {
  type StorageChanges = Record<
    string,
    { oldValue?: unknown; newValue?: unknown }
  >;
  const local: {
    get(key: string): Promise<Record<string, unknown>>;
    set(items: Record<string, unknown>): Promise<void>;
  };
  const onChanged: {
    addListener(
      listener: (changes: StorageChanges, area: string) => void,
    ): void;
  };
}
