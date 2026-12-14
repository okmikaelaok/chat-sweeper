import { useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel } from "@/components/panel";
import type { ChatRowModel, PanelState, RowState } from "@/lib/panel-store";
import { createSettingsStore } from "@/lib/settings-store";
import type { ThemeMode } from "@/lib/theme-store";
import { panelStates, previewLayout } from "@/previews/panel-states";
import { ShadowFrame } from "./shadow-frame";
import { createStoryStore } from "./story-store";

type PanelStoryProps = {
  state: Partial<PanelState>;
  mode: ThemeMode;
  site: string;
  launcher: boolean;
};

function PanelStory({ state, mode, site, launcher }: PanelStoryProps) {
  const settings = useMemo(() => createSettingsStore(() => {}), []);
  const panelStore = useMemo(() => createStoryStore(state), [state]);
  return (
    <ShadowFrame mode={mode}>
      {(theme) => (
        <>
          {!launcher && <style>{previewLayout}</style>}
          <Panel
            site={site}
            settings={settings}
            theme={theme}
            panelStore={panelStore}
          />
        </>
      )}
    </ShadowFrame>
  );
}

const meta = {
  title: "App/Panel",
  parameters: { site: "ChatGPT", launcher: false },
  render: (args, { globals, parameters }) => (
    <PanelStory
      state={args}
      mode={globals.theme}
      site={parameters.site}
      launcher={parameters.launcher}
    />
  ),
} satisfies Meta<Partial<PanelState>>;

export default meta;

type Story = StoryObj<typeof meta>;

const locked = panelStates.about;

const runStates: Record<string, RowState> = {
  "preview-0": "deleted",
  "preview-2": "deleting",
  "preview-3": "queued",
};

function deletingRow(row: ChatRowModel): ChatRowModel {
  const state = runStates[row.id];
  return state
    ? { ...row, selected: true, state, inDeletion: true, locked: true }
    : { ...row, locked: true };
}

export const Selected: Story = { args: panelStates.selected };

export const About: Story = { args: panelStates.about };

export const FirstRunTips: Story = { args: panelStates.tips };

export const Completed: Story = { args: panelStates.completed };

export const Closed: Story = {
  args: { ...panelStates.selected, panelOpen: false },
  parameters: { launcher: true },
};

export const SettingsOpen: Story = {
  args: { ...locked, dialog: "settings" },
};

export const ConfirmDelete: Story = {
  args: { ...locked, dialog: "delete", confirmCount: 3 },
};

export const Deleting: Story = {
  args: {
    ...locked,
    dialog: null,
    running: true,
    status: { message: "Deleting…", source: "deletion", detail: "Deleting…" },
    counts: {
      discovered: 12,
      protected: 2,
      selected: 3,
      deletion: { done: 1, total: 3 },
    },
    deleteControls: { disabled: true, busy: true, deleting: true },
    list: {
      busy: false,
      empty: null,
      rows: panelStates.selected.list.rows.map(deletingRow),
    },
  },
};

export const OnGemini: Story = {
  args: panelStates.selected,
  parameters: { site: "Gemini" },
};
