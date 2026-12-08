import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent } from "storybook/test";
import { ChatList } from "@/components/chat-list";
import type { PanelState } from "@/lib/panel-store";
import { findInFrame } from "./story-dom";
import { StoreStory } from "./store-story";
import { chatRow } from "./story-store";

const meta = {
  title: "Components/Chat list",
  render: (args, { globals }) => (
    <StoreStory state={args} mode={globals.theme} region="chat-list">
      {(store) => <ChatList store={store} />}
    </StoreStory>
  ),
} satisfies Meta<Partial<PanelState>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const EveryRowState: Story = {
  args: {
    list: {
      busy: false,
      empty: null,
      rows: [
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
    },
  },
};

export const DuringDeletion: Story = {
  args: {
    list: {
      busy: false,
      empty: null,
      rows: [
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
    },
  },
};

export const AfterAProblem: Story = {
  args: {
    list: {
      busy: false,
      empty: null,
      rows: [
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
    },
  },
};

export const DeletedView: Story = {
  args: {
    view: { query: "", filter: "deleted", sort: "sidebar" },
    list: {
      busy: false,
      empty: null,
      rows: [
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
    },
  },
};

export const NoMatches: Story = {
  args: {
    list: {
      busy: false,
      empty: "No chats match the current search or filter.",
      rows: [],
    },
  },
};

export const NoDeletedChats: Story = {
  args: {
    list: {
      busy: false,
      empty: "No deleted chats in this tab yet.",
      rows: [],
    },
  },
};

export const ProtectedTip: Story = {
  args: {
    list: {
      busy: false,
      empty: null,
      rows: [
        chatRow("protected", "A protected chat", {
          protected: true,
          state: "protected",
        }),
      ],
    },
  },
  play: async ({ canvasElement }) => {
    await userEvent.hover(
      await findInFrame(canvasElement, "#chat-check-protected"),
    );
  },
};
