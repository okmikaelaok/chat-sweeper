import type { Meta, StoryObj } from "@storybook/react-vite";
import { DeletedNote } from "@/components/deleted-note";
import type { PanelState } from "@/lib/panel-store";
import { StoreStory } from "./store-story";

const meta = {
  title: "Components/Deleted note",
  render: (args, { globals }) => (
    <StoreStory state={args} mode={globals.theme} region="chat-list">
      {(store) => <DeletedNote site="ChatGPT" store={store} />}
    </StoreStory>
  ),
} satisfies Meta<Partial<PanelState>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Shown: Story = { args: { deletedNote: true } };
