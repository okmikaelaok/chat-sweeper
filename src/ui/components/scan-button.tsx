import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePanelState, type PanelStore } from "@/lib/panel-store";

export function ScanButton({ store }: { store: PanelStore }) {
  const scan = usePanelState(store, (state) => state.scan);
  const scanning = usePanelState(
    store,
    (state) => state.running && !state.counts.deletion,
  );
  return (
    <Button
      id="scan"
      variant="outline"
      disabled={scan.disabled}
      aria-disabled={scan.busy}
      data-scanning={scanning || undefined}
      onClick={() => store.actions.scan()}
    >
      <RefreshCw />
      Load more chats
    </Button>
  );
}
