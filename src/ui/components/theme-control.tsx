import { useSyncExternalStore, type ComponentProps } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { Select } from "@/components/ui/select";
import type { ThemeStore } from "@/lib/theme-store";

function ThemeSelect(props: Omit<ComponentProps<typeof Select>, "options">) {
  return (
    <Select
      id="theme"
      aria-label="Colour theme"
      options={[
        { value: "system", label: "System", icon: Monitor },
        { value: "light", label: "Light", icon: Sun },
        { value: "dark", label: "Dark", icon: Moon },
      ]}
      {...props}
    />
  );
}

function StoreThemeSelect({ store }: { store: ThemeStore }) {
  const mode = useSyncExternalStore(store.subscribe, store.get);
  return (
    <ThemeSelect
      value={mode}
      onChange={(event) => store.setMode(event.currentTarget.value)}
    />
  );
}

export function ThemeControl({ store }: { store?: ThemeStore }) {
  return (
    <label className="theme-control">
      <Monitor />
      <span className="sr-only">Colour theme</span>
      {store ? (
        <StoreThemeSelect store={store} />
      ) : (
        <ThemeSelect defaultValue="system" />
      )}
    </label>
  );
}
