import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { Select } from "@/components/ui/select";
import type { ThemeStore } from "@/lib/theme-store";

export function ThemeControl({ store }: { store: ThemeStore }) {
  const mode = useSyncExternalStore(store.subscribe, store.get);
  return (
    <label className="theme-control">
      <Monitor />
      <span className="sr-only">Colour theme</span>
      <Select
        id="theme"
        aria-label="Colour theme"
        value={mode}
        onChange={(event) => store.setMode(event.currentTarget.value)}
        options={[
          { value: "system", label: "System", icon: Monitor },
          { value: "light", label: "Light", icon: Sun },
          { value: "dark", label: "Dark", icon: Moon },
        ]}
      />
    </label>
  );
}
