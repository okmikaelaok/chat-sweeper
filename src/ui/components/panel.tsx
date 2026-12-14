import { useRef, type RefObject } from "react";
import { Info, Settings, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AboutDialog } from "@/components/about-dialog";
import { BrandIcon } from "@/components/brand-icon";
import { ChatList } from "@/components/chat-list";
import { DeletedNote } from "@/components/deleted-note";
import {
  DeleteDialog,
  DeleteFooter,
  StopButton,
} from "@/components/deletion-controls";
import { ScanButton } from "@/components/scan-button";
import { SelectionBar } from "@/components/selection-bar";
import { SettingsDialog } from "@/components/settings-dialog";
import { StatusPanel } from "@/components/status-panel";
import { ThemeControl } from "@/components/theme-control";
import { TipsDialog } from "@/components/tips-dialog";
import { ViewControls } from "@/components/view-controls";
import {
  usePanelState,
  type DialogName,
  type PanelStore,
} from "@/lib/panel-store";
import { useScrollbarWidth } from "@/lib/use-scrollbar-width";
import type { SettingsStore } from "@/lib/settings-store";
import type { ThemeStore } from "@/lib/theme-store";

type PanelProps = {
  site: string;
  settings: SettingsStore;
  theme: ThemeStore;
  panelStore: PanelStore;
};

export function Panel({ site, settings, theme, panelStore }: PanelProps) {
  const panelOpen = usePanelState(panelStore, (state) => state.panelOpen);
  const dialog = usePanelState(panelStore, (state) => state.dialog);
  const running = usePanelState(panelStore, (state) => state.running);
  const panelRef = useRef<HTMLElement>(null);
  const settingsRef = useRef<HTMLButtonElement>(null);
  const aboutRef = useRef<HTMLButtonElement>(null);
  const deleteRef = useRef<HTMLButtonElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  useScrollbarWidth(controlsRef);
  const { actions } = panelStore;
  const placement = (
    name: DialogName,
    anchor: RefObject<HTMLElement | null>,
  ) => ({
    open: dialog === name,
    anchor,
    bounds: panelRef,
    onClose: () => actions.closeDialog(name),
  });

  return (
    <>
      <Button
        id="launch"
        className="launcher"
        onClick={() => actions.togglePanel()}
      >
        <BrandIcon />
        ChatSweeper
      </Button>
      <section
        ref={panelRef}
        id="panel"
        hidden={!panelOpen}
        aria-label={`ChatSweeper for ${site}`}
      >
        <header className="panel-header">
          <div className="brand-row">
            <div className="brand-mark">
              <BrandIcon />
            </div>
            <div>
              <h1>ChatSweeper</h1>
              <p className="tagline">Select. Manage. Keep or Sweep.</p>
            </div>
            <Button
              id="close"
              variant="outline"
              size="icon"
              aria-label="Close ChatSweeper"
              onClick={() => actions.closePanel()}
            >
              <X />
            </Button>
          </div>
          <div className="provider-row">
            <div
              id="provider"
              aria-label={`${site} detected`}
              title={`${site} detected`}
            >
              <span className="provider-dot" aria-hidden="true" />
              {site}
            </div>
            <div className="header-tools">
              <ThemeControl store={theme} />
              <Button
                ref={settingsRef}
                id="settings"
                variant="outline"
                size="icon"
                aria-label="Settings"
                disabled={running}
                onClick={() => actions.openDialog("settings")}
              >
                <Settings />
              </Button>
              <Button
                ref={aboutRef}
                id="about"
                variant="outline"
                disabled={running}
                onClick={() => actions.openDialog("about")}
              >
                <Info />
                About
              </Button>
            </div>
          </div>
        </header>
        <section className="control-panel" aria-label="Controls">
          <div ref={controlsRef} className="controls">
            <ViewControls store={panelStore} />
            <div className="scan-row">
              <ScanButton store={panelStore} />
              <StopButton store={panelStore} />
            </div>
          </div>
          <StatusPanel store={panelStore} />
          <SelectionBar store={panelStore} />
        </section>
        <section className="chat-list" aria-label="Chats">
          <DeletedNote site={site} store={panelStore} />
          <ChatList store={panelStore} />
        </section>
        <DeleteFooter site={site} store={panelStore} buttonRef={deleteRef} />
      </section>
      <SettingsDialog
        site={site}
        store={settings}
        placement={placement("settings", settingsRef)}
      />
      <AboutDialog placement={placement("about", aboutRef)} />
      <TipsDialog placement={placement("tips", aboutRef)} />
      <DeleteDialog
        site={site}
        store={panelStore}
        placement={placement("delete", deleteRef)}
      />
    </>
  );
}
