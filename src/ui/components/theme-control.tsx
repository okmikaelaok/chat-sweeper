import { Monitor, Moon, Sun } from "lucide-react";
import { Select } from "@/components/ui/select";

export function ThemeControl() {
  return (
    <label className="theme-control">
      <Monitor />
      <span className="sr-only">Colour theme</span>
      <Select
        id="theme"
        aria-label="Colour theme"
        defaultValue="system"
        options={[
          { value: "system", label: "System", icon: Monitor },
          { value: "light", label: "Light", icon: Sun },
          { value: "dark", label: "Dark", icon: Moon },
        ]}
      />
    </label>
  );
}
