import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { StatusPanel } from "@/components/status-panel";
import type { PanelState, StatusSource } from "@/lib/panel-store";
import { StoreStory } from "./store-story";
import { findInFrame } from "./story-dom";
import { fontControl, sizeControl, tokenControls } from "./token-controls";

type ContentArgs = {
  message: string;
  source: StatusSource;
  discovered: number;
  selected: number;
  protected: number;
  deleting: boolean;
  deleted: number;
};

const colorTokens = {
  foreground: ["--foreground", "Text color"],
  statusLabelBg: ["--status-label-bg", "Status label background"],
  discoveredCardBg: ["--discovered-card-bg", "Discovered card background"],
  discoveredCardNumber: ["--discovered-card-number", "Discovered number color"],
  selectedCardBg: ["--selected-card-bg", "Selected card background"],
  selectedCardNumber: ["--selected-card-number", "Selected number color"],
  deletionProgressBar: ["--deletion-progress-bar", "Deletion progress bar"],
  deletionProgressDots: [
    "--deletion-progress-dots",
    "Deletion dots beside Deleted",
  ],
  protectedCardBg: ["--protected-card-bg", "Protected card background"],
  protectedCardNumber: ["--protected-card-number", "Protected number color"],
} as const;

const typeTokens = {
  controlFontSize: ["--control-font-size", "Status text size"],
  statusCardLabelSize: ["--status-card-label-size", "Card label size"],
  statusCardNumberSize: ["--status-card-number-size", "Card number size"],
  controlFontFamily: ["--control-font-family", "Font"],
} as const;

const tokens = tokenControls(colorTokens, typeTokens, {
  controlFontSize: sizeControl("13px", "15px", "18px"),
  statusCardLabelSize: sizeControl("11px", "13px", "15px"),
  statusCardNumberSize: sizeControl("18px", "22px", "28px"),
  controlFontFamily: fontControl,
});

type StatusPanelArgs = ContentArgs & typeof tokens.args;

const content = { table: { category: "Content" } };

function toPanelState(args: StatusPanelArgs): Partial<PanelState> {
  return {
    status: {
      message: args.message,
      source: args.source,
      detail: args.message,
    },
    counts: {
      discovered: args.discovered,
      selected: args.selected,
      protected: args.protected,
      deletion: args.deleting
        ? { done: args.deleted, total: args.selected }
        : null,
    },
  };
}

const meta = {
  title: "Components/Status panel",
  parameters: { controls: { expanded: true } },
  args: {
    message: "Ready.",
    source: "none",
    discovered: 24,
    selected: 0,
    protected: 3,
    deleting: false,
    deleted: 0,
    ...tokens.args,
  },
  argTypes: {
    message: { ...content, name: "Status message", control: "text" },
    source: {
      ...content,
      name: "Message comes from",
      control: "radio",
      options: ["none", "scan", "selection", "deletion"],
      mapping: { none: null },
    },
    discovered: {
      ...content,
      name: "Discovered chats",
      control: { type: "range", min: 0, max: 100 },
    },
    selected: {
      ...content,
      name: "Selected chats",
      control: { type: "range", min: 0, max: 100 },
    },
    protected: {
      ...content,
      name: "Protected chats",
      control: { type: "range", min: 0, max: 100 },
    },
    deleting: { ...content, name: "Deletion running" },
    deleted: {
      ...content,
      name: "Deleted so far",
      control: { type: "range", min: 0, max: 100 },
      if: { arg: "deleting" },
    },
    ...tokens.argTypes,
  },
  render: (args, { globals }) => (
    <StoreStory
      state={toPanelState(args)}
      mode={globals.theme}
      region="control-panel"
    >
      {(store) => (
        <div style={tokens.style(args, globals.theme)}>
          <StatusPanel store={store} />
        </div>
      )}
    </StoreStory>
  ),
} satisfies Meta<StatusPanelArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  play: async ({ canvasElement }) => {
    const status = await findInFrame(canvasElement, "#status");
    await expect(status).toHaveTextContent("Ready.");
    await expect(
      await findInFrame(canvasElement, "#selection-metric-label"),
    ).toHaveTextContent("Selected");
  },
  args: {
    message: "Ready. Select some chats.",
    discovered: 100,
    selected: 67,
    protected: 42,
  },
};

export const Selection: Story = {
  args: {
    message: "Deletion is permanent.",
    source: "selection",
    selected: 5,
  },
};

export const Deleting: Story = {
  args: {
    message: "Deleting…",
    source: "deletion",
    selected: 5,
    deleting: true,
    deleted: 2,
  },
  play: async ({ canvasElement }) => {
    await expect(
      await findInFrame(canvasElement, "#selection-metric-label"),
    ).toHaveTextContent("Deleted");
    await expect(
      await findInFrame(canvasElement, "#selection"),
    ).toHaveTextContent("2/5");
    await expect(await findInFrame(canvasElement, "#status")).toHaveTextContent(
      "Deleting",
    );
  },
};

const sidebarClosed =
  "Sidebar closed during deletion. Deletion stopped; open the sidebar and try again.";

export const Problem: Story = {
  args: {
    message: sidebarClosed,
    source: "deletion",
    selected: 3,
  },
  play: async ({ canvasElement }) => {
    const status = await findInFrame(canvasElement, "#status");
    await expect(status).toHaveTextContent("Sidebar closed. Deletion stopped.");
    await expect(status).toHaveAttribute("title", sidebarClosed);
  },
};

export const Empty: Story = {
  args: {
    message: "No chats detected yet. Open the sidebar.",
    source: "scan",
    discovered: 0,
    protected: 0,
  },
};
