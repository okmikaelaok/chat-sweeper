import type { ReactNode } from "react";
import type { ThemeMode, ThemeStore } from "@/lib/theme-store";
import { ShadowFrame } from "./shadow-frame";

const surface = {
  position: "relative",
  inset: "auto",
  margin: 24,
  zIndex: "auto",
} as const;

type PanelSurfaceProps = {
  mode: ThemeMode;
  region?: "control-panel" | "chat-list" | "panel" | "shadow-root";
  children: (theme: ThemeStore) => ReactNode;
};

function Region({
  region,
  children,
}: {
  region: PanelSurfaceProps["region"];
  children: ReactNode;
}) {
  if (region === "panel") return children;
  if (region) return <section className={region}>{children}</section>;
  return <div style={{ padding: 22 }}>{children}</div>;
}

export function PanelSurface({ mode, region, children }: PanelSurfaceProps) {
  return (
    <ShadowFrame mode={mode}>
      {(theme) =>
        region === "shadow-root" ? (
          children(theme)
        ) : (
          <section id="panel" style={surface}>
            <Region region={region}>{children(theme)}</Region>
          </section>
        )
      }
    </ShadowFrame>
  );
}
