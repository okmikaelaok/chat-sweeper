import type { Meta, StoryObj } from "@storybook/react-vite";
import { action } from "storybook/actions";
import { Info, RefreshCw, Trash2 } from "lucide-react";
import {
  Button,
  buttonVariantStyles,
  type ButtonProps,
} from "@/components/ui/button";
import { PanelSurface } from "./panel-surface";

const variants = Object.keys(buttonVariantStyles.variant) as Array<
  keyof typeof buttonVariantStyles.variant
>;

const sizes = Object.keys(buttonVariantStyles.size) as Array<
  keyof typeof buttonVariantStyles.size
>;

const row = { display: "flex", gap: 12, alignItems: "center" } as const;

type ButtonArgs = Pick<ButtonProps, "variant" | "size" | "disabled"> & {
  label: string;
};

const meta = {
  title: "Design system/Button",
  args: {
    variant: "outline",
    size: "default",
    disabled: false,
    label: "Button",
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
  },
  render: ({ label, ...args }, { globals }) => (
    <PanelSurface mode={globals.theme}>
      {() => (
        <Button {...args} onClick={action("click")}>
          {args.size === "icon" ? <Info /> : label}
        </Button>
      )}
    </PanelSurface>
  ),
} satisfies Meta<ButtonArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Destructive: Story = {
  args: { variant: "destructive", label: "Delete" },
};

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (_, { globals }) => (
    <PanelSurface mode={globals.theme}>
      {() => (
        <div style={{ display: "grid", gap: 16 }}>
          {variants.map((variant) => (
            <div key={variant} style={row}>
              <Button variant={variant}>{variant}</Button>
              <Button variant={variant} disabled>
                disabled
              </Button>
              <Button variant={variant} size="icon" aria-label={variant}>
                <Info />
              </Button>
            </div>
          ))}
        </div>
      )}
    </PanelSurface>
  ),
};

export const WithIcons: Story = {
  parameters: { controls: { disable: true } },
  render: (_, { globals }) => (
    <PanelSurface mode={globals.theme}>
      {() => (
        <div style={row}>
          <Button variant="outline">
            <RefreshCw />
            Load more chats
          </Button>
          <Button variant="destructive">
            <Trash2 />
            Delete
          </Button>
        </div>
      )}
    </PanelSurface>
  ),
};
