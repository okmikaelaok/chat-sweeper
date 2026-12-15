import { useSyncExternalStore, type CSSProperties } from "react";
import { Card } from "@/components/ui/card";
import { briefStatus, isProblemStatus } from "@/lib/brief-status";
import type { PanelStore } from "@/lib/panel-store";

function wavePath(period: number, periods: number) {
  let path = `M0 4 Q${period / 4} 1 ${period / 2} 4`;
  for (let half = 2; half <= periods * 2; half++)
    path += ` T${(half * period) / 2} 4`;
  return `${path} V12 H0 Z`;
}

const waves = [
  { className: "wave wave-back", period: 28, periods: 16 },
  { className: "wave wave-front", period: 20, periods: 22 },
];

function DeletionWaves() {
  return waves.map(({ className, period, periods }) => (
    <svg
      key={className}
      className={className}
      width={period * periods}
      height="12"
      viewBox={`0 0 ${period * periods} 12`}
      style={
        {
          "--period": `${period}px`,
          width: period * periods,
        } as CSSProperties
      }
    >
      <path d={wavePath(period, periods)} />
    </svg>
  ));
}

export function StatusPanel({ store }: { store: PanelStore }) {
  const { status, counts } = useSyncExternalStore(store.subscribe, store.get);
  const { deletion } = counts;
  const brief = briefStatus(status.message, status.source);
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
          <div className="status-title">
            <strong id="status-label">Status</strong>
          </div>
          <p
            id="status"
            title={status.detail ?? undefined}
            aria-label={status.detail || undefined}
          >
            {brief && (
              <span
                key={brief}
                className={
                  isProblemStatus(brief)
                    ? "status-text status-problem"
                    : "status-text"
                }
              >
                {brief}
              </span>
            )}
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
              {deletion && (
                <span className="progress-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </dt>
            <dd id="selection">
              {deletion
                ? `${deletion.done}/${deletion.total}`
                : counts.selected}
            </dd>
            {deletion && (
              <span
                className="deletion-progress"
                aria-hidden="true"
                style={
                  {
                    "--deletion-done": deletion.total
                      ? deletion.done / deletion.total
                      : 0,
                  } as CSSProperties
                }
              >
                <DeletionWaves />
              </span>
            )}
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
