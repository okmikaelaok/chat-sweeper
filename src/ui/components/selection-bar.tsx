import {
  ChevronLeft,
  ChevronRight,
  ListChecks,
  ListX,
  ShieldCheck,
  ShieldMinus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePanelState, type PanelStore } from "@/lib/panel-store";

function BulkLabel({ text, other }: { text: string; other: string }) {
  return (
    <span className="bulk-label" data-sizer={other}>
      {text}
    </span>
  );
}

export function SelectionBar({ store }: { store: PanelStore }) {
  const pageSize = usePanelState(store, (state) => state.pageSize);
  const pager = usePanelState(store, (state) => state.pager);
  const selectAll = usePanelState(store, (state) => state.selectAll);
  const protectAll = usePanelState(store, (state) => state.protectAll);
  const allSelected = selectAll.checked;
  const allProtected = !protectAll.protect;
  const shortLabel = pager.label.replace(/^Page /, "pg ");

  return (
    <div id="selection-bar" className="list-toolbar">
      <div id="selection-control">
        <Button
          id="all"
          variant="outline"
          className="bulk-action"
          data-all-selected={allSelected || undefined}
          disabled={selectAll.disabled}
          title={
            allSelected
              ? `Deselect all chats on this page (up to ${pageSize})`
              : `Select all unprotected chats on this page (up to ${pageSize})`
          }
          onClick={() => store.actions.selectAll(!allSelected)}
        >
          {allSelected ? <ListX /> : <ListChecks />}
          <BulkLabel
            text={allSelected ? "Deselect all" : "Select all"}
            other={allSelected ? "Select all" : "Deselect all"}
          />
        </Button>
        <Button
          id="protect-all"
          variant="outline"
          className="bulk-action"
          data-all-protected={allProtected || undefined}
          disabled={protectAll.disabled}
          title={
            allProtected
              ? `Unprotect all chats on this page (up to ${pageSize})`
              : `Protect all chats on this page (up to ${pageSize})`
          }
          onClick={() => store.actions.protectAll()}
        >
          {allProtected ? <ShieldMinus /> : <ShieldCheck />}
          <BulkLabel
            text={allProtected ? "Unprotect all" : "Protect all"}
            other={allProtected ? "Protect all" : "Unprotect all"}
          />
        </Button>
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
          {shortLabel === pager.label ? (
            pager.label
          ) : (
            <>
              <span className="page-short" aria-hidden="true">
                {shortLabel}
              </span>
              <span className="sr-only">{pager.label}</span>
            </>
          )}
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
