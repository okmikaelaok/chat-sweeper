import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScanButton } from "@/components/scan-button";
import { StopButton } from "@/components/deletion-controls";
import { ViewControls } from "@/components/view-controls";
import type { PanelState } from "@/lib/panel-store";
import { StoreStory } from "./store-story";

const meta = {
  title: "Components/Search, filter and scan",
  render: (args, { globals }) => (
    <StoreStory state={args} mode={globals.theme} region="control-panel">
      {(store) => (
        <div className="controls">
          <ViewControls store={store} />
          <div className="scan-row">
            <ScanButton store={store} />
            <StopButton store={store} />
          </div>
        </div>
      )}
    </StoreStory>
  ),
} satisfies Meta<Partial<PanelState>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: {} };

export const Searching: Story = {
  args: { view: { query: "recipes", filter: "all", sort: "sidebar" } },
};

export const FilteredAndSorted: Story = {
  args: { view: { query: "", filter: "protected", sort: "az" } },
};

export const Scanning: Story = {
  args: { running: true, scan: { disabled: false, busy: true } },
};

export const Deleting: Story = {
  args: {
    running: true,
    counts: {
      discovered: 24,
      selected: 5,
      protected: 3,
      deletion: { done: 2, total: 5 },
    },
    viewLocked: true,
    scan: { disabled: true, busy: true },
  },
};
