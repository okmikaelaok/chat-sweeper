import type { Meta, StoryObj } from "@storybook/react-vite";
import { action } from "storybook/actions";
import { filterOptions } from "@/components/view-controls";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PanelSurface } from "./panel-surface";

type FieldArgs = { disabled: boolean; placeholder: string };

const meta = {
  title: "Design system/Fields and surfaces",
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

export const PlainCard: Story = {
  parameters: { controls: { disable: true } },
  render: (_, { globals }) => (
    <PanelSurface mode={globals.theme}>
      {() => <Card style={{ padding: 16 }}>Card content</Card>}
    </PanelSurface>
  ),
};

export const Badges: Story = {
  parameters: { controls: { disable: true } },
  render: (_, { globals }) => (
    <PanelSurface mode={globals.theme}>
      {() => (
        <div style={{ display: "flex", gap: 8 }}>
          <Badge>default</Badge>
          <Badge variant="secondary">secondary</Badge>
          <Badge variant="destructive">destructive</Badge>
          <Badge variant="outline">outline</Badge>
        </div>
      )}
    </PanelSurface>
  ),
};
