import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const workingDirectory = process.cwd();
if (/^[a-z]:/.test(workingDirectory))
  process.chdir(workingDirectory[0].toUpperCase() + workingDirectory.slice(1));

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/ui/stories/*.stories.tsx"],
  staticDirs: [
    { from: "../extension", to: "/extension" },
    { from: "./live-app", to: "/live-app" },
  ],
  core: { disableTelemetry: true },
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, { plugins: [tailwindcss()] }),
};

export default config;
