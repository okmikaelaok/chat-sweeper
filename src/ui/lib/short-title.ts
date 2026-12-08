const TITLE_MAX_CHARS = 80;

export function shortTitle(value: string) {
  const characters = Array.from(value.replace(/\s+/g, " ").trim());
  return characters.length > TITLE_MAX_CHARS
    ? characters
        .slice(0, TITLE_MAX_CHARS - 3)
        .join("")
        .trimEnd() + "..."
    : characters.join("");
}
