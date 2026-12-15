import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Experimental/Landing Demo",
  render: () => (
    <iframe
      title="ChatSweeper landing page built from the live demo"
      src="extension/demo/landing.html"
      style={{ display: "block", width: "100%", height: "100vh", border: 0 }}
    />
  ),
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const LandingDemo: Story = {};
