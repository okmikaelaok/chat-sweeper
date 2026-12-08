import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import styles from "../../../extension/assets/styles.css";
import { Panel } from "@/components/panel";
import { createPanelStore } from "@/lib/panel-store";
import { createSettingsStore } from "@/lib/settings-store";
import { createThemeStore } from "@/lib/theme-store";
import { panelStates, type PanelStateName } from "./panel-states";

const previewLayout =
  "#panel{left:50%;right:auto;transform:translateX(-50%);top:20px;bottom:20px}#launch{display:none}";

const params = new URLSearchParams(location.search);
const name = params.get("state") ?? "selected";
const state =
  name in panelStates
    ? panelStates[name as PanelStateName]
    : panelStates.selected;

const host = document.createElement("div");
host.id = "chatsweeper-root";
document.documentElement.append(host);
const root = host.attachShadow({ mode: "open" });
flushSync(() =>
  createRoot(root).render(
    <>
      <style>{styles}</style>
      <style>{previewLayout}</style>
      <Panel
        site="ChatGPT"
        settings={createSettingsStore(() => {})}
        theme={createThemeStore(host)}
        panelStore={createPanelStore(state)}
      />
    </>,
  ),
);

const focusId = params.get("focus");
if (focusId) root.getElementById(focusId)?.focus({ preventScroll: true });
