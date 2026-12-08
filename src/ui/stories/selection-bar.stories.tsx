import type { Meta, StoryObj } from "@storybook/react-vite";
import { SelectionBar } from "@/components/selection-bar";
import type { PanelState } from "@/lib/panel-store";
import { StoreStory } from "./store-story";

const meta = {
  title: "Components/Selection bar",
  render: (args, { globals }) => (
    <StoreStory state={args} mode={globals.theme} region="control-panel">
      {(store) => <SelectionBar store={store} />}
    </StoreStory>
  ),
} satisfies Meta<Partial<PanelState>>;

export default meta;

type Story = StoryObj<typeof meta>;

const onePage = {
  label: "Page 1 of 1",
  previousDisabled: true,
  nextDisabled: true,
};

export const NoneSelected: Story = {
  args: {
    pager: onePage,
    selectAll: { checked: false, indeterminate: false, disabled: false },
  },
};

export const SomeSelected: Story = {
  args: {
    pager: onePage,
    selectAll: { checked: false, indeterminate: true, disabled: false },
  },
};

export const AllSelected: Story = {
  args: {
    pager: onePage,
    selectAll: { checked: true, indeterminate: false, disabled: false },
  },
};

export const Disabled: Story = {
  args: {
    pager: onePage,
    selectAll: { checked: false, indeterminate: true, disabled: true },
  },
};

export const SeveralPages: Story = {
  args: {
    pageSize: 25,
    pager: {
      label: "Page 2 of 3",
      previousDisabled: false,
      nextDisabled: false,
    },
    selectAll: { checked: false, indeterminate: false, disabled: false },
  },
};

export const NoChats: Story = {
  args: {
    pager: { label: "No chats", previousDisabled: true, nextDisabled: true },
    selectAll: { checked: false, indeterminate: false, disabled: true },
  },
};
