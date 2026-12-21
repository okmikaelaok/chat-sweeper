import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, writeFile, readFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
const chrome =
  process.env.CHROME_BIN ||
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].find(existsSync);
if (!chrome)
  throw new Error(
    "Set CHROME_BIN to your Chrome/Chromium executable to run the browser fixtures.",
  );
await mkdir(".tools/test-results", { recursive: true });
let failed = false,
  checks = 0;
for (const [name, file, query] of [
  ["sorting", "sorting.html", ""],
  ["status", "status.html", ""],
  ["protect-all", "protect-all.html", ""],
  ["chatgpt", "integration.html", "?site=chatgpt"],
  ["chatgpt-keyboard", "integration.html", "?site=chatgpt&menu=keyboard"],
  ["gemini", "integration.html", "?site=gemini"],
  ["claude", "integration.html", "?site=claude"],
  ["themes", "themes.html", ""],
  ["new-chatgpt", "discovery.html", "?site=chatgpt"],
  ["new-gemini", "discovery.html", "?site=gemini"],
  ["new-claude", "discovery.html", "?site=claude"],
  ["claude-history", "claude-history.html", ""],
  ["claude-select", "claude-select.html", ""],
]) {
  const profile = await mkdtemp(path.resolve(".tools/test-profile-"));
  const url = pathToFileURL(path.resolve("tests/" + file)).href + query;
  const output = await new Promise((resolve, reject) => {
    const child = spawn(
      chrome,
      [
        "--headless",
        "--disable-gpu",
        "--no-first-run",
        `--user-data-dir=${profile}`,
        "--virtual-time-budget=25000",
        "--dump-dom",
        url,
      ],
      { windowsHide: true },
    );
    let stdout = "",
      stderr = "";
    child.stdout.on("data", (b) => (stdout += b));
    child.stderr.on("data", (b) => (stderr += b));
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(name + " timed out"));
    }, 40000);
    child.on("error", reject);
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ stdout, stderr, code });
    });
  });
  await writeFile(`.tools/test-results/${name}.html`, output.stdout);
  await writeFile(`.tools/test-results/${name}.log`, output.stderr);
  const result = output.stdout.match(/<pre id="result">([^<]*)/);
  console.log(
    `${name}: ${result?.[1] || "No result (see .tools/test-results)"}`,
  );
  if (!result?.[1].startsWith("PASS:")) failed = true;
  else checks += Number(result[1].match(/\d+/)?.[0] || 0);
}
const packageInfo = JSON.parse(await readFile("package.json", "utf8"));
const manifest = JSON.parse(await readFile("extension/manifest.json", "utf8"));
if (manifest.name !== "ChatSweeper" || manifest.version !== packageInfo.version)
  throw new Error("Unexpected manifest branding/version");
if (
  manifest.author !== "Mikaela Marie Punzalan (okmikaelaok)" ||
  !manifest.description.startsWith("Select. Manage. Keep or Sweep.")
)
  throw new Error("Missing author/subtitle");
if (manifest.homepage_url !== "https://chatsweeper.com")
  throw new Error("The manifest homepage_url must be the ChatSweeper website");
const thirdPartyNotices = await readFile("THIRD_PARTY_NOTICES.md", "utf8");
if (
  !thirdPartyNotices.includes(
    "not affiliated with or endorsed by OpenAI, Anthropic, Google or Microsoft",
  ) ||
  !(await readFile("src/demo/landing.html", "utf8")).includes(
    "Not affiliated with OpenAI, Anthropic or Google.",
  )
)
  throw new Error(
    "The notices and the landing page must say ChatSweeper is not affiliated with the chat sites' companies",
  );
for (const file of [
  ...manifest.content_scripts[0].js,
  manifest.background.service_worker,
  ...Object.values(manifest.icons),
])
  if (!existsSync("extension/" + file))
    throw new Error("Missing extension file: " + file);
for (const [size, file] of Object.entries(manifest.icons)) {
  const png = await readFile("extension/" + file);
  if (
    png.readUInt32BE(16) !== Number(size) ||
    png.readUInt32BE(20) !== Number(size)
  )
    throw new Error("Incorrect PNG icon size: " + file);
}
if (
  manifest.content_scripts[0].matches.join() !==
    "https://gemini.google.com/*,https://chatgpt.com/*,https://chat.openai.com/*,https://claude.ai/*" ||
  manifest.permissions.join() !== "activeTab,storage"
)
  throw new Error("Permissions changed unexpectedly");
if (
  existsSync("extension/dates.js") ||
  manifest.content_scripts[0].js.includes("dates.js")
)
  throw new Error("Obsolete date feature remains in the extension");
