import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePanelState, type PanelStore } from "@/lib/panel-store";

export function ScanButton({ store }: { store: PanelStore }) {
  const scan = usePanelState(store, (state) => state.scan);
  return (
    <Button
      id="scan"
      variant="outline"
      disabled={scan.disabled}
      aria-disabled={scan.busy}
      onClick={() => store.actions.scan()}
    >
      <RefreshCw />
      Load more chats
    </Button>
  );
}
