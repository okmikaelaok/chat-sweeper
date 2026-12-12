import styles from "../styles.css?inline";

type TokenMap = Record<string, string>;
type Theme = "light" | "dark";

const css = styles.replace(/\/\*[\s\S]*?\*\//g, "");

function readBlock(selector: RegExp): TokenMap {
  const tokens: TokenMap = {};
  for (const [, body] of css.matchAll(selector))
    for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g))
      tokens[name] = value.replace(/\s+/g, " ").trim();
  if (!tokens["--foreground"])
    throw new Error("No theme tokens found in styles.css");
  return tokens;
}

function pickTheme(value: string, theme: Theme): string {
  const opener = "light-dark(";
  const start = value.indexOf(opener);
  if (start < 0) return value;
  let depth = 0;
  let comma = -1;
  let end = -1;
  for (let i = start + opener.length; i < value.length && end < 0; i++) {
    if (value[i] === "(") depth++;
    else if (value[i] === ")" && depth > 0) depth--;
    else if (value[i] === ")") end = i;
    else if (value[i] === "," && depth === 0 && comma < 0) comma = i;
  }
  if (comma < 0 || end < 0)
    throw new Error(`Unreadable light-dark() value: ${value}`);
  const chosen =
    theme === "light"
      ? value.slice(start + opener.length, comma)
      : value.slice(comma + 1, end);
  return pickTheme(
    value.slice(0, start) + chosen.trim() + value.slice(end + 1),
    theme,
  );
}

function themeSource(tokens: TokenMap, theme: Theme): TokenMap {
  return Object.fromEntries(
    Object.entries(tokens).map(([name, value]) => [
      name,
      pickTheme(value, theme),
    ]),
  );
}

function resolve(tokens: TokenMap, value: string): string {
  return value.replace(/var\((--[\w-]+)\)/g, (_, name: string) =>
    resolve(tokens, tokens[name] ?? ""),
  );
}

function resolveAll(tokens: TokenMap): TokenMap {
  return Object.fromEntries(
    Object.entries(tokens).map(([name, value]) => [
      name,
      resolve(tokens, value),
    ]),
  );
}

const tokens = readBlock(/:root,\s*:host\s*\{([^}]*)\}/g);
const lightSource = themeSource(tokens, "light");
const darkSource = themeSource(tokens, "dark");

export const appTokens = {
  light: { source: lightSource, value: resolveAll(lightSource) },
  dark: { source: darkSource, value: resolveAll(darkSource) },
};