for (const file of [
  "content.js",
  "background.js",
  "sites.js",
  "protection.js",
  "demo/fake-site.js",
  "demo/demo-site.js",
  "demo/landing.js",
  "demo/landing-chats.js",
]) {
  const text = await readFile("extension/" + file, "utf8");
  if (/\bfetch\s*\(|XMLHttpRequest|\beval\s*\(/.test(text))
    throw new Error("Unexpected network/eval in " + file);
}
if (
  packageInfo.name !== "chatsweeper" ||
  packageInfo.license !== "GPL-3.0-only"
)
  throw new Error("Unexpected package metadata");
const license = await readFile("LICENSE", "utf8");
if (!license.includes("Version 3, 29 June 2007") || license.length < 30000)
  throw new Error("Missing full GPLv3 license");
const backgroundSource = await readFile("extension/background.js", "utf8");
if (
  !backgroundSource.includes('getURL("demo/landing.html")') ||
  [
    "extension/start.html",
    "extension/start.js",
    "extension/assets/start.css",
    "extension/assets/previews",
  ].some((file) => existsSync(file))
)
  throw new Error(
    "The toolbar must open the landing demo, not the old start page",
  );
const uiSource = await readFile("extension/ui.js", "utf8");
if (!uiSource.includes("--list-message-foreground"))
  throw new Error("Panel must embed its stylesheet");
const landingDemo = await readFile("extension/demo/landing.html", "utf8");
for (const file of ["demo/fake-site.js", "demo/landing.js"]) {
  const text = await readFile("extension/" + file, "utf8");
  if (/history\.(?:push|replace)State|location\.hash\s*=/.test(text))
    throw new Error(
      "Demo pages must not change their own history (reload breaks): " + file,
    );
}
const readme = await readFile("README.md", "utf8");
const usageGuide = await readFile("docs/USAGE.md", "utf8");
if (
  [readme, usageGuide].some(
    (text) =>
      !text.includes("`chrome://extensions`") ||
      !text.includes("`edge://extensions`") ||
      !/extensions page, for example/i.test(text),
  )
)
  throw new Error(
    "README and USAGE must give chrome://extensions and edge://extensions as examples of the browser's extensions page",
  );
const CHROME_WEB_STORE_URL =
  "https://chromewebstore.google.com/detail/chatsweeper/debcjnmpnaookhohgfhlgmpppaofkmpk";
const landingDownload =
  landingDemo.split('id="download"')[1]?.split("</section>")[0] ?? "";
const downloadButtons = [
  ...landingDownload.matchAll(/<a\s+class="([^"]+)"\s+href="([^"]+)"/g),
];
if (
  downloadButtons.length !== 2 ||
  !downloadButtons[0][2].startsWith("https://github.com/") ||
  downloadButtons[1][2] !== CHROME_WEB_STORE_URL ||
  !downloadButtons.every(([, className]) => className === "action-primary")
)
  throw new Error(
    "The landing page must offer GitHub first, then the Chrome Web Store, both as primary buttons",
  );
if (
  !["Chrome, Edge, Brave and Opera", "zip", 'href="#roadmap"'].every((text) =>
    landingDownload.replace(/\s+/g, " ").includes(text),
  ) ||
  !landingDemo
    .split('id="sites"')[1]
    ?.split("</section>")[0]
    .replace(/\s+/g, " ")
    .includes("Chrome, Edge, Brave and Opera")
)
  throw new Error(
    "The landing page must name the Chromium browsers where it says how to get ChatSweeper and which sites it works on",
  );
const readmeHeader = readme.split("</div>")[0];
if (
  ![
    '<a href="https://chatsweeper.com"><img src="docs/images/buttons/live-demo.svg"',
    `<a href="${CHROME_WEB_STORE_URL}"><img src="docs/images/buttons/chrome-web-store.svg"`,
    '<a href="#install"><img src="docs/images/buttons/edge-add-ons-soon.svg"',
    "Chrome, Edge, Brave and Opera",
    "plans, not dates",
  ].every((text) => readmeHeader.includes(text)) ||
  !["Brave", "Opera", "zip"].every((text) =>
    (readme.split("**Browsers:**")[1] ?? "").split("\n")[0].includes(text),
  )
)
  throw new Error(
    "The README header must show the live demo and store buttons, name the Chromium browsers and point Firefox and Safari to the roadmap",
  );
const readmeRoadmap = readme.split("## Roadmap")[1]?.split("\n## ")[0] ?? "";
const roadmapItems = [
  ...(landingDemo.split('class="answer-roadmap"')[1] ?? "")
    .split("</ul>")[0]
    .matchAll(/<strong>([^<]+)<\/strong>/g),
].map((match) => match[1]);
if (
  roadmapItems.length < 3 ||
  !readme.includes('href="#roadmap"') ||
  roadmapItems.some((item) => !readmeRoadmap.includes(`**${item}:**`))
)
  throw new Error(
    "The README Roadmap must list every landing page roadmap item",
  );
const aboutSource = await readFile(
  "src/ui/components/about-dialog.tsx",
  "utf8",
);
const limitationLabels = [
  ...(aboutSource.split('className="limitations"')[1] ?? "").matchAll(
    /<strong>([^<]+)<\/strong>/g,
  ),
].map((match) => match[1]);
if (
  limitationLabels.length < 6 ||
  limitationLabels.some(
    (label) =>
      !landingDemo.includes(`<strong>${label}</strong>`) ||
      landingDemo.indexOf(`<strong>${label}</strong>`) <
        landingDemo.indexOf('id="limitations"'),
  )
)
  throw new Error(
    "The landing page Limitations must list every limitation from About",
  );
if (
  ["demo/index.html", "demo/landing.html"].some(
    (page) => !manifest.sandbox?.pages?.includes(page),
  ) ||
  landingDemo.includes("__APP_VERSION__") ||
  !landingDemo.includes(`v${packageInfo.version}`) ||
  ![
    "https://chatgpt.com/",
    "https://claude.ai/new",
    "https://gemini.google.com/app",
    "https://github.com/okmikaelaok/chat-sweeper/releases/latest",
    CHROME_WEB_STORE_URL,
  ].every((url) => landingDemo.includes(`href="${url}"`)) ||
  ![
    "#overview",
    "#download",
    "#sites",
    "#how",
    "#limitations",
    "#roadmap",
  ].every(
    (hash, index, hashes) =>
      landingDemo.includes(`href="${hash}"`) &&
      landingDemo.includes(`id="${hash.slice(1)}"`) &&
      (index === 0 ||
        (landingDemo.indexOf(`href="${hash}"`) >
          landingDemo.indexOf(`href="${hashes[index - 1]}"`) &&
          landingDemo.indexOf(`id="${hash.slice(1)}"`) >
            landingDemo.indexOf(`id="${hashes[index - 1].slice(1)}"`))),
  ) ||
  !landingDemo.includes(`id="chat-thread"`) ||
  landingDemo.includes(`id="privacy"`) ||
  landingDemo.includes(`href="#privacy"`) ||
  !/class="answer-perks"[\s\S]*?perk-wide perk-account[\s\S]*?<strong>No subscription<\/strong>[\s\S]*?<strong>Free<\/strong>[\s\S]*?<strong>Open source<\/strong>[\s\S]*?perk-local[\s\S]*?<strong>Local<\/strong>[\s\S]*?<\/ul>/.test(
    landingDemo,
  ) ||
  !landingDemo.includes(`id="try-now"`) ||
  !landingDemo.includes(`class="live-badge"`) ||
  !landingDemo.includes(`data-demo-open="(min-width: 1280px)"`) ||
  !landingDemo.includes(`id="landing-thread"`) ||
  !["system", "light", "dark"].every((theme) =>
    landingDemo.includes(`data-theme-choice="${theme}"`),
  ) ||
  [
    ...(landingDemo.split('class="landing-badges"')[1] ?? "")
      .split("</ul>")[0]
      .matchAll(/<li>([^<]+)<\/li>/g),
  ]
    .map((match) => match[1])
    .join(" | ") !==
    "Free | Local | Open source (GPLv3) | No API calls | No subscription | Chromium browsers" ||
  !/fake-site\.js[\s\S]*\.\.\/ui\.js[\s\S]*\.\.\/content\.js[\s\S]*landing-chats\.js[\s\S]*landing\.js/.test(
    landingDemo,
  )
)
  throw new Error("The landing demo page is incomplete or not sandboxed");
const demoTitles = [
  ...(
    (await readFile("extension/demo/fake-site.js", "utf8")).match(
      /const titles = \[([\s\S]*?)\];/,
    )?.[1] ?? ""
  ).matchAll(/"([^"]+)"/g),
].map((match) => match[1]);
const landingChats = existsSync("extension/demo/landing-chats.js")
  ? await readFile("extension/demo/landing-chats.js", "utf8")
  : "";
const chatImages = [...landingChats.matchAll(/image: "([^"]+)"/g)].map(
  (match) => match[1],
);
if (
  demoTitles.length !== 40 ||
  !demoTitles.every((title) =>
    landingChats.includes(JSON.stringify(title) + ":"),
  ) ||
  chatImages.length < 4 ||
  !chatImages.every((image) => existsSync("extension/demo/" + image))
)
  throw new Error("Every demo chat needs a conversation, with its pictures");
