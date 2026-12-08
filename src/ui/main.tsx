import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Eye, ShieldCheck } from "lucide-react";
import styles from "../../extension/assets/styles.css";
import { Panel } from "@/components/panel";
import { createPanelStore } from "@/lib/panel-store";
import { createSettingsStore } from "@/lib/settings-store";

function toMarkup(node: ReactNode) {
  const container = document.createElement("div");
  const root = createRoot(container);
  flushSync(() => root.render(node));
  const markup = container.innerHTML;
  root.unmount();
  return markup;
}

type MountOptions = {
  onError: (message: string) => void;
};

function mount(
  container: ShadowRoot,
  site: string,
  { onError }: MountOptions = { onError: () => {} },
) {
  const settings = createSettingsStore(onError);
  const panelStore = createPanelStore();
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <>
        <style>{styles}</style>
        <Panel site={site} settings={settings} panelStore={panelStore} />
      </>,
    ),
  );
  const now =
    <Args extends unknown[]>(update: (...args: Args) => void) =>
    (...args: Args) =>
      flushSync(() => update(...args));
  const panel = {
    get: panelStore.get,
    setActions: panelStore.setActions,
    setStatusSource: panelStore.setStatusSource,
    setStatus: now(panelStore.setStatus),
    setCounts: now(panelStore.setCounts),
    setDeleteControls: now(panelStore.setDeleteControls),
    setRunning: now(panelStore.setRunning),
    setConfirmCount: now(panelStore.setConfirmCount),
    nudgeDelete: now(panelStore.nudgeDelete),
    setView: now(panelStore.setView),
    setViewLocked: now(panelStore.setViewLocked),
  };
  return { settings, panel };
}

const icons = {
  eye: toMarkup(<Eye aria-hidden="true" />),
  shield: toMarkup(<ShieldCheck aria-hidden="true" />),
};

Object.assign(globalThis, { ChatSweeperUI: { styles, icons, mount } });
