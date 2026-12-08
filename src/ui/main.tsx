import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Eye, ShieldCheck } from "lucide-react";
import styles from "../../extension/assets/styles.css";
import { Panel } from "@/components/panel";

function toMarkup(node: ReactNode) {
  const container = document.createElement("div");
  const root = createRoot(container);
  flushSync(() => root.render(node));
  const markup = container.innerHTML;
  root.unmount();
  return markup;
}

function mount(container: ShadowRoot, site: string) {
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <>
        <style>{styles}</style>
        <Panel site={site} />
      </>,
    ),
  );
  return root;
}

const icons = {
  eye: toMarkup(<Eye aria-hidden="true" />),
  shield: toMarkup(<ShieldCheck aria-hidden="true" />),
};

Object.assign(globalThis, { ChatSweeperUI: { styles, icons, mount } });
