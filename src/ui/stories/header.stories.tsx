import type { Meta, StoryObj } from "@storybook/react-vite";
import { BrandIcon } from "@/components/brand-icon";
import { ThemeControl } from "@/components/theme-control";
import { StoreStory } from "./store-story";

const meta = {
  title: "Components/Header",
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Brand: Story = {
  render: (_, { globals }) => (
    <StoreStory state={{}} mode={globals.theme}>
      {() => <BrandIcon />}
    </StoreStory>
  ),
};

export const Theme: Story = {
  render: (_, { globals }) => (
    <StoreStory state={{}} mode={globals.theme}>
      {(_store, theme) => <ThemeControl store={theme} />}
    </StoreStory>
  ),
};
