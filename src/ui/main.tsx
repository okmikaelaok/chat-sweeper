import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import styles from "../../extension/assets/styles.css";
import { Panel } from "@/components/panel";
import { createPanelStore } from "@/lib/panel-store";
import { createSettingsStore } from "@/lib/settings-store";
import { shortTitle } from "@/lib/short-title";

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
    setList: now(panelStore.setList),
    nudgeRow: now(panelStore.nudgeRow),
    setPageSize: now(panelStore.setPageSize),
    setPager: now(panelStore.setPager),
    setSelectAll: now(panelStore.setSelectAll),
    setScan: now(panelStore.setScan),
    setDeletedNote: now(panelStore.setDeletedNote),
    setPanelOpen: now(panelStore.setPanelOpen),
    openDialog: now(panelStore.openDialog),
    closeDialog: now(panelStore.closeDialog),
  };
  return { settings, panel };
}

Object.assign(globalThis, { ChatSweeperUI: { styles, mount, shortTitle } });
