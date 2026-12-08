export type StatusSource = string | null;

export type Status = {
  message: string;
  source: StatusSource;
  detail: string | null;
};

export type Counts = {
  discovered: number;
  protected: number;
  selected: number;
  deletion: { done: number; total: number } | null;
};

export type PanelState = {
  status: Status;
  counts: Counts;
};

export type PanelStore = ReturnType<typeof createPanelStore>;

function sameCounts(a: Counts, b: Counts) {
  return (
    a.discovered === b.discovered &&
    a.protected === b.protected &&
    a.selected === b.selected &&
    a.deletion?.done === b.deletion?.done &&
    a.deletion?.total === b.deletion?.total
  );
}

export function createPanelStore() {
  let state: PanelState = {
    status: { message: "", source: "protection", detail: null },
    counts: { discovered: 0, protected: 0, selected: 0, deletion: null },
  };
  const listeners = new Set<() => void>();

  function replace(next: PanelState) {
    state = next;
    listeners.forEach((listener) => listener());
  }

  return {
    get: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    setStatus(
      message: string,
      source: StatusSource = null,
      detail: string | null = message,
    ) {
      replace({
        ...state,
        status: { message: String(message || ""), source, detail },
      });
    },
    setStatusSource(source: StatusSource) {
      replace({ ...state, status: { ...state.status, source } });
    },
    setCounts(counts: Counts) {
      if (!sameCounts(state.counts, counts)) replace({ ...state, counts });
    },
  };
}
