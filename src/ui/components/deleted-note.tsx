import { usePanelState, type PanelStore } from "@/lib/panel-store";

type DeletedNoteProps = {
  site: string;
  store: PanelStore;
};

export function DeletedNote({ site, store }: DeletedNoteProps) {
  const shown = usePanelState(store, (state) => state.deletedNote);
  if (!shown) return null;
  return (
    <div id="deleted-note" className="deleted-note">
      <p>
        These chats are deleted from {site}. This list is only kept in this tab
        and clears when you reload.
      </p>
    </div>
  );
}
