import { useLayoutEffect, type RefObject } from "react";

export function measureScrollbarWidth(element: HTMLElement) {
  if (!element.getClientRects().length) return;
  const style = getComputedStyle(element);
  const borders =
    parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
  const width = `${element.offsetWidth - element.clientWidth - borders}px`;
  if (element.style.getPropertyValue("--scrollbar-width") !== width)
    element.style.setProperty("--scrollbar-width", width);
}

export function useScrollbarWidth(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() => measureScrollbarWidth(element));
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
