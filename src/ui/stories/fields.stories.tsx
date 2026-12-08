import type { Meta, StoryObj } from "@storybook/react-vite";
import { action } from "storybook/actions";
import { filterOptions } from "@/components/view-controls";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PanelSurface } from "./panel-surface";

type FieldArgs = { disabled: boolean; placeholder: string };

const meta = {
  title: "Components/Fields",
  args: { disabled: false, placeholder: "Search chat titles" },
} satisfies Meta<FieldArgs>;

export default meta;

type Story = StoryObj<FieldArgs>;

export const TextInput: Story = {
  render: ({ disabled, placeholder }, { globals }) => (
    <PanelSurface mode={globals.theme}>
      {() => (
        <Input
          type="search"
          placeholder={placeholder}
          disabled={disabled}
          onChange={action("change")}
        />
      )}
    </PanelSurface>
  ),
};

export const Dropdown: Story = {
  render: ({ disabled }, { globals }) => (
    <PanelSurface mode={globals.theme}>
      {() => (
        <Select
          options={filterOptions}
          disabled={disabled}
          onChange={action("change")}
        />
      )}
    </PanelSurface>
  ),
};
