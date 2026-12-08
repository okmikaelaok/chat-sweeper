import styles from "../styles.css?inline";

type TokenMap = Record<string, string>;

const css = styles.replace(/\/\*[\s\S]*?\*\//g, "");

function readBlocks(selector: RegExp, theme: string): TokenMap {
  const tokens: TokenMap = {};
  for (const [, body] of css.matchAll(selector))
    for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g))
      tokens[name] = value.replace(/\s+/g, " ").trim();
  if (!tokens["--foreground"])
    throw new Error(`No ${theme} theme tokens found in styles.css`);
  return tokens;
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

const dark = `\\[data-theme=["']?dark["']?\\]`;

const lightSource = readBlocks(/:root,\s*:host\s*\{([^}]*)\}/g, "light");
const darkSource = {
  ...lightSource,
  ...readBlocks(
    new RegExp(`:root${dark},\\s*:host\\(${dark}\\)\\s*\\{([^}]*)\\}`, "g"),
    "dark",
  ),
};

export const appTokens = {
  light: { source: lightSource, value: resolveAll(lightSource) },
  dark: { source: darkSource, value: resolveAll(darkSource) },
};
