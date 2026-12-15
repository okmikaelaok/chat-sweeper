import { useState, type RefObject } from "react";
import { Eraser, Square, Trash2 } from "lucide-react";
import {
  AnchoredDialog,
  type DialogPlacement,
} from "@/components/anchored-dialog";
import { Button } from "@/components/ui/button";
import { usePanelState, type PanelStore } from "@/lib/panel-store";
import { restartAnimation } from "@/lib/restart-animation";
import { useNudge } from "@/lib/use-nudge";

type DeletionProps = {
  site: string;
  store: PanelStore;
};

type DeleteFooterProps = DeletionProps & {
  buttonRef: RefObject<HTMLButtonElement | null>;
};

export function DeleteFooter({ site, store, buttonRef }: DeleteFooterProps) {
  const controls = usePanelState(store, (state) => state.deleteControls);
  const clearList = usePanelState(store, (state) => state.clearList);
  const nudge = usePanelState(store, (state) => state.deleteNudge);
  const [tipOpen, setTipOpen] = useState(false);

  useNudge(nudge, () => {
    if (buttonRef.current) restartAnimation(buttonRef.current, "shake");
    setTipOpen(true);
  });

  const showTip = () => {
    if (store.actions.canShowDeleteTip()) setTipOpen(true);
  };
  const hideTip = () => setTipOpen(false);

  if (clearList)
    return (
      <footer>
        <Button
          id="clear-deleted"
          variant="outline"
          disabled={clearList.disabled}
          onClick={() => store.actions.clearDeleted()}
        >
          <Eraser />
          Clear list
        </Button>
        <StopButton store={store} />
      </footer>
    );

  return (
    <footer onPointerLeave={hideTip}>
      <div className="delete-wrap">
        <span
          id="delete-tip"
          className="tip delete-tip"
          aria-hidden="true"
          hidden={!tipOpen}
        >
          Open {site}’s sidebar to delete chats.
        </span>
        <Button
          ref={buttonRef}
          id="delete"
          variant="destructive"
          disabled={controls.disabled}
          aria-disabled={controls.busy}
          onClick={() => store.actions.delete()}
          onPointerEnter={showTip}
          onFocus={showTip}
          onBlur={hideTip}
          onKeyDown={(event) => {
            if (event.key === "Escape") hideTip();
          }}
          onAnimationEnd={(event) =>
            event.currentTarget.classList.remove("shake")
          }
        >
          <Trash2 />
          <span id="delete-label">
            {controls.deleting ? "Deleting chats…" : "Delete selected chats"}
          </span>
        </Button>
      </div>
      <StopButton store={store} />
    </footer>
  );
}

export function StopButton({ store }: { store: PanelStore }) {
  const running = usePanelState(store, (state) => state.running);
  return (
    <Button
      id="stop"
      variant="outline"
      disabled={!running}
      onClick={() => store.actions.stop()}
    >
      <Square fill="currentColor" />
      Stop
    </Button>
  );
}

type DeleteDialogProps = DeletionProps & { placement: DialogPlacement };

export function DeleteDialog({ site, store, placement }: DeleteDialogProps) {
  const count = usePanelState(store, (state) => state.confirmCount);
  return (
    <AnchoredDialog
      id="delete-dialog"
      className="confirm-dialog"
      aria-labelledby="delete-title"
      aria-describedby="delete-description"
      placement={placement}
    >
      <h2 id="delete-title">
        {count ? `Delete ${count} chats?` : "Delete chats?"}
      </h2>
      <p id="delete-description">
        They will be permanently deleted from {site}. This can’t be undone.
      </p>
      <div className="dialog-actions">
        <Button
          id="delete-cancel"
          variant="outline"
          onClick={placement.onClose}
        >
          Cancel
        </Button>
        <Button
          id="delete-confirm"
          variant="destructive"
          onClick={() => store.actions.confirmDelete()}
        >
          {count ? `Delete ${count}` : "Delete"}
        </Button>
      </div>
    </AnchoredDialog>
  );
}
