import { build } from "esbuild";
import {
  readFile,
  writeFile,
  mkdir,
  copyFile,
  readdir,
  rm,
} from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
await import("./notices.mjs");
await mkdir(".tools", { recursive: true });
await mkdir("extension/assets", { recursive: true });
const sourceIcon = await readFile("extension/assets/chat-sweeper-icon.png");
if (
  !sourceIcon
    .subarray(0, 8)
    .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
)
  throw new Error("The source icon must be a PNG.");
const iconWidth = sourceIcon.readUInt32BE(16),
  iconHeight = sourceIcon.readUInt32BE(20);
if (iconWidth !== iconHeight || iconWidth < 128)
  throw new Error("The source icon must be square and at least 128×128.");
// Resize the supplied artwork without cropping, recolouring or replacing it.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${iconWidth}" height="${iconHeight}" viewBox="0 0 ${iconWidth} ${iconHeight}"><image href="data:image/png;base64,${sourceIcon.toString("base64")}" width="${iconWidth}" height="${iconHeight}"/></svg>`;
for (const size of [16, 32, 48, 128])
  await writeFile(
    `extension/assets/icon-${size}.png`,
    new Resvg(svg, { fitTo: { mode: "width", value: size } }).render().asPng(),
  );
const cli = path.resolve("node_modules/@tailwindcss/cli/dist/index.mjs");
const css = spawnSync(
  process.execPath,
  [
    cli,
    "-i",
    "src/ui/styles.css",
    "-o",
    "extension/assets/styles.css",
    "--minify",
  ],
  { stdio: "inherit" },
);
if (css.status !== 0) process.exit(css.status || 1);
const browserBundle = {
  bundle: true,
  platform: "browser",
  format: "iife",
  target: "chrome120",
  minify: true,
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".css": "text", ".png": "dataurl" },
};
await build({
  ...browserBundle,
  entryPoints: ["src/ui/main.tsx"],
  outfile: "extension/ui.js",
});
await build({
  ...browserBundle,
  entryPoints: ["src/ui/previews/preview.tsx"],
  outfile: ".tools/preview.js",
});
const { version } = JSON.parse(await readFile("package.json", "utf8"));
for (const file of [
  "dates.js",
  "theme.js",
  "dialogs.js",
  "start.html",
  "start.js",
  "assets/start.css",
  "assets/previews",
])
  await rm("extension/" + file, { force: true, recursive: true });
for (const file of [
  "background.js",
  "content.js",
  "sites.js",
  "protection.js",
]) {
  await writeFile("extension/" + file, await readFile("src/" + file, "utf8"));
}
await mkdir("extension/demo", { recursive: true });
for (const file of await readdir("src/demo"))
  await writeFile(
    path.join("extension/demo", file),
    (await readFile(path.join("src/demo", file), "utf8")).replaceAll(
      "__APP_VERSION__",
      version,
    ),
  );
for (const file of ["LICENSE", "NOTICE", "THIRD_PARTY_NOTICES.md"])
  await copyFile(file, "extension/" + file);
await mkdir("extension/licenses", { recursive: true });
for (const file of ["shadcn-ui-MIT.txt", "lucide-ISC.txt", "dependencies.txt"])
  await copyFile("licenses/" + file, "extension/licenses/" + file);
console.log("Built ChatSweeper. Load the extension/ folder in your browser.");