const siteDir = path.resolve(".tools/site-test");
await rm(siteDir, { recursive: true, force: true });
if (
  spawnSync(process.execPath, ["scripts/site.mjs", siteDir], {
    stdio: "inherit",
  }).status !== 0
)
  throw new Error("The website build failed");
const siteFile = (file) => readFile(path.join(siteDir, file), "utf8");
const localLinks = (html) =>
  [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((link) => !/^(?:[a-z]+:|#)/.test(link));
const siteIndex = await siteFile("index.html");
const privacyPage = await siteFile("privacy.html");
if (
  !siteIndex.includes(`v${packageInfo.version}`) ||
  siteIndex.includes('"../') ||
  ![...localLinks(siteIndex), ...localLinks(privacyPage), ...chatImages].every(
    (file) => existsSync(path.join(siteDir, file)),
  ) ||
  ["manifest.json", "background.js", "demo", "landing.html"].some((file) =>
    existsSync(path.join(siteDir, file)),
  )
)
  throw new Error(
    "The website must be the landing page at its root with every file it loads",
  );
if (
  ![landingDemo, aboutSource, readme].every((text) =>
    text.includes("https://chatsweeper.com/privacy"),
  ) ||
  !limitationLabels.includes("Saved in this browser:") ||
  !privacyPage.includes("<h1>Privacy policy</h1>") ||
  !privacyPage.includes("<h2>How long it's kept</h2>") ||
  !privacyPage.includes("remove ChatSweeper") ||
  !privacyPage.includes('href="./"') ||
  !manifest.permissions.every((permission) =>
    privacyPage.includes(`<code>${permission}</code>`),
  ) ||
  ![
    "chat-manager:protected:",
    "chatsweeper:settings",
    "chatsweeper:theme",
    "chatsweeper:tips-seen",
    "chatsweeper:reopen-panel",
  ].every((key) => privacyPage.includes(`<code>${key}`))
)
  throw new Error(
    "The privacy policy must be linked from the landing page and explain every permission and stored key",
  );
const robotsTxt = await siteFile("robots.txt");
const sitemapXml = await siteFile("sitemap.xml");
if (
  !/User-agent: \*\s+Allow: \//.test(robotsTxt) ||
  /Disallow:\s*\S/.test(robotsTxt) ||
  !robotsTxt.includes("Sitemap: https://chatsweeper.com/sitemap.xml") ||
  !sitemapXml.includes("<loc>https://chatsweeper.com/</loc>") ||
  !sitemapXml.includes("<loc>https://chatsweeper.com/privacy</loc>") ||
  !siteIndex.includes(
    '<link rel="canonical" href="https://chatsweeper.com/" />',
  ) ||
  !privacyPage.includes(
    '<link rel="canonical" href="https://chatsweeper.com/privacy" />',
  )
)
  throw new Error(
    "The website must allow crawling, list its pages in sitemap.xml and give each page its canonical URL",
  );
const pagesWorkflow = existsSync(".github/workflows/pages.yml")
  ? await readFile(".github/workflows/pages.yml", "utf8")
  : "";
if (
  !/release:\s+types: \[published\]/.test(pagesWorkflow) ||
  !pagesWorkflow.includes("workflow_dispatch:") ||
  !pagesWorkflow.includes("node scripts/site.mjs dist/site") ||
  !pagesWorkflow.includes("path: dist/site") ||
  !pagesWorkflow.includes("actions/deploy-pages@")
)
  throw new Error(
    "GitHub Pages must deploy the website when a release is published",
  );
const siteProfile = await mkdtemp(path.resolve(".tools/test-profile-"));
const siteDom = spawnSync(
  chrome,
  [
    "--headless",
    "--disable-gpu",
    "--no-first-run",
    `--user-data-dir=${siteProfile}`,
    "--window-size=1440,900",
    "--virtual-time-budget=5000",
    "--dump-dom",
    pathToFileURL(path.join(siteDir, "index.html")).href,
  ],
  { encoding: "utf8", windowsHide: true, timeout: 40000 },
).stdout;
if (!siteDom?.includes('id="chatsweeper-root"'))
  throw new Error("The website must run the ChatSweeper panel");
console.log(
  `${checks} browser checks; manifest, asset paths and permission checks passed.`,
);
if (failed) process.exit(1);
