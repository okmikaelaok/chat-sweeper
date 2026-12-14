import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { ChatList } from "@/components/chat-list";
import type { ChatRowModel, PanelState, RowState } from "@/lib/panel-store";
import { findInFrame } from "./story-dom";
import { StoreStory } from "./store-story";
import { chatRow } from "./story-store";
import { fontControl, sizeControl, tokenControls } from "./token-controls";

const rowSets = {
  every: [
    chatRow("plain", "A chat you can select"),
    chatRow("selected", "A selected chat", { selected: true }),
    chatRow("current", "The chat open in the site", { current: true }),
    chatRow("protected", "A protected chat", {
      protected: true,
      state: "protected",
    }),
    chatRow("saving", "Saving protection…", {
      protected: true,
      saving: true,
      state: "protected",
    }),
    chatRow("unresolved", "A chat without a readable ID", {
      unresolved: true,
      ready: false,
    }),
  ],
  deletion: [
    chatRow("deleted", "Already deleted", {
      state: "deleted",
      inDeletion: true,
      locked: true,
    }),
    chatRow("deleting", "Being deleted now", {
      selected: true,
      state: "deleting",
      inDeletion: true,
      locked: true,
    }),
    chatRow("queued", "Waiting its turn", {
      selected: true,
      state: "queued",
      inDeletion: true,
      locked: true,
    }),
    chatRow("skipped", "Protected, so skipped", {
      protected: true,
      state: "protected",
      inDeletion: true,
      locked: true,
    }),
    chatRow("idle", "Not part of this run", { locked: true }),
  ],
  problem: [
    chatRow("deleted", "Deleted before the problem", {
      state: "deleted",
      inDeletion: true,
    }),
    chatRow("error", "Needs a check", {
      selected: true,
      state: "error",
      inDeletion: true,
    }),
    chatRow("stopped", "Not deleted", {
      selected: true,
      state: "stopped",
      inDeletion: true,
    }),
  ],
  deleted: [
    chatRow("gone-1", "Planning a weekend in Kyoto", {
      gone: true,
      state: "deleted",
      locked: true,
    }),
    chatRow("gone-2", "Holiday packing checklist", {
      gone: true,
      state: "deleted",
      locked: true,
    }),
  ],
  custom: [],
  none: [],
} satisfies Record<string, ChatRowModel[]>;

type ContentArgs = {
  rowSet: keyof typeof rowSets;
  rowTitle: string;
  rowState: Exclude<RowState, "protected">;
  rowSelected: boolean;
  rowProtected: boolean;
  rowCurrent: boolean;
  rowUnresolved: boolean;
  emptyMessage: string;
};

const colorTokens = {
  chatRowBg: ["--chat-row-bg", "Row background"],
  chatRowBorder: ["--chat-row-border", "Row border"],
  chatTitleColor: ["--chat-title-color", "Chat title color"],
  chatMetaColor: ["--chat-meta-color", "ID and note color"],
  listCaptionColor: ["--list-caption-color", "Showing chats line color"],
  chatStateColor: ["--chat-state-color", "Queued label color"],
  chatSelectedBg: ["--chat-selected-bg", "Selected row background"],
  chatSelectedBorder: ["--chat-selected-border", "Selected row border"],
  chatCurrentOutline: ["--chat-current-outline", "Open chat outline"],
  chatProtectedBorder: ["--chat-protected-border", "Protected row border"],
  chatProtectedState: ["--chat-protected-state", "Protected label color"],
  chatShieldBg: ["--chat-shield-bg", "Protect button background"],
  chatShieldIcon: ["--chat-shield-icon", "Protect button icon"],
  chatShieldBorder: ["--chat-shield-border", "Protect button border"],
  chatShieldHoverBg: [
    "--chat-shield-hover-bg",
    "Protect button hover background",
  ],
  chatShieldHoverIcon: [
    "--chat-shield-hover-icon",
    "Protect button hover icon",
  ],
  chatShieldHoverBorder: [
    "--chat-shield-hover-border",
    "Protect button hover border",
  ],
  chatDeletedBg: ["--chat-deleted-bg", "Deleted row background"],
  chatDeletedBorder: ["--chat-deleted-border", "Deleted row border"],
  chatDeletedState: ["--chat-deleted-state", "Deleted label color"],
  chatDeletedTitle: ["--chat-deleted-title", "Deleted title color"],
  chatDeletingBorder: ["--chat-deleting-border", "Deleting row border"],
  chatStoppedBg: ["--chat-stopped-bg", "Not deleted row background"],
  chatStoppedBorder: ["--chat-stopped-border", "Not deleted row border"],
  chatStoppedState: ["--chat-stopped-state", "Not deleted label color"],
  listMessageForeground: [
    "--list-message-foreground",
    "Empty list message color",
  ],
} as const;

const typeTokens = {
  chatTitleSize: ["--chat-title-size", "Chat title size"],
  chatMetaSize: ["--chat-meta-size", "ID and note size"],
  chatStateSize: ["--chat-state-size", "State label size"],
  listCaptionSize: ["--list-caption-size", "Showing chats line size"],
  controlFontFamily: ["--control-font-family", "Font"],
} as const;

