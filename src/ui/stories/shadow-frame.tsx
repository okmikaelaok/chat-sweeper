import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import styles from "../styles.css?inline";
import {
  createThemeStore,
  type ThemeMode,
  type ThemeStore,
} from "@/lib/theme-store";

type Frame = { root: ShadowRoot; theme: ThemeStore };

type ShadowFrameProps = {
  mode: ThemeMode;
  children: (theme: ThemeStore) => ReactNode;
};

export function ShadowFrame({ mode, children }: ShadowFrameProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<Frame | null>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    setFrame({
      root: host.shadowRoot ?? host.attachShadow({ mode: "open" }),
      theme: createThemeStore(host),
    });
  }, []);

  useEffect(() => {
    frame?.theme.setMode(mode);
  }, [frame, mode]);

  return (
    <div ref={hostRef}>
      {frame &&
        createPortal(
          <>
            <style>{styles}</style>
            {children(frame.theme)}
          </>,
          frame.root,
        )}
    </div>
  );
}
