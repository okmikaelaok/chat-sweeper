import { useSyncExternalStore } from "react";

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

export type DeleteControls = {
  disabled: boolean;
  busy: boolean;
  deleting: boolean;
};

export type ViewFilter =
  "all" | "selected" | "protected" | "unprotected" | "deleted";

export type ViewSort = "sidebar" | "az" | "za";

export type View = {
  query: string;
  filter: ViewFilter;
  sort: ViewSort;
};

export type PanelState = {
  status: Status;
  counts: Counts;
  deleteControls: DeleteControls;
  running: boolean;
  confirmCount: number | null;
  deleteNudge: number;
  view: View;
  viewLocked: boolean;
};

export type PanelActions = {
  delete: () => void;
  confirmDelete: () => void;
  cancelDelete: () => void;
  stop: () => void;
  canShowDeleteTip: () => boolean;
  changeView: (change: Partial<View>) => void;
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

function sameDeleteControls(a: DeleteControls, b: DeleteControls) {
  return (
    a.disabled === b.disabled && a.busy === b.busy && a.deleting === b.deleting
  );
}

export function createPanelStore() {
  let state: PanelState = {
    status: { message: "", source: "protection", detail: null },
    counts: { discovered: 0, protected: 0, selected: 0, deletion: null },
    deleteControls: {
      disabled: true,
      busy: true,
      deleting: false,
    },
    running: false,
    confirmCount: null,
    deleteNudge: 0,
    view: { query: "", filter: "all", sort: "sidebar" },
    viewLocked: false,
  };
  const listeners = new Set<() => void>();
  const actions: PanelActions = {
    delete: () => {},
    confirmDelete: () => {},
    cancelDelete: () => {},
    stop: () => {},
    canShowDeleteTip: () => false,
    changeView: (change) => setView(change),
  };

  function replace(next: PanelState) {
    state = next;
    listeners.forEach((listener) => listener());
  }

  function setView(change: Partial<View>) {
    replace({ ...state, view: { ...state.view, ...change } });
  }

  return {
    actions,
    get: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    setActions(handlers: Partial<PanelActions>) {
      Object.assign(actions, handlers);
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
    setDeleteControls(deleteControls: DeleteControls) {
      if (!sameDeleteControls(state.deleteControls, deleteControls))
        replace({ ...state, deleteControls });
    },
    setRunning(running: boolean) {
      if (state.running !== running) replace({ ...state, running });
    },
    setConfirmCount(confirmCount: number) {
      replace({ ...state, confirmCount });
    },
    setView,
    setViewLocked(viewLocked: boolean) {
      if (state.viewLocked !== viewLocked) replace({ ...state, viewLocked });
    },
    nudgeDelete() {
      replace({ ...state, deleteNudge: state.deleteNudge + 1 });
    },
  };
}

export function usePanelState<T>(
  store: PanelStore,
  select: (state: PanelState) => T,
) {
  return useSyncExternalStore(store.subscribe, () => select(store.get()));
}
