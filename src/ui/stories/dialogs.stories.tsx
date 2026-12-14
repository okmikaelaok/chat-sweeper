import { useMemo, useRef, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { action } from "storybook/actions";
import { AboutDialog } from "@/components/about-dialog";
import type { DialogPlacement } from "@/components/anchored-dialog";
import { DeleteDialog } from "@/components/deletion-controls";
import { SettingsDialog } from "@/components/settings-dialog";
import { TipsDialog } from "@/components/tips-dialog";
import { createSettingsStore } from "@/lib/settings-store";
import { StoreStory } from "./store-story";

const anchorStyle = {
  position: "fixed",
  top: 24,
  left: 480,
  width: 1,
  height: 1,
} as const;

function WithAnchor({
  children,
}: {
  children: (placement: DialogPlacement) => ReactNode;
}) {
  const anchor = useRef<HTMLSpanElement>(null);
  return (
    <>
      <span ref={anchor} style={anchorStyle} />
      {children({ open: true, anchor, onClose: action("onClose") })}
    </>
  );
}

function SettingsStory({ placement }: { placement: DialogPlacement }) {
  const settings = useMemo(() => createSettingsStore(() => {}), []);
  return (
    <SettingsDialog site="ChatGPT" store={settings} placement={placement} />
  );
}

const meta = {
  title: "Components/Dialogs",
  args: { count: 12 },
} satisfies Meta<{ count: number }>;

export default meta;

type Story = StoryObj<{ count: number }>;

export const About: Story = {
  parameters: { controls: { disable: true } },
  render: (_, { globals }) => (
    <StoreStory state={{}} mode={globals.theme} region="shadow-root">
      {() => (
        <WithAnchor>
          {(placement) => <AboutDialog placement={placement} />}
        </WithAnchor>
      )}
    </StoreStory>
  ),
};

export const Tips: Story = {
  parameters: { controls: { disable: true } },
  render: (_, { globals }) => (
    <StoreStory state={{}} mode={globals.theme} region="shadow-root">
      {() => (
        <WithAnchor>
          {(placement) => <TipsDialog placement={placement} />}
        </WithAnchor>
      )}
    </StoreStory>
  ),
};

export const Settings: Story = {
  parameters: { controls: { disable: true } },
  render: (_, { globals }) => (
    <StoreStory state={{}} mode={globals.theme} region="shadow-root">
      {() => (
        <WithAnchor>
          {(placement) => <SettingsStory placement={placement} />}
        </WithAnchor>
      )}
    </StoreStory>
  ),
};

export const ConfirmDelete: Story = {
  render: ({ count }, { globals }) => (
    <StoreStory
      state={{ confirmCount: count }}
      mode={globals.theme}
      region="shadow-root"
    >
      {(store) => (
        <WithAnchor>
          {(placement) => (
            <DeleteDialog site="ChatGPT" store={store} placement={placement} />
          )}
        </WithAnchor>
      )}
    </StoreStory>
  ),
};
