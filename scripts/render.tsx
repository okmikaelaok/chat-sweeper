import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import {
  Search,
  X,
  ShieldCheck,
  ShieldOff,
  Trash2,
  RefreshCw,
  Square,
  Monitor,
  Sun,
  Moon,
  ExternalLink,
  Eye,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  ListChecks,
  ArrowDownAZ,
  ArrowDownZA,
  SquareCheck,
  Settings,
} from "lucide-react";
import { Button } from "../src/ui/components/ui/button";
import { Card } from "../src/ui/components/ui/card";
import { Input } from "../src/ui/components/ui/input";
import { Select } from "../src/ui/components/ui/select";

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
export const Theme = () => (
  <label className="theme-control">
    <Monitor />
    <span className="sr-only">Colour theme</span>
    <Select
      id="theme"
      aria-label="Colour theme"
      defaultValue="system"
      options={[
        { value: "system", label: "System", icon: Monitor },
        { value: "light", label: "Light", icon: Sun },
        { value: "dark", label: "Dark", icon: Moon },
      ]}
    />
  </label>
);
const brandIcon =
  "data:image/png;base64," +
  readFileSync("extension/assets/icon-128.png").toString("base64");
export const BrandIcon = () => (
  <img src={brandIcon} alt="" className="brand-icon" width="32" height="32" />
);
function DeleteDialog({ site }: { site: string }) {
  return (
    <dialog
      id="delete-dialog"
      className="confirm-dialog"
      aria-labelledby="delete-title"
      aria-describedby="delete-description"
    >
      <h2 id="delete-title">Delete chats?</h2>
      <p id="delete-description">
        They will be permanently deleted from {site}. This can’t be undone.
      </p>
      <div className="dialog-actions">
        <Button id="delete-cancel" variant="outline">
          Cancel
        </Button>
        <Button id="delete-confirm" variant="destructive">
          Delete
        </Button>
      </div>
    </dialog>
  );
}
function SettingsDialog({ site }: { site: string }) {
  return (
    <dialog id="settings-dialog" aria-labelledby="settings-title">
      <div className="about-heading">
        <h2 id="settings-title">Settings</h2>
        <Button
          id="settings-close"
          variant="outline"
          size="icon"
          aria-label="Close Settings"
        >
          <X />
        </Button>
      </div>
      <label className="setting">
        <span className="setting-text">
          <span className="setting-name">Confirm before deleting</span>
          <span className="setting-hint">
            Ask first when deleting 2 or more chats.
          </span>
        </span>
        <input
          id="confirm-delete"
          type="checkbox"
          role="switch"
          className="switch"
          defaultChecked
        />
      </label>
      <label className="setting">
        <span className="setting-text">
          <span className="setting-name">Open panel on load</span>
          <span className="setting-hint">
            Show ChatSweeper when {site} opens.
          </span>
        </span>
        <input
          id="open-on-load"
          type="checkbox"
          role="switch"
          className="switch"
        />
      </label>
      <fieldset className="setting">
        <legend className="setting-name">Chats per page</legend>
        <div className="segmented">
          {[25, 50, 100].map((size) => (
            <label key={size}>
              <input
                id={`page-size-${size}`}
                type="radio"
                name="page-size"
                value={size}
                defaultChecked={size === 50}
              />
              <span>{size}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </dialog>
  );
}
export function AboutDialog() {
  return (
    <dialog id="about-dialog" aria-labelledby="about-title">
      <div className="about-heading">
        <div className="brand-mark">
          <BrandIcon />
        </div>
        <h2 id="about-title">About ChatSweeper</h2>
        <Button
          id="about-close"
          variant="outline"
          size="icon"
          aria-label="Close About"
        >
          <X />
        </Button>
      </div>
      <p className="about-tagline">Select. Manage. Keep or Sweep.</p>
      <p>
        Created by <strong>Mikaela Marie Punzalan</strong>
        <br />© 2026 Mikaela Marie Punzalan
      </p>
      <p>
        Free and open source under the{" "}
        <a
          href="https://www.gnu.org/licenses/gpl-3.0.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          GNU General Public License v3 (GPLv3)
        </a>
        .
      </p>
      <a
        className="about-source"
        href="https://github.com/okmikaelaok/chat-sweeper"
        target="_blank"
        rel="noopener noreferrer"
      >
        View source on GitHub
        <ExternalLink />
      </a>
      <div className="about-explanation">
        <h3>Keep chats with Protect</h3>
        <p>
          <strong>Protect</strong> saves your choice locally across reloads and
          prevents ChatSweeper from deleting the chat. Find protected chats with
          Show → Protected.
        </p>
        <p>
          Protecting a selected chat deselects it. Protection applies only to
          ChatSweeper; it does not prevent manual deletion on Gemini or ChatGPT.
        </p>
      </div>
      <div className="about-explanation">
        <h3>Find deleted chats</h3>
        <p>
          After deleting, choose <strong>Show → Deleted</strong> to see the
          chats ChatSweeper deleted in this tab. The list is kept until you
          reload the page; <strong>Clear list</strong> empties it sooner.
        </p>
      </div>
    </dialog>
  );
}
function Shell({ site }: { site: string }) {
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
              <Theme />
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
              <Button id="stop" variant="outline" disabled>
                <Square fill="currentColor" />
                Stop
              </Button>
            </div>
          </div>
          <div
            id="system-status"
            className="status-panel"
            role="group"
            aria-labelledby="status-label"
          >
            <div
              className="status-readout"
              role="status"
              aria-live="polite"
              aria-atomic="false"
            >
              <div className="status-heading">
                <strong id="status-label">Status</strong>
                <p id="status" />
              </div>
              <dl className="status-counts">
                <Card aria-atomic="true">
                  <dt>Discovered</dt>
                  <dd id="count">0</dd>
                </Card>
                <Card aria-atomic="true">
                  <dt id="selection-metric-label">Selected</dt>
                  <dd id="selection">0</dd>
                </Card>
                <Card aria-atomic="true">
                  <dt>Protected</dt>
                  <dd id="protected-count">0</dd>
                </Card>
              </dl>
            </div>
          </div>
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
        <footer>
          <span
            id="delete-tip"
            className="tip delete-tip"
            aria-hidden="true"
            hidden
          >
            Open {site}’s sidebar to delete chats.
          </span>
          <Button id="delete" variant="destructive" disabled>
            <Trash2 />
            <span id="delete-label">Delete selected chats</span>
          </Button>
        </footer>
      </section>
      <SettingsDialog site={site} />
      <AboutDialog />
      <DeleteDialog site={site} />
    </>
  );
}
export const shells = Object.fromEntries(
  ["Gemini", "ChatGPT"].map((site) => [
    site,
    renderToStaticMarkup(<Shell site={site} />),
  ]),
);
export const icons = Object.fromEntries(
  Object.entries({ shield: ShieldCheck, eye: Eye }).map(([name, Icon]) => [
    name,
    renderToStaticMarkup(<Icon aria-hidden="true" />),
  ]),
);
