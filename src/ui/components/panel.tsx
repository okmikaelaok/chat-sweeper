import {
  ArrowDownAZ,
  ArrowDownZA,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  ListChecks,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  ShieldOff,
  SquareCheck,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { AboutDialog } from "@/components/about-dialog";
import { BrandIcon } from "@/components/brand-icon";
import {
  DeleteDialog,
  DeleteFooter,
  StopButton,
} from "@/components/deletion-controls";
import { SettingsDialog } from "@/components/settings-dialog";
import { StatusPanel } from "@/components/status-panel";
import { ThemeControl } from "@/components/theme-control";
import type { PanelStore } from "@/lib/panel-store";
import type { SettingsStore } from "@/lib/settings-store";

const filterOptions = [
  { value: "all", label: "All chats", icon: Layers },
  { value: "selected", label: "Selected", icon: SquareCheck },
  { value: "protected", label: "Protected", icon: ShieldCheck },
  { value: "unprotected", label: "Unprotected", icon: ShieldOff },
  { value: "deleted", label: "Deleted", icon: Trash2 },
];

const sortOptions = [
  { value: "sidebar", label: "Discovery order", icon: ListChecks },
  { value: "az", label: "Title A–Z", icon: ArrowDownAZ },
  { value: "za", label: "Title Z–A", icon: ArrowDownZA },
];

type PanelProps = {
  site: string;
  settings: SettingsStore;
  panelStore: PanelStore;
};

export function Panel({ site, settings, panelStore }: PanelProps) {
  return (
    <>
      <Button id="launch" className="launcher">
        <BrandIcon />
        ChatSweeper
      </Button>
      <section id="panel" hidden aria-label={`ChatSweeper for ${site}`}>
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
              <ThemeControl />
              <Button
                id="settings"
                variant="outline"
                size="icon"
                aria-label="Settings"
              >
                <Settings />
              </Button>
              <Button id="about" variant="outline">
                <Info />
                About
              </Button>
            </div>
          </div>
        </header>
        <section className="control-panel" aria-label="Controls">
          <div className="controls">
            <div className="search-wrap">
              <Search />
              <Input
                id="search"
                type="search"
                placeholder="Search chat titles"
                aria-label="Search chat titles"
              />
            </div>
            <div className="row">
              <label className="field">
                <span>Show</span>
                <Select id="filter" aria-label="Show" options={filterOptions} />
              </label>
              <label className="field">
                <span>Sort by</span>
                <Select id="sort" aria-label="Sort by" options={sortOptions} />
              </label>
            </div>
            <div className="scan-row">
              <Button id="scan" variant="outline">
                <RefreshCw />
                Load more chats
              </Button>
              <StopButton store={panelStore} />
            </div>
          </div>
          <StatusPanel store={panelStore} />
          <div id="selection-bar" className="list-toolbar">
            <div id="selection-control">
              <label>
                <input
                  id="all"
                  type="checkbox"
                  aria-label="Select all unprotected chats on this page"
                  title="Select all unprotected chats on this page (up to 50)"
                />
                <span>Select all</span>
                <span className="selection-scope">on this page · max 50</span>
              </label>
            </div>
            <nav className="pagination" aria-label="Chat pages">
              <Button
                id="previous-page"
                variant="outline"
                size="icon"
                aria-label="Previous 50 chats"
              >
                <ChevronLeft />
              </Button>
              <span id="page-info" role="status" aria-live="polite">
                No chats
              </span>
              <Button
                id="next-page"
                variant="outline"
                size="icon"
                aria-label="Next 50 chats"
              >
                <ChevronRight />
              </Button>
            </nav>
          </div>
        </section>
        <section className="chat-list" aria-label="Chats">
          <div id="deleted-note" className="deleted-note" hidden>
            <p>
              These chats are deleted from {site}. This list is only kept in
              this tab and clears when you reload.
            </p>
            <Button id="clear-deleted" variant="outline" size="sm">
              Clear list
            </Button>
          </div>
          <div id="list" />
        </section>
        <DeleteFooter site={site} store={panelStore} />
      </section>
      <SettingsDialog site={site} store={settings} />
      <AboutDialog />
      <DeleteDialog site={site} store={panelStore} />
    </>
  );
}
