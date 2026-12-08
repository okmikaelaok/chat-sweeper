import { Button } from "@/components/ui/button";
import { usePanelState, type PanelStore } from "@/lib/panel-store";

type DeletedNoteProps = {
  site: string;
  store: PanelStore;
};

export function DeletedNote({ site, store }: DeletedNoteProps) {
  const shown = usePanelState(store, (state) => state.deletedNote);
  return (
    <div id="deleted-note" className="deleted-note" hidden={!shown}>
      <p>
        These chats are deleted from {site}. This list is only kept in this tab
        and clears when you reload.
      </p>
      <Button
        id="clear-deleted"
        variant="outline"
        size="sm"
        onClick={() => store.actions.clearDeleted()}
      >
        Clear list
      </Button>
    </div>
  );
}
