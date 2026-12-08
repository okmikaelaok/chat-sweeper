import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusPanel } from "@/components/status-panel";
import type { PanelState } from "@/lib/panel-store";
import { StoreStory } from "./store-story";

const meta = {
  title: "Components/Status panel",
  render: (args, { globals }) => (
    <StoreStory state={args} mode={globals.theme} region="control-panel">
      {(store) => <StatusPanel store={store} />}
    </StoreStory>
  ),
} satisfies Meta<Partial<PanelState>>;

export default meta;

type Story = StoryObj<typeof meta>;

const counts = { discovered: 24, protected: 3, selected: 0, deletion: null };

export const Ready: Story = {
  args: {
    status: { message: "Ready.", source: null, detail: "Ready." },
    counts,
  },
};

export const Selection: Story = {
  args: {
    status: {
      message: "Deletion is permanent.",
      source: "selection",
      detail: "Deletion is permanent.",
    },
    counts: { ...counts, selected: 5 },
  },
};

export const Deleting: Story = {
  args: {
    status: { message: "Deleting…", source: "deletion", detail: "Deleting…" },
    counts: { ...counts, selected: 5, deletion: { done: 2, total: 5 } },
  },
};

export const Problem: Story = {
  args: {
    status: {
      message:
        "Sidebar closed during deletion. Deletion stopped; open the sidebar and try again.",
      source: "deletion",
      detail:
        "Sidebar closed during deletion. Deletion stopped; open the sidebar and try again.",
    },
    counts: { ...counts, selected: 3 },
  },
};

export const Empty: Story = {
  args: {
    status: {
      message: "No chats detected yet. Open the sidebar.",
      source: "scan",
      detail: "No chats detected yet. Open the sidebar.",
    },
    counts: { discovered: 0, protected: 0, selected: 0, deletion: null },
  },
};
