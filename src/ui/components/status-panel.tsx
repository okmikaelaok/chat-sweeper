import { useSyncExternalStore } from "react";
import { Card } from "@/components/ui/card";
import { briefStatus } from "@/lib/brief-status";
import type { PanelStore } from "@/lib/panel-store";

export function StatusPanel({ store }: { store: PanelStore }) {
  const { status, counts } = useSyncExternalStore(store.subscribe, store.get);
  const { deletion } = counts;
  return (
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
          <p
            id="status"
            title={status.detail ?? undefined}
            aria-label={status.detail || undefined}
          >
            {briefStatus(status.message, status.source)}
          </p>
        </div>
        <dl className="status-counts">
          <Card aria-atomic="true">
            <dt>Discovered</dt>
            <dd id="count">{counts.discovered}</dd>
          </Card>
          <Card aria-atomic="true">
            <dt id="selection-metric-label">
              {deletion ? "Deleted" : "Selected"}
            </dt>
            <dd id="selection">
              {deletion
                ? `${deletion.done}/${deletion.total}`
                : counts.selected}
            </dd>
          </Card>
          <Card aria-atomic="true">
            <dt>Protected</dt>
            <dd id="protected-count">{counts.protected}</dd>
          </Card>
        </dl>
      </div>
    </div>
  );
}
