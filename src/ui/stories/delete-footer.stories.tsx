import { useRef } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent } from "storybook/test";
import { DeleteFooter } from "@/components/deletion-controls";
import type { PanelState, PanelStore } from "@/lib/panel-store";
import { findInFrame } from "./story-dom";
import { StoreStory } from "./store-story";

function Footer({ store }: { store: PanelStore }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  return <DeleteFooter site="ChatGPT" store={store} buttonRef={buttonRef} />;
}

const meta = {
  title: "Components/Delete footer",
  render: (args, { globals }) => (
    <StoreStory state={args} mode={globals.theme} region="panel">
      {(store) => <Footer store={store} />}
    </StoreStory>
  ),
} satisfies Meta<Partial<PanelState>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: { deleteControls: { disabled: false, busy: false, deleting: false } },
};

export const NothingSelected: Story = {
  args: { deleteControls: { disabled: true, busy: true, deleting: false } },
};

export const Deleting: Story = {
  args: {
    running: true,
    deleteControls: { disabled: true, busy: true, deleting: true },
  },
};

const sidebarClosed = { canShowDeleteTip: () => true };

export const SidebarClosedTip: Story = {
  args: { deleteControls: { disabled: false, busy: false, deleting: false } },
  render: (args, { globals }) => (
    <StoreStory
      state={args}
      mode={globals.theme}
      region="panel"
      actions={sidebarClosed}
    >
      {(store) => (
        <>
          <div style={{ height: 64 }} />
          <Footer store={store} />
        </>
      )}
    </StoreStory>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.hover(await findInFrame(canvasElement, "#delete"));
  },
};
