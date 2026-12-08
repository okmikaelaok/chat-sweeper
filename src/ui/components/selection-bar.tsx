import { useLayoutEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePanelState, type PanelStore } from "@/lib/panel-store";

export function SelectionBar({ store }: { store: PanelStore }) {
  const pageSize = usePanelState(store, (state) => state.pageSize);
  const pager = usePanelState(store, (state) => state.pager);
  const selectAll = usePanelState(store, (state) => state.selectAll);
  const checkboxRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (checkboxRef.current)
      checkboxRef.current.indeterminate = selectAll.indeterminate;
  }, [selectAll.indeterminate]);

  return (
    <div id="selection-bar" className="list-toolbar">
      <div id="selection-control">
        <label>
          <input
            ref={checkboxRef}
            id="all"
            type="checkbox"
            aria-label="Select all unprotected chats on this page"
            title={`Select all unprotected chats on this page (up to ${pageSize})`}
            checked={selectAll.checked}
            disabled={selectAll.disabled}
            onChange={(event) =>
              store.actions.selectAll(event.currentTarget.checked)
            }
          />
          <span>Select all</span>
          <span className="selection-scope">on this page · max {pageSize}</span>
        </label>
      </div>
      <nav className="pagination" aria-label="Chat pages">
        <Button
          id="previous-page"
          variant="outline"
          size="icon"
          aria-label={`Previous ${pageSize} chats`}
          disabled={pager.previousDisabled}
          onClick={() => store.actions.previousPage()}
        >
          <ChevronLeft />
        </Button>
        <span id="page-info" role="status" aria-live="polite">
          {pager.label}
        </span>
        <Button
          id="next-page"
          variant="outline"
          size="icon"
          aria-label={`Next ${pageSize} chats`}
          disabled={pager.nextDisabled}
          onClick={() => store.actions.nextPage()}
        >
          <ChevronRight />
        </Button>
      </nav>
    </div>
  );
}
