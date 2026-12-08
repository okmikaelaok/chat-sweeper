import { useEffect, useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent } from "storybook/test";
import {
  createThemeStore,
  START_THEME_KEY,
  type ThemeMode,
} from "@/lib/theme-store";
import { StartPage } from "@/start/start-page";
import startStyles from "../start.css?inline";
import { findInFrame } from "./story-dom";

declare const APP_VERSION: string;

function WelcomeStory({ mode }: { mode: ThemeMode }) {
  const root = document.documentElement;
  const theme = useMemo(
    () => createThemeStore(root, { key: START_THEME_KEY }),
    [root],
  );

  useEffect(() => {
    theme.setMode(mode);
  }, [theme, mode]);

  useEffect(
    () => () => {
      delete root.dataset.theme;
      delete root.dataset.themeMode;
    },
    [root],
  );

  return (
    <>
      <style>{startStyles}</style>
      <StartPage version={APP_VERSION} theme={theme} />
    </>
  );
}

const meta = {
  title: "Welcome page",
  render: (_, { globals }) => <WelcomeStory mode={globals.theme} />,
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Page: Story = {};

export const NextScreenshot: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(await findInFrame(canvasElement, "#carousel-next"));
  },
};

export const ExpandedScreenshot: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(await findInFrame(canvasElement, "#carousel-expand"));
  },
};

export const About: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(await findInFrame(canvasElement, "#about"));
  },
};
