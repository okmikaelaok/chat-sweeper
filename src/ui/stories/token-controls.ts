import type { CSSProperties } from "react";
import type { ArgTypes } from "@storybook/react-vite";
import { appTokens } from "./app-tokens";

type Theme = keyof typeof appTokens;
type Control = ArgTypes[string];
type TokenTable = Record<string, readonly [string, string]>;

export type TokenArgs<C extends TokenTable, T extends TokenTable> = Record<
  (keyof C & string) | `${keyof C & string}Dark` | (keyof T & string),
  string
>;

const themes = {
  light: { suffix: "", category: "Light theme colors" },
  dark: { suffix: "Dark", category: "Dark theme colors" },
} as const;

function activeTheme(mode: string): Theme {
  const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
  return mode === "dark" || (mode === "system" && systemDark)
    ? "dark"
    : "light";
}

const appFont = appTokens.light.value["--control-font-family"];

export const fontControl: Control = {
  control: { type: "select", labels: { [appFont]: "Inter (app font)" } },
  options: [appFont, "Georgia, serif", "ui-monospace, Consolas, monospace"],
};

export function sizeControl(...options: string[]): Control {
  return { control: "select", options };
}

export function tokenControls<C extends TokenTable, T extends TokenTable>(
  colorTokens: C,
  typeTokens: T,
  typeControls: Record<keyof T, Control>,
) {
  const args: Record<string, string> = {};
  const argTypes: Record<string, Control> = {};
  const add = (
    key: string,
    [variable, label]: readonly [string, string],
    control: Control,
    theme: Theme,
    category: string,
  ) => {
    args[key] = appTokens[theme].value[variable];
    argTypes[key] = {
      ...control,
      name: label,
      description: `CSS variable: ${variable}`,
      table: {
        category,
        defaultValue: { summary: appTokens[theme].source[variable] },
      },
    };
  };
  for (const theme of ["light", "dark"] as const)
    for (const [arg, token] of Object.entries(colorTokens))
      add(
        `${arg}${themes[theme].suffix}`,
        token,
        { control: "color" },
        theme,
        themes[theme].category,
      );
  for (const [arg, token] of Object.entries(typeTokens))
    add(arg, token, typeControls[arg], "light", "Text size and font");

  const style = (values: Record<string, unknown>, mode: string) => {
    const { suffix } = themes[activeTheme(mode)];
    const colors = Object.entries(colorTokens).map(([arg, [variable]]) => [
      variable,
      values[`${arg}${suffix}`],
    ]);
    const type = Object.entries(typeTokens).map(([arg, [variable]]) => [
      variable,
      values[arg],
    ]);
    return {
      display: "contents",
      fontFamily: "var(--control-font-family)",
      ...Object.fromEntries([...colors, ...type]),
    } as CSSProperties;
  };

  return { args: args as TokenArgs<C, T>, argTypes, style };
}
