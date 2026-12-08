import { useSyncExternalStore } from "react";
import { X } from "lucide-react";
import {
  AnchoredDialog,
  type DialogPlacement,
} from "@/components/anchored-dialog";
import { Button } from "@/components/ui/button";
import { PAGE_SIZES, type SettingsStore } from "@/lib/settings-store";

type SettingsDialogProps = {
  site: string;
  store: SettingsStore;
  placement: DialogPlacement;
};

export function SettingsDialog({
  site,
  store,
  placement,
}: SettingsDialogProps) {
  const settings = useSyncExternalStore(store.subscribe, store.get);
  return (
    <AnchoredDialog
      id="settings-dialog"
      aria-labelledby="settings-title"
      placement={placement}
    >
      <div className="about-heading">
        <h2 id="settings-title">Settings</h2>
        <Button
          id="settings-close"
          variant="outline"
          size="icon"
          aria-label="Close Settings"
          onClick={placement.onClose}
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
          checked={settings.confirmDelete}
          onChange={(event) =>
            store.update({ confirmDelete: event.target.checked })
          }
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
          checked={settings.openOnLoad}
          onChange={(event) =>
            store.update({ openOnLoad: event.target.checked })
          }
        />
      </label>
      <fieldset className="setting">
        <legend className="setting-name">Chats per page</legend>
        <div className="segmented">
          {PAGE_SIZES.map((size) => (
            <label key={size}>
              <input
                id={`page-size-${size}`}
                type="radio"
                name="page-size"
                value={size}
                checked={settings.pageSize === size}
                onChange={() => store.update({ pageSize: size })}
              />
              <span>{size}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </AnchoredDialog>
  );
}
