import { useEffect, useRef } from "react";
import type { ArgTypes, Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { appTokens } from "./app-tokens";

const groups: Record<string, Record<string, string>> = {
  Base: {
    "--background": "Panel and field background",
    "--card": "Panel surface",
    "--foreground": "Text color",
    "--muted-foreground": "Muted text color",
    "--border": "Light border",
    "--control-border": "Field and button border",
    "--primary": "Primary purple",
    "--primary-foreground": "Text on primary",
    "--accent": "Soft purple tint",
    "--destructive": "Destructive red",
    "--destructive-foreground": "Text on destructive",
  },
  Feedback: {
    "--info": "Info text",
    "--info-bg": "Info background",
    "--info-border": "Info border",
    "--success": "Success text",
    "--success-bg": "Success background",
    "--success-border": "Success border",
    "--warning": "Warning text",
    "--warning-bg": "Warning background",
    "--warning-border": "Warning border",
    "--danger": "Danger text",
    "--danger-bg": "Danger background",
    "--danger-border": "Danger border",
  },
  "Status panel": {
    "--status-rule-color": "Lines beside Status",
    "--discovered-card-bg": "Discovered card background",
    "--discovered-card-number": "Discovered number",
    "--selected-card-bg": "Selected card background",
    "--selected-card-number": "Selected number",
    "--protected-card-bg": "Protected card background",
    "--protected-card-number": "Protected number",
    "--deletion-progress-bar": "Deletion progress waves",
  },
  Buttons: {
    "--scan-bg": "Load more background",
    "--scan-border": "Load more border",
    "--scan-text": "Load more text",
    "--stop-bg": "Stop background",
    "--stop-border": "Stop border",
    "--stop-text": "Stop text",
    "--delete-bg": "Delete background",
    "--delete-border": "Delete border",
    "--delete-text": "Delete text",
    "--clear-deleted-bg": "Clear list background",
    "--clear-deleted-border": "Clear list border",
    "--clear-deleted-text": "Clear list text",
  },
  "Select all and Protect all": {
    "--bulk-selected-bg": "Deselect all background",
    "--bulk-selected-border": "Deselect all border",
    "--bulk-selected-text": "Deselect all text",
    "--bulk-protected-bg": "Unprotect all background",
    "--bulk-protected-border": "Unprotect all border",
    "--bulk-protected-text": "Unprotect all text",
  },
  "Show menu": {
    "--filter-dot-protected": "New protected chats dot",
    "--filter-dot-deleted": "New deleted chats dot",
  },
  "Chat list": {
    "--list-caption-color": "Showing chats line",
    "--list-message-foreground": "Empty list message",
    "--deleted-note-color": "Deleted view note",
    "--chat-row-bg": "Row background",
    "--chat-row-border": "Row border",
    "--chat-title-color": "Chat title",
    "--chat-meta-color": "ID and note",
    "--chat-state-color": "Queued label",
    "--chat-current-outline": "Open chat outline",
    "--chat-selected-bg": "Selected row background",
    "--chat-selected-border": "Selected row border",
    "--chat-protected-bg": "Protected row background",
    "--chat-protected-border": "Protected row border",
    "--chat-protected-state": "Protected label",
    "--chat-shield-bg": "Pressed shield background",
    "--chat-shield-border": "Pressed shield border",
    "--chat-shield-icon": "Pressed shield icon",
    "--chat-shield-fill": "Pressed shield inside",
    "--chat-shield-hover-bg": "Shield hover background",
    "--chat-shield-hover-border": "Shield hover border",
    "--chat-shield-hover-icon": "Shield hover icon",
    "--chat-deleting-border": "Deleting row border",
    "--chat-deleted-bg": "Deleted row background",
    "--chat-deleted-border": "Deleted row border",
    "--chat-deleted-state": "Deleted label",
    "--chat-deleted-title": "Deleted title",
    "--chat-stopped-bg": "Not deleted row background",
    "--chat-stopped-border": "Not deleted row border",
    "--chat-stopped-state": "Not deleted label",
  },
};

type Theme = "light" | "dark" | "system";
type Values = Record<string, unknown>;
type DemoWindow = Window & { chrome?: typeof chrome };

const THEME_KEY = "chatsweeper:theme";

const argName = (variable: string) =>
  variable
    .slice(2)
    .replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

const themes = [
  { theme: "light", suffix: "", category: "Light theme colors", hide: "dark" },
  {
    theme: "dark",
    suffix: "Dark",
    category: "Dark theme colors",
    hide: "light",
  },
] as const;

const tokens: { variable: string; lightKey: string; darkKey: string }[] = [];
const args: Record<string, string> = { theme: "light" };
const argTypes: ArgTypes = {
  theme: {
    name: "Theme",
    control: "inline-radio",
    options: ["light", "dark", "system"],
    labels: { light: "Light", dark: "Dark", system: "System" },
    description: `Storage key: ${THEME_KEY}, the same setting as Settings > Theme in the panel. System follows your computer.`,
    table: { category: "Theme", defaultValue: { summary: "light" } },
  },
};

for (const [subcategory, group] of Object.entries(groups))
  for (const [variable, label] of Object.entries(group)) {
    const base = argName(variable);
    tokens.push({ variable, lightKey: base, darkKey: `${base}Dark` });
    for (const { theme, suffix, category, hide } of themes) {
      const { value, source } = appTokens[theme];
      if (!value[variable])
        throw new Error(`Token ${variable} is missing from styles.css`);
      args[base + suffix] = value[variable];
      argTypes[base + suffix] = {
        name: label,
        control: "color",
        description: `CSS variable: ${variable}`,
        if: { arg: "theme", neq: hide },
        table: {
          category,
          subcategory,
          defaultValue: { summary: source[variable] },
        },
      };
    }
  }

function changed(values: Values, key: string) {
  const value = values[key];
  return typeof value === "string" && value && value !== args[key]
    ? value
    : null;
}

function applyColors(host: HTMLElement, values: Values) {
  for (const { variable, lightKey, darkKey } of tokens) {
    const light = changed(values, lightKey);
    const dark = changed(values, darkKey);
    if (!light && !dark) host.style.removeProperty(variable);
    else
      host.style.setProperty(
        variable,
        `light-dark(${light ?? appTokens.light.source[variable]}, ${dark ?? appTokens.dark.source[variable]})`,
      );
  }
}

function LiveApp({
  values,
  onTheme,
}: {
  values: Values;
  onTheme: (theme: Theme) => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const latest = useRef(values);
  const stored = useRef<unknown>(undefined);
  const themeChanged = useRef(onTheme);
  latest.current = values;
  themeChanged.current = onTheme;

  const sync = () => {
    const demo = frame.current?.contentWindow as DemoWindow | null | undefined;
    const host =
      frame.current?.contentDocument?.getElementById("chatsweeper-root");
    if (!demo?.chrome || !host) return null;
    applyColors(host, latest.current);
    const theme = latest.current.theme;
    if (theme !== stored.current) {
      stored.current = theme;
      void demo.chrome.storage.local.set({ [THEME_KEY]: theme });
    }
    return demo.chrome;
  };

  useEffect(() => {
    sync();
  }, [values]);

  useEffect(() => {
    const timer = setInterval(() => {
      const demoChrome = sync();
      if (!demoChrome) return;
      clearInterval(timer);
      demoChrome.storage.onChanged.addListener((changes) => {
        const change = changes[THEME_KEY];
        if (!change) return;
        stored.current = change.newValue;
        if (change.newValue !== latest.current.theme)
          themeChanged.current(change.newValue as Theme);
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <iframe
      ref={frame}
      title="ChatSweeper running on a demo chat site"
      src="live-app/index.html"
      style={{ display: "block", width: "100%", height: "100vh", border: 0 }}
    />
  );
}

const meta = {
  title: "Experimental/Full App",
  parameters: { controls: { expanded: true } },
  args,
  argTypes,
  render: function Render(values) {
    const [, updateArgs] = useArgs();
    return (
      <LiveApp values={values} onTheme={(theme) => updateArgs({ theme })} />
    );
  },
} satisfies Meta<typeof args>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FullApp: Story = {
  args: {
    protectedCardNumber: "#1b5400",
    bulkProtectedBg: "#258e18",
    bulkProtectedBorder: "#258e18",
    bulkProtectedText: "#ffffff",
    filterDotProtected: "#1e8610",
    chatProtectedBg: "#f1ffec",
    chatProtectedBorder: "#258e18",
    chatShieldBorder: "#258e18",
    chatShieldIcon: "#ffffff",
    chatShieldHoverBg: "transparent",
    chatShieldBg: "#258e18",
    protectedCardBg: "#e0ffd6",
  },
};
