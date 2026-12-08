import { useLayoutEffect, useRef, useState } from "react";
import { Square, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePanelState, type PanelStore } from "@/lib/panel-store";

type DeletionProps = {
  site: string;
  store: PanelStore;
};

export function DeleteFooter({ site, store }: DeletionProps) {
  const controls = usePanelState(store, (state) => state.deleteControls);
  const nudge = usePanelState(store, (state) => state.deleteNudge);
  const [tipOpen, setTipOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    if (!nudge || !button) return;
    button.classList.remove("shake");
    void button.offsetWidth;
    button.classList.add("shake");
    setTipOpen(true);
  }, [nudge]);

  const showTip = () => {
    if (store.actions.canShowDeleteTip()) setTipOpen(true);
  };
  const hideTip = () => setTipOpen(false);

  return (
    <footer onPointerLeave={hideTip}>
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

export function DeleteDialog({ site, store }: DeletionProps) {
  const count = usePanelState(store, (state) => state.confirmCount);
  return (
    <dialog
      id="delete-dialog"
      className="confirm-dialog"
      aria-labelledby="delete-title"
      aria-describedby="delete-description"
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
          onClick={() => store.actions.cancelDelete()}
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
    </dialog>
  );
}
