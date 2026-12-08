import type { Preview } from "@storybook/react-vite";
import "./fake-chrome";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Panel theme",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: ["system", "light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: { layout: "fullscreen" },
};

export default preview;
