import {
  copyFile,
  mkdir,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";

const out = path.resolve(process.argv[2] ?? "dist/site");
const landing = await readFile("extension/demo/landing.html", "utf8");
if (landing.includes("__APP_VERSION__"))
  throw new Error("Run npm run build before building the website.");

await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, "assets"), { recursive: true });

for (const file of await readdir("extension/demo"))
  if (!file.endsWith(".html"))
    await copyFile(path.join("extension/demo", file), path.join(out, file));
for (const file of ["sites.js", "protection.js", "ui.js", "content.js"])
  await copyFile(path.join("extension", file), path.join(out, file));
for (const size of [16, 32, 48, 128])
  await copyFile(
    `extension/assets/icon-${size}.png`,
    path.join(out, `assets/icon-${size}.png`),
  );
for (const file of await readdir("src/site"))
  await copyFile(path.join("src/site", file), path.join(out, file));

await writeFile(
  path.join(out, "index.html"),
  landing.replaceAll('="../', '="'),
);
console.log(`Built the ChatSweeper website in ${path.relative(".", out)}.`);
