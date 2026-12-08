import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const workingDirectory = process.cwd();
if (/^[a-z]:/.test(workingDirectory))
  process.chdir(workingDirectory[0].toUpperCase() + workingDirectory.slice(1));

const { version } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/ui/stories/*.stories.tsx"],
  staticDirs: [{ from: "../extension/assets", to: "/assets" }],
  core: { disableTelemetry: true },
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      plugins: [tailwindcss()],
      define: { APP_VERSION: JSON.stringify(version) },
      resolve: {
        alias: {
          "@": fileURLToPath(new URL("../src/ui", import.meta.url)),
        },
      },
    }),
};

export default config;
