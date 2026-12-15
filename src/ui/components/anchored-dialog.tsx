import {
  useLayoutEffect,
  useRef,
  type ComponentProps,
  type RefObject,
} from "react";
import { followAnchor } from "@/lib/position-dialog";
import {
  measureScrollbarWidth,
  useScrollbarWidth,
} from "@/lib/use-scrollbar-width";

export type DialogPlacement = {
  open: boolean;
  anchor?: RefObject<HTMLElement | null>;
  bounds?: RefObject<HTMLElement | null>;
  onClose: () => void;
};

type AnchoredDialogProps = ComponentProps<"dialog"> & {
  placement?: DialogPlacement;
};

export function AnchoredDialog({ placement, ...props }: AnchoredDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = placement?.open;
  const anchor = placement?.anchor;
  const bounds = placement?.bounds;
  useScrollbarWidth(dialogRef);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || open === undefined) return;
    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    measureScrollbarWidth(dialog);
    const stopFollowing = anchor?.current
      ? followAnchor(dialog, anchor.current, bounds?.current ?? null)
      : undefined;
    dialog.querySelector("button")?.focus({ preventScroll: true });
    dialog.scrollTop = 0;
    return stopFollowing;
  }, [open, anchor, bounds]);

  return (
    <dialog
      ref={dialogRef}
      onClose={(event) => {
        if (!event.currentTarget.open) placement?.onClose();
      }}
      {...props}
    />
  );
}