const tokens = tokenControls(colorTokens, typeTokens, {
  chatTitleSize: sizeControl("14px", "16px", "18px"),
  chatMetaSize: sizeControl("12px", "13px", "14px"),
  chatStateSize: sizeControl("11px", "12px", "13px"),
  listCaptionSize: sizeControl("12px", "13px", "14px"),
  controlFontFamily: fontControl,
});

type ChatListArgs = ContentArgs & typeof tokens.args;

function customRow(args: ChatListArgs) {
  return chatRow("custom", args.rowTitle, {
    state: args.rowProtected ? "protected" : args.rowState,
    selected: args.rowSelected && !args.rowProtected,
    protected: args.rowProtected,
    current: args.rowCurrent,
    unresolved: args.rowUnresolved,
    ready: !args.rowUnresolved,
    inDeletion: args.rowState !== "",
    locked: args.rowState === "queued" || args.rowState === "deleting",
  });
}

function toListState(args: ChatListArgs): Partial<PanelState> {
  const rows =
    args.rowSet === "custom" ? [customRow(args)] : rowSets[args.rowSet];
  return {
    list: {
      busy: false,
      empty: rows.length ? null : args.emptyMessage,
      rows,
    },
    pager: {
      label: rows.length ? "Page 1 of 1" : "No chats",
      caption: rows.length
        ? `Showing 1–${rows.length} of ${rows.length} ${rows.length === 1 ? "chat" : "chats"} · max 50 per page`
        : "",
      previousDisabled: true,
      nextDisabled: true,
    },
  };
}

const content = { table: { category: "Content" } };
const customOnly = { ...content, if: { arg: "rowSet", eq: "custom" } };

const meta = {
  title: "Components/Chat list",
  parameters: { controls: { expanded: true } },
  args: {
    rowSet: "every",
    rowTitle: "Planning a weekend in Kyoto",
    rowState: "",
    rowSelected: false,
    rowProtected: false,
    rowCurrent: false,
    rowUnresolved: false,
    emptyMessage: "No chats match the current search or filter.",
    ...tokens.args,
  },
  argTypes: {
    rowSet: {
      ...content,
      name: "Rows shown",
      control: {
        type: "radio",
        labels: {
          every: "Every row state",
          deletion: "During deletion",
          problem: "After a problem",
          deleted: "Deleted chats",
          custom: "One row I set up",
          none: "No rows",
        },
      },
      options: Object.keys(rowSets),
    },
    rowTitle: { ...customOnly, name: "Chat title", control: "text" },
    rowState: {
      ...customOnly,
      name: "Deletion state",
      control: {
        type: "select",
        labels: {
          "": "None",
          queued: "Queued",
          deleting: "Deleting",
          deleted: "Deleted",
          error: "Check required",
          stopped: "Not deleted",
        },
      },
      options: ["", "queued", "deleting", "deleted", "error", "stopped"],
    },
    rowSelected: { ...customOnly, name: "Selected" },
    rowProtected: { ...customOnly, name: "Protected" },
    rowCurrent: { ...customOnly, name: "Open in the site" },
    rowUnresolved: { ...customOnly, name: "Saved but not in the sidebar" },
    emptyMessage: {
      ...content,
      name: "Empty list message",
      control: "text",
      if: { arg: "rowSet", eq: "none" },
    },
    ...tokens.argTypes,
  },
  render: (args, { globals }) => (
    <StoreStory
      state={toListState(args)}
      mode={globals.theme}
      region="chat-list"
    >
      {(store) => (
        <div style={tokens.style(args, globals.theme)}>
          <ChatList store={store} />
        </div>
      )}
    </StoreStory>
  ),
} satisfies Meta<ChatListArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const EveryRowState: Story = {};

export const DuringDeletion: Story = {
  args: { rowSet: "deletion" },
  play: async ({ canvasElement }) => {
    const state = (id: string) =>
      findInFrame(canvasElement, `[data-chat-id="${id}"] .chat-state`);
    await expect(await state("deleting")).toHaveTextContent("Deleting…");
    await expect(await state("skipped")).toHaveTextContent(
      "Protected · skipped",
    );
  },
};

export const AfterAProblem: Story = {
  args: { rowSet: "problem" },
};

export const DeletedView: Story = {
  args: { rowSet: "deleted" },
};

export const OneRow: Story = {
  args: { rowSet: "custom" },
};

export const NoMatches: Story = {
  args: { rowSet: "none" },
};

export const NoDeletedChats: Story = {
  args: {
    rowSet: "none",
    emptyMessage: "No deleted chats in this tab yet.",
  },
};

export const ProtectedTip: Story = {
  args: {
    rowSet: "custom",
    rowTitle: "A protected chat",
    rowProtected: true,
  },
  play: async ({ canvasElement }) => {
    await userEvent.hover(
      await findInFrame(canvasElement, "#chat-check-custom"),
    );
  },
};
