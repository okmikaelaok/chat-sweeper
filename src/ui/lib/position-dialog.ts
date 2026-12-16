export function positionDialog(
  dialog: HTMLDialogElement,
  trigger: HTMLElement,
  bounds: HTMLElement | null,
) {
  if (!dialog.open) return;
  const viewport = window.visualViewport;
  const leftEdge = viewport?.offsetLeft || 0,
    topEdge = viewport?.offsetTop || 0;
  const rightEdge = leftEdge + (viewport?.width || innerWidth),
    bottomEdge = topEdge + (viewport?.height || innerHeight);
  const button = trigger.getBoundingClientRect(),
    area = bounds?.getBoundingClientRect();
  const minLeft = Math.max(leftEdge + 12, area ? area.left + 8 : leftEdge + 12);
  const maxRight = Math.min(
    rightEdge - 12,
    area ? area.right - 8 : rightEdge - 12,
  );
  const width = Math.max(1, Math.min(460, maxRight - minLeft));
  Object.assign(dialog.style, {
    position: "fixed",
    margin: "0",
    inset: "auto",
    boxSizing: "border-box",
    width: width + "px",
    maxWidth: width + "px",
  });
  const left = area
    ? minLeft + (maxRight - minLeft - width) / 2
    : Math.max(minLeft, Math.min(button.right - width, maxRight - width));
  const minTop = Math.max(topEdge + 12, area ? area.top + 8 : topEdge + 12);
  const maxBottom = Math.min(
    bottomEdge - 12,
    area ? area.bottom - 8 : bottomEdge - 12,
  );
  const anchorTop = Math.max(minTop, Math.min(button.top, maxBottom));
  const anchorBottom = Math.max(minTop, Math.min(button.bottom, maxBottom));
  const spaceBelow = maxBottom - anchorBottom - 8,
    spaceAbove = anchorTop - minTop - 8;
  const below = spaceBelow >= 160 || spaceBelow >= spaceAbove;
  dialog.style.maxHeight = Math.max(1, below ? spaceBelow : spaceAbove) + "px";
  const height = dialog.getBoundingClientRect().height;
  const preferredTop = below ? anchorBottom + 8 : anchorTop - height - 8;
  const top = Math.max(minTop, Math.min(preferredTop, maxBottom - height));
  dialog.style.left = left + "px";
  dialog.style.top = top + "px";
}

export function followAnchor(
  dialog: HTMLDialogElement,
  trigger: HTMLElement,
  bounds: HTMLElement | null,
) {
  const position = () => positionDialog(dialog, trigger, bounds);
  const viewport = window.visualViewport;
  position();
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, true);
  viewport?.addEventListener("resize", position);
  viewport?.addEventListener("scroll", position);
  return () => {
    window.removeEventListener("resize", position);
    window.removeEventListener("scroll", position, true);
    viewport?.removeEventListener("resize", position);
    viewport?.removeEventListener("scroll", position);
  };
}
