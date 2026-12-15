import { useSyncExternalStore, type CSSProperties } from "react";
import { Card } from "@/components/ui/card";
import { briefStatus, isProblemStatus } from "@/lib/brief-status";
import type { PanelStore } from "@/lib/panel-store";

const WAVE_PERIOD = 20;
const WAVE_PERIODS = 22;
const WAVE_WIDTH = WAVE_PERIOD * WAVE_PERIODS;

function wavePath() {
  let path = `M0 4 Q${WAVE_PERIOD / 4} 1 ${WAVE_PERIOD / 2} 4`;
  for (let half = 2; half <= WAVE_PERIODS * 2; half++)
    path += ` T${(half * WAVE_PERIOD) / 2} 4`;
  return `${path} V12 H0 Z`;
}

function DeletionWave() {
  return (
    <svg
      className="wave"
      width={WAVE_WIDTH}
      height="12"
      viewBox={`0 0 ${WAVE_WIDTH} 12`}
      style={
        { "--period": `${WAVE_PERIOD}px`, width: WAVE_WIDTH } as CSSProperties
      }
    >
      <path d={wavePath()} />
    </svg>
  );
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
                <DeletionWave />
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
