import { useSyncExternalStore, type MouseEvent } from "react";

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

export type RowState =
  "" | "protected" | "queued" | "deleting" | "deleted" | "error" | "stopped";

export type ChatRowModel = {
  id: string;
  title: string;
  url: string;
  unresolved: boolean;
  protected: boolean;
  saving: boolean;
  selected: boolean;
  current: boolean;
  gone: boolean;
  state: RowState;
  inDeletion: boolean;
  leaving: boolean;
  locked: boolean;
  ready: boolean;
};

export type ChatListModel = {
  rows: ChatRowModel[];
  empty: string | null;
  busy: boolean;
};

export type Pager = {
  label: string;
  caption: string;
  previousDisabled: boolean;
  nextDisabled: boolean;
};

export type SelectAll = {
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
};

export type ProtectAll = {
  protect: boolean;
  disabled: boolean;
};

export type ScanControls = {
  disabled: boolean;
  busy: boolean;
};

export type DialogName = "about" | "settings" | "delete" | "tips";

export type PanelState = {
  panelOpen: boolean;
  dialog: DialogName | null;
  status: Status;
  counts: Counts;
  deleteControls: DeleteControls;
  running: boolean;
  confirmCount: number | null;
  deleteNudge: number;
  filterNudge: number;
  filterDots: ViewFilter[];
  view: View;
  viewLocked: boolean;
  list: ChatListModel | null;
  rowNudge: { id: string; count: number } | null;
  rowReveal: { id: string; count: number } | null;
  pageSize: number;
  pager: Pager;
  selectAll: SelectAll;
  protectAll: ProtectAll;
  scan: ScanControls;
  deletedNote: boolean;
  clearList: ClearList | null;
};

export type ClearList = { disabled: boolean };

export type PanelActions = {
  delete: () => void;
  confirmDelete: () => void;
  togglePanel: () => void;
  closePanel: () => void;
  openDialog: (name: DialogName) => void;
  closeDialog: (name: DialogName) => void;
  stop: () => void;
  canShowDeleteTip: () => boolean;
  changeView: (change: Partial<View>) => void;
  selectChat: (id: string, checked: boolean) => void;
  protectedClick: (id: string) => void;
  toggleProtection: (id: string) => void;
  openChat: (event: MouseEvent, id: string) => void;
  selectAll: (checked: boolean) => void;
  protectAll: () => void;
  previousPage: () => void;
  nextPage: () => void;
  clearDeleted: () => void;
  scan: () => void;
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

function sameFields<T extends object>(a: T, b: T) {
  return (Object.keys(a) as (keyof T)[]).every((key) => a[key] === b[key]);
}

export function createPanelStore(initialState: Partial<PanelState> = {}) {
  let state: PanelState = {
    panelOpen: false,
    dialog: null,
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
    filterNudge: 0,
    filterDots: [],
    view: { query: "", filter: "all", sort: "sidebar" },
    viewLocked: false,
    list: null,
    rowNudge: null,
    rowReveal: null,
    pageSize: 50,
    pager: {
      label: "No chats",
      caption: "",
      previousDisabled: false,
      nextDisabled: false,
    },
    selectAll: { checked: false, indeterminate: false, disabled: false },
    protectAll: { protect: true, disabled: false },
    scan: { disabled: false, busy: false },
    deletedNote: false,
    clearList: null,
    ...initialState,
  };
  const listeners = new Set<() => void>();
  const actions: PanelActions = {
    delete: () => {},
    confirmDelete: () => {},
    togglePanel: () => setPanelOpen(!state.panelOpen),
    closePanel: () => setPanelOpen(false),
    openDialog: (name) => openDialog(name),
    closeDialog: (name) => closeDialog(name),
    stop: () => {},
    canShowDeleteTip: () => false,
    changeView: (change) => setView(change),
    selectChat: () => {},
    protectedClick: () => {},
    toggleProtection: () => {},
    openChat: () => {},
    selectAll: () => {},
    protectAll: () => {},
    previousPage: () => {},
    nextPage: () => {},
    clearDeleted: () => {},
    scan: () => {},
  };

  function replace(next: PanelState) {
    state = next;
    listeners.forEach((listener) => listener());
  }

  function setView(change: Partial<View>) {
    replace({ ...state, view: { ...state.view, ...change } });
  }

  function setPanelOpen(panelOpen: boolean) {
    if (state.panelOpen !== panelOpen) replace({ ...state, panelOpen });
  }

  function openDialog(dialog: DialogName) {
    if (state.dialog !== dialog) replace({ ...state, dialog });
  }

  function closeDialog(dialog: DialogName) {
    if (state.dialog === dialog) replace({ ...state, dialog: null });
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
    setPanelOpen,
    openDialog,
    closeDialog,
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
      if (!sameFields(state.deleteControls, deleteControls))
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
    setList(list: ChatListModel) {
      replace({ ...state, list });
    },
    nudgeRow(id: string) {
      replace({
        ...state,
        rowNudge: { id, count: (state.rowNudge?.count ?? 0) + 1 },
      });
    },
    revealRow(id: string) {
      replace({
        ...state,
        rowReveal: { id, count: (state.rowReveal?.count ?? 0) + 1 },
      });
    },
    nudgeDelete() {
      replace({ ...state, deleteNudge: state.deleteNudge + 1 });
    },
    nudgeFilter() {
      replace({ ...state, filterNudge: state.filterNudge + 1 });
    },
    setFilterDots(filterDots: ViewFilter[]) {
      if (filterDots.join() !== state.filterDots.join())
        replace({ ...state, filterDots });
    },
    setPageSize(pageSize: number) {
      if (state.pageSize !== pageSize) replace({ ...state, pageSize });
    },
    setPager(pager: Pager) {
      if (!sameFields(state.pager, pager)) replace({ ...state, pager });
    },
    setSelectAll(selectAll: SelectAll) {
      if (!sameFields(state.selectAll, selectAll))
        replace({ ...state, selectAll });
    },
    setProtectAll(protectAll: ProtectAll) {
      if (!sameFields(state.protectAll, protectAll))
        replace({ ...state, protectAll });
    },
    setScan(scan: ScanControls) {
      if (!sameFields(state.scan, scan)) replace({ ...state, scan });
    },
    setDeletedNote(deletedNote: boolean) {
      if (state.deletedNote !== deletedNote) replace({ ...state, deletedNote });
    },
    setClearList(clearList: ClearList | null) {
      const same =
        clearList && state.clearList
          ? sameFields(state.clearList, clearList)
          : clearList === state.clearList;
      if (!same) replace({ ...state, clearList });
    },
  };
}

export function usePanelState<T>(
  store: PanelStore,
  select: (state: PanelState) => T,
) {
  return useSyncExternalStore(store.subscribe, () => select(store.get()));
}
