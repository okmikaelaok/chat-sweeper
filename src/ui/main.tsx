import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Eye, ShieldCheck } from "lucide-react";
import styles from "../../extension/assets/styles.css";
import { Panel } from "@/components/panel";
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
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <>
        <style>{styles}</style>
        <Panel site={site} settings={settings} />
      </>,
    ),
  );
  return { settings };
}

const icons = {
  eye: toMarkup(<Eye aria-hidden="true" />),
  shield: toMarkup(<ShieldCheck aria-hidden="true" />),
};

Object.assign(globalThis, { ChatSweeperUI: { styles, icons, mount } });
