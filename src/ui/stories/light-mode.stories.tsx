import { useEffect, useRef } from "react";
import type { ArgTypes, Meta, StoryObj } from "@storybook/react-vite";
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
    "--deletion-progress-dots": "Deletion progress dots",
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

const light = appTokens.light;
const argName = (variable: string) =>
  variable
    .slice(2)
    .replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

const variables: Record<string, string> = {};
const args: Record<string, string> = {};
const argTypes: ArgTypes = {};
for (const [subcategory, tokens] of Object.entries(groups))
  for (const [variable, label] of Object.entries(tokens)) {
    const key = argName(variable);
    if (!light.value[variable])
      throw new Error(`Token ${variable} is missing from styles.css`);
    variables[key] = variable;
    args[key] = light.value[variable];
    argTypes[key] = {
      name: label,
      control: "color",
      description: `CSS variable: ${variable}`,
      table: {
        category: "Light theme colors",
        subcategory,
        defaultValue: { summary: light.source[variable] },
      },
    };
  }

function applyColors(frame: HTMLIFrameElement | null, values: object) {
  const host = frame?.contentDocument?.getElementById("chatsweeper-root");
  if (!host) return false;
  for (const [key, value] of Object.entries(values)) {
    const variable = variables[key];
    if (!variable) continue;
    if (value && value !== args[key]) host.style.setProperty(variable, value);
    else host.style.removeProperty(variable);
  }
  return true;
}

function LiveApp({ values }: { values: object }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const latest = useRef(values);
  latest.current = values;

  useEffect(() => {
    applyColors(frame.current, values);
  }, [values]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (applyColors(frame.current, latest.current)) clearInterval(timer);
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
  title: "Experimental/Light Mode",
  parameters: { controls: { expanded: true } },
  args,
  argTypes,
  render: (values) => <LiveApp values={values} />,
} satisfies Meta<typeof args>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FullApp: Story = {};
