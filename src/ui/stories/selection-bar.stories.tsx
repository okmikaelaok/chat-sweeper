import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { SelectionBar } from "@/components/selection-bar";
import type { PanelState } from "@/lib/panel-store";
import { StoreStory } from "./store-story";
import { findInFrame } from "./story-dom";
import { fontControl, sizeControl, tokenControls } from "./token-controls";

type ContentArgs = {
  selection: "none" | "some" | "all";
  allProtected: boolean;
  selectDisabled: boolean;
  protectDisabled: boolean;
  page: number;
  pages: number;
  pageSize: number;
};

const colorTokens = {
  foreground: ["--foreground", "Button text"],
  background: ["--background", "Button background"],
  controlBorder: ["--control-border", "Button border"],
  bulkSelectedBg: ["--bulk-selected-bg", "Deselect all background"],
  bulkSelectedBorder: ["--bulk-selected-border", "Deselect all border"],
  bulkSelectedText: ["--bulk-selected-text", "Deselect all text"],
  bulkProtectedBg: ["--bulk-protected-bg", "Unprotect all background"],
  bulkProtectedBorder: ["--bulk-protected-border", "Unprotect all border"],
  bulkProtectedText: ["--bulk-protected-text", "Unprotect all text"],
} as const;

const typeTokens = {
  controlFontSize: ["--control-font-size", "Text size"],
  controlFontFamily: ["--control-font-family", "Font"],
} as const;

const tokens = tokenControls(colorTokens, typeTokens, {
  controlFontSize: sizeControl("13px", "15px", "18px"),
  controlFontFamily: fontControl,
});

type SelectionBarArgs = ContentArgs & typeof tokens.args;

const content = { table: { category: "Content" } };

function toPanelState(args: SelectionBarArgs): Partial<PanelState> {
  return {
    pageSize: args.pageSize,
    selectAll: {
      checked: args.selection === "all",
      indeterminate: args.selection === "some",
      disabled: args.selectDisabled,
    },
    protectAll: {
      protect: !args.allProtected,
      disabled: args.protectDisabled,
    },
    pager: {
      label: args.pages ? `Page ${args.page} of ${args.pages}` : "No chats",
      caption: "",
      previousDisabled: args.page <= 1,
      nextDisabled: args.page >= args.pages,
    },
  };
}

const meta = {
  title: "Components/Selection bar",
  parameters: { controls: { expanded: true } },
  args: {
    selection: "none",
    allProtected: false,
    selectDisabled: false,
    protectDisabled: false,
    page: 1,
    pages: 1,
    pageSize: 50,
    ...tokens.args,
  },
  argTypes: {
    selection: {
      ...content,
      name: "Chats selected on this page",
      control: "radio",
      options: ["none", "some", "all"],
    },
    allProtected: {
      ...content,
      name: "Every chat on this page is protected",
    },
    selectDisabled: { ...content, name: "Select all disabled" },
    protectDisabled: { ...content, name: "Protect all disabled" },
    page: {
      ...content,
      name: "Current page",
      control: { type: "range", min: 1, max: 12 },
    },
    pages: {
      ...content,
      name: "Number of pages",
      control: { type: "range", min: 0, max: 12 },
    },
    pageSize: {
      ...content,
      name: "Chats per page",
      control: "radio",
      options: [25, 50, 100],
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
          <SelectionBar store={store} />
        </div>
      )}
    </StoreStory>
  ),
} satisfies Meta<SelectionBarArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NoneSelected: Story = {
  play: async ({ canvasElement }) => {
    const selectAll = await findInFrame(canvasElement, "#all");
    await expect(selectAll).toHaveTextContent("Select all");
    await expect(selectAll).not.toHaveAttribute("data-all-selected");
    await expect(
      await findInFrame(canvasElement, "#protect-all"),
    ).toHaveTextContent("Protect all");
    await expect(
      await findInFrame(canvasElement, "#page-info"),
    ).toHaveTextContent("Page 1 of 1");
  },
};

export const SomeSelected: Story = {
  args: { selection: "some" },
  play: async ({ canvasElement }) => {
    await expect(await findInFrame(canvasElement, "#all")).toHaveTextContent(
      "Select all",
    );
  },
};

export const AllSelected: Story = {
  args: { selection: "all" },
  play: async ({ canvasElement }) => {
    const selectAll = await findInFrame(canvasElement, "#all");
    await expect(selectAll).toHaveTextContent("Deselect all");
    await expect(selectAll).toHaveAttribute("data-all-selected", "true");
  },
};

export const AllProtected: Story = {
  args: { allProtected: true, selectDisabled: true },
  play: async ({ canvasElement }) => {
    const protectAll = await findInFrame(canvasElement, "#protect-all");
    await expect(protectAll).toHaveTextContent("Unprotect all");
    await expect(protectAll).toHaveAttribute("data-all-protected", "true");
    await expect(await findInFrame(canvasElement, "#all")).toBeDisabled();
  },
};

export const Disabled: Story = {
  args: { selection: "some", selectDisabled: true, protectDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(await findInFrame(canvasElement, "#all")).toBeDisabled();
    await expect(
      await findInFrame(canvasElement, "#protect-all"),
    ).toBeDisabled();
  },
};

export const SeveralPages: Story = {
  args: { page: 2, pages: 3, pageSize: 25 },
  play: async ({ canvasElement }) => {
    await expect(
      await findInFrame(canvasElement, "#page-info"),
    ).toHaveTextContent("Page 2 of 3");
    await expect(
      await findInFrame(canvasElement, "#previous-page"),
    ).toBeEnabled();
    await expect(await findInFrame(canvasElement, "#next-page")).toBeEnabled();
  },
};

export const LongestLabels: Story = {
  args: {
    allProtected: true,
    selectDisabled: true,
    page: 10,
    pages: 12,
    pageSize: 100,
  },
  play: async ({ canvasElement }) => {
    const middle = async (selector: string) => {
      const box = (
        await findInFrame(canvasElement, selector)
      ).getBoundingClientRect();
      return box.top + box.height / 2;
    };
    await expect(
      Math.abs((await middle("#next-page")) - (await middle("#all"))),
    ).toBeLessThan(2);
  },
};

export const NoChats: Story = {
  args: {
    pages: 0,
    selectDisabled: true,
    protectDisabled: true,
  },
  play: async ({ canvasElement }) => {
    await expect(
      await findInFrame(canvasElement, "#page-info"),
    ).toHaveTextContent("No chats");
  },
};
