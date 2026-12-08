import { createRoot } from "react-dom/client";
import styles from "../../extension/assets/styles.css";
import { Panel } from "@/components/panel";
import { createPanelStore } from "@/lib/panel-store";
import { createSettingsStore } from "@/lib/settings-store";
import { shortTitle } from "@/lib/short-title";
import { createThemeStore } from "@/lib/theme-store";

type MountOptions = {
  onError: (message: string) => void;
};

function mount(
  container: ShadowRoot,
  site: string,
  { onError }: MountOptions = { onError: () => {} },
) {
  const settings = createSettingsStore(onError);
  const theme = createThemeStore(container.host as HTMLElement, { onError });
  const panelStore = createPanelStore();
  createRoot(container).render(
    <>
      <style>{styles}</style>
      <Panel
        site={site}
        settings={settings}
        theme={theme}
        panelStore={panelStore}
      />
    </>,
  );
  return { settings, panel: panelStore };
}

Object.assign(globalThis, { ChatSweeperUI: { styles, mount, shortTitle } });
