import type { ChatRowModel, PanelState } from "@/lib/panel-store";

export const previewLayout =
  "#panel{left:50%;right:auto;transform:translateX(-50%);top:20px;bottom:20px}#launch{display:none}";

const titles = [
  "Planning a weekend in Kyoto",
  "Ideas for the next chapter",
  "A better morning routine",
  "Portfolio website inspiration",
  "Learning to make sourdough",
  "Notes on the garden redesign",
  "Birthday dinner recipes",
  "Reading list for winter",
  "Understanding CSS layouts",
  "A little help with Python",
  "The very important chat",
  "Holiday packing checklist",
];

const protectedIds = new Set(["preview-1", "preview-10"]);

type RowOptions = {
  selected?: string[];
  deleted?: string[];
  locked?: boolean;
};

function chatRows({ selected = [], deleted = [], locked = false }: RowOptions) {
  return titles
    .map((title, index): ChatRowModel => {
      const id = `preview-${index}`;
      const isProtected = protectedIds.has(id);
      return {
        id,
        title,
        url: `https://chatgpt.com/c/${id}`,
        unresolved: false,
        protected: isProtected,
        saving: false,
        selected: selected.includes(id),
        current: false,
        gone: false,
        state: isProtected ? "protected" : "",
        inDeletion: false,
        leaving: false,
        locked,
        ready: true,
      };
    })
    .filter((row) => !deleted.includes(row.id));
}

const opened: Partial<PanelState> = {
  panelOpen: true,
  pager: {
    label: "Page 1 of 1",
    caption: "Showing 1–12 of 12 chats · max 50 per page",
    previousDisabled: true,
    nextDisabled: true,
  },
};

const deletedMessage =
  "Deleted 1 chat. Choose Show → Deleted to see them; that list is only kept in this tab.";

const selected = {
  ...opened,
  status: {
    message: "Deletion is permanent.",
    source: "selection",
    detail: "Deletion is permanent.",
  },
  counts: { discovered: 12, protected: 2, selected: 1, deletion: null },
  deleteControls: { disabled: false, busy: false, deleting: false },
  selectAll: { checked: false, indeterminate: true, disabled: false },
  list: {
    rows: chatRows({ selected: ["preview-0"] }),
    empty: null,
    busy: false,
  },
} satisfies Partial<PanelState>;

export const panelStates = {
  selected,
  about: {
    ...selected,
    dialog: "about",
    viewLocked: true,
    deleteControls: { disabled: true, busy: true, deleting: false },
    selectAll: { checked: false, indeterminate: true, disabled: true },
    scan: { disabled: true, busy: true },
    list: {
      rows: chatRows({ selected: ["preview-0"], locked: true }),
      empty: null,
      busy: false,
    },
  },
  tips: {
    ...selected,
    dialog: "tips",
    viewLocked: true,
    deleteControls: { disabled: true, busy: true, deleting: false },
    selectAll: { checked: false, indeterminate: true, disabled: true },
    scan: { disabled: true, busy: true },
    list: {
      rows: chatRows({ selected: ["preview-0"], locked: true }),
      empty: null,
      busy: false,
    },
  },
  settings: {
    ...selected,
    dialog: "settings",
    viewLocked: true,
    deleteControls: { disabled: true, busy: true, deleting: false },
    selectAll: { checked: false, indeterminate: true, disabled: true },
    scan: { disabled: true, busy: true },
    list: {
      rows: chatRows({ selected: ["preview-0"], locked: true }),
      empty: null,
      busy: false,
    },
  },
  completed: {
    ...opened,
    status: {
      message: deletedMessage,
      source: "deletion",
      detail: deletedMessage,
    },
    counts: { discovered: 11, protected: 2, selected: 0, deletion: null },
    deleteControls: { disabled: true, busy: true, deleting: false },
    selectAll: { checked: false, indeterminate: false, disabled: false },
    list: {
      rows: chatRows({ deleted: ["preview-0"] }),
      empty: null,
      busy: false,
    },
  },
  deleted: {
    ...opened,
    status: {
      message: deletedMessage,
      source: "deletion",
      detail: deletedMessage,
    },
    counts: { discovered: 11, protected: 2, selected: 0, deletion: null },
    deleteControls: { disabled: true, busy: true, deleting: false },
    selectAll: { checked: false, indeterminate: false, disabled: true },
    deletedNote: true,
    clearList: { disabled: false },
    view: { query: "", filter: "deleted", sort: "sidebar" },
    pager: {
      label: "Page 1 of 1",
      caption: "Showing 1–1 of 1 chat · max 50 per page",
      previousDisabled: true,
      nextDisabled: true,
    },
    list: {
      rows: chatRows({})
        .slice(0, 1)
        .map((row) => ({
          ...row,
          gone: true,
          state: "deleted" as const,
          locked: true,
        })),
      empty: null,
      busy: false,
    },
  },
} satisfies Record<string, Partial<PanelState>>;

export type PanelStateName = keyof typeof panelStates;
