import { useLayoutEffect, useRef } from "react";

export function useNudge(nudge: number, onNudge: () => void) {
  const last = useRef(nudge);
  useLayoutEffect(() => {
    if (nudge === last.current) return;
    last.current = nudge;
    if (nudge) onNudge();
  }, [nudge]);
}
