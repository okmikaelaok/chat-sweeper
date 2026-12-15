import { memo, useRef, useState, type ReactNode } from "react";
import { Eye, ShieldCheck } from "lucide-react";
import {
  usePanelState,
  type ChatRowModel,
  type PanelStore,
} from "@/lib/panel-store";
import { restartAnimation } from "@/lib/restart-animation";
import { scrollIntoList } from "@/lib/scroll-into-list";
import { shortTitle } from "@/lib/short-title";
import { useNudge } from "@/lib/use-nudge";
import { useScrollbarWidth } from "@/lib/use-scrollbar-width";

function stateText(row: ChatRowModel) {
  switch (row.state) {
    case "protected":
      return row.inDeletion ? "Protected · skipped" : "Protected";
    case "queued":
      return "Queued";
    case "deleting":
      return "Deleting…";
    case "deleted":
      return "Deleted";
    case "error":
      return "Check required";
    case "stopped":
      return "Not deleted";
    default:
      return "";
  }
}

function sameRow(a: ChatRowModel, b: ChatRowModel) {
  return (Object.keys(a) as (keyof ChatRowModel)[]).every(
    (key) => a[key] === b[key],
  );
}

type ChatRowProps = {
  row: ChatRowModel;
  store: PanelStore;
};

const ChatRow = memo(
  function ChatRow({ row, store }: ChatRowProps) {
    const [tipOpen, setTipOpen] = useState(false);
    const checkRef = useRef<HTMLInputElement>(null);
    const nudge = usePanelState(store, (state) =>
      state.rowNudge?.id === row.id ? state.rowNudge.count : 0,
    );
    const disabled = row.locked || !row.ready || row.saving;
    const blocked = row.protected && !disabled;
    const refusesSelection = row.protected && !row.saving;
    const text = stateText(row);
    const checkId = `chat-check-${row.id}`;
    const metaId = `chat-meta-${row.id}`;
    const idLabelId = `chat-id-${row.id}`;

    useNudge(nudge, () => {
      if (checkRef.current) restartAnimation(checkRef.current, "shake");
      setTipOpen(true);
    });

    const showTip = () => {
      if (blocked) setTipOpen(true);
    };
    const hideTip = () => setTipOpen(false);

    return (
      <div
        className={
          "chat" +
          (row.protected ? " protected" : "") +
          (row.current ? " current" : "")
        }
        data-chat-id={row.id}
        data-state={row.state}
        data-leaving={row.leaving ? "true" : undefined}
        aria-current={row.state === "deleting" ? "step" : undefined}
        onPointerLeave={hideTip}
      >
        <input
          ref={checkRef}
          id={checkId}
          type="checkbox"
          hidden={row.gone}
          checked={row.selected}
          disabled={disabled}
          aria-disabled={blocked ? "true" : undefined}
          aria-label={`Select ${row.title}`}
          aria-describedby={`${metaId} ${idLabelId}`}
          onClick={(event) => {
            if (!refusesSelection) return;
            event.preventDefault();
            store.actions.protectedClick(row.id);
          }}
          onChange={(event) => {
            if (refusesSelection) return;
            store.actions.selectChat(row.id, event.target.checked);
          }}
          onPointerEnter={showTip}
          onFocus={showTip}
          onBlur={hideTip}
          onKeyDown={(event) => {
            if (event.key === "Escape") hideTip();
          }}
          onAnimationEnd={(event) =>
            event.currentTarget.classList.remove("shake")
          }
        />
        <span
          className="tip protect-tip"
          aria-hidden="true"
          hidden={!(tipOpen && blocked)}
        >
          Protected. Unprotect to select.
        </span>
        <label className="chat-label" htmlFor={checkId} title={row.title}>
          <span className="chat-title">{shortTitle(row.title)}</span>
          <small
            className="chat-meta"
            id={metaId}
            hidden={!text && !row.unresolved}
          >
            <span className="chat-note" hidden={!row.unresolved}>
              {row.unresolved
                ? "Saved protection · not loaded in this sidebar"
                : ""}
            </span>
            <span className="chat-state" hidden={!text}>
              {text}
            </span>
          </small>
          <small className="chat-id" id={idLabelId}>
            ID: {row.id}
          </small>
        </label>
        <a
          className="open-chat"
          title="Open chat"
          href={row.url}
          hidden={row.gone}
          aria-label={`Open ${row.title}`}
          aria-disabled={row.locked}
          aria-current={row.current ? "page" : undefined}
          onClick={(event) =>
            row.locked
              ? event.preventDefault()
              : store.actions.openChat(event, row.id)
          }
        >
          <Eye aria-hidden="true" />
        </a>
        <button
          className="lock"
          hidden={row.gone}
          title={
            row.saving
              ? "Saving protection…"
              : row.protected
                ? "Unprotect chat"
                : "Protect chat (prevent deletion)"
          }
          disabled={row.locked || !row.ready}
          aria-disabled={row.locked || !row.ready || row.saving}
          aria-busy={row.saving}
          aria-pressed={row.protected}
          aria-label={`${row.protected ? "Unprotect" : "Protect"} ${row.title}`}
          onClick={() => store.actions.toggleProtection(row.id)}
        >
          <ShieldCheck aria-hidden="true" />
        </button>
      </div>
    );
  },
  (previous, next) =>
    previous.store === next.store && sameRow(previous.row, next.row),
);

export function ChatList({
  store,
  children,
}: {
  store: PanelStore;
  children?: ReactNode;
}) {
  const list = usePanelState(store, (state) => state.list);
  const caption = usePanelState(store, (state) => state.pager.caption);
  const reveal = usePanelState(store, (state) => state.rowReveal);
  const listRef = useRef<HTMLDivElement>(null);
  useScrollbarWidth(listRef);
  useNudge(reveal?.count ?? 0, () => {
    const row = listRef.current?.querySelector<HTMLElement>(
      `[data-chat-id="${CSS.escape(reveal?.id ?? "")}"]`,
    );
    if (listRef.current && row) scrollIntoList(listRef.current, row);
  });
  return (
    <div ref={listRef} id="list" aria-busy={list?.busy}>
      {children}
      {list?.rows.length ? (
        <>
          {caption && <p className="list-caption">{caption}</p>}
          {list.rows.map((row) => (
            <ChatRow key={row.id} row={row} store={store} />
          ))}
        </>
      ) : (
        list?.empty && <p>{list.empty}</p>
      )}
    </div>
  );
}
