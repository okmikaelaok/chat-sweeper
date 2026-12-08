type Changes = Record<string, { oldValue?: unknown; newValue?: unknown }>;
type Listener = (changes: Changes, area: string) => void;

const data: Record<string, unknown> = {};
const listeners: Listener[] = [];

Object.assign(globalThis, {
  chrome: {
    storage: {
      onChanged: {
        addListener(listener: Listener) {
          listeners.push(listener);
        },
      },
      local: {
        async get() {
          return { ...data };
        },
        async set(values: Record<string, unknown>) {
          const changes: Changes = {};
          for (const [key, value] of Object.entries(values)) {
            changes[key] = { oldValue: data[key], newValue: value };
            data[key] = value;
          }
          listeners.forEach((listener) => listener(changes, "local"));
        },
      },
    },
  },
});
