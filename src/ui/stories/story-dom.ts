import { waitFor } from "storybook/test";

export function findInFrame<T extends Element>(
  canvas: HTMLElement,
  selector: string,
): Promise<T> {
  return waitFor(() => {
    const host = canvas.querySelector("div");
    const found =
      host?.shadowRoot?.querySelector<T>(selector) ??
      canvas.querySelector<T>(selector);
    if (!found) throw new Error(`${selector} has not rendered yet`);
    return found;
  });
}
