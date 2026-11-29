import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const [outputDirectory] = process.argv.slice(2);
if (!outputDirectory) {
  throw new Error("Usage: node build-pages.mjs <output-directory>");
}

const sourceDirectory = fileURLToPath(new URL(".", import.meta.url));
const git = (...args) => execFileSync("git", args, {
  cwd: sourceDirectory,
  encoding: "utf8"
}).trim();
const commit = git("rev-parse", "HEAD");
const modified = git("status", "--porcelain", "--", "index.html", "pages-release.mjs", "build-pages.mjs", "art");
const version = modified ? `${commit}-dirty` : commit;

const [template, catalog] = await Promise.all([
  readFile(new URL("./pages-release.mjs", import.meta.url), "utf8"),
  readFile(new URL("./index.html", import.meta.url), "utf8")
]);
const editorialAssets = Object.fromEntries(await Promise.all([
  ["house-arrival-v1.jpg", "image/jpeg"],
  ["house-arrival-small-v1.jpg", "image/jpeg"],
  ["kitchen-study-v1.jpg", "image/jpeg"],
  ["kitchen-study-small-v1.jpg", "image/jpeg"],
  ["fonts/dm-sans-latin-v17.woff2", "font/woff2"],
  ["fonts/instrument-serif-latin-v5.woff2", "font/woff2"]
].map(async ([name, mediaType]) => {
  const bytes = await readFile(new URL("./art/" + name, import.meta.url));
  return ["/art/" + name, { mediaType, base64: bytes.toString("base64") }];
})));

const browserScripts = Object.create(null);
let worker = template.replace(/\/\/ browser-script: (\w+)\r?\n([\s\S]*?)\r?\n\/\/ end-browser-script: \1\r?\n/g, (_, name, source) => {
  if (Object.hasOwn(browserScripts, name)) throw new Error(`Duplicate browser script ${name}`);
  new Script(`(${source.trim()})`, { filename: `${name}.js` });
  browserScripts[name] = source.trim();
  // The server also uses the same quote function to verify browser cart entries.
  return name === "cartQuote" ? source : "";
});
for (const name of ["browserAnalytics", "browserCart", "cartQuote"]) {
  if (!Object.hasOwn(browserScripts, name)) throw new Error(`Missing browser script ${name}`);
}

for (const [marker, content] of [
  ['"__HGD_CATALOG_HTML__"', catalog],
  ['"__HGD_BROWSER_SCRIPTS__"', browserScripts],
  ['"__HGD_EDITORIAL_ASSETS__"', editorialAssets],
  ['"__HGD_RELEASE_SHA__"', version]
]) {
  if (worker.split(marker).length !== 2) {
    throw new Error(`Expected one template marker ${marker}`);
  }
  worker = worker.replace(marker, () => JSON.stringify(content));
}

const destination = resolve(outputDirectory);
await mkdir(destination, { recursive: true });
await writeFile(resolve(destination, "_worker.js"), worker);
console.log(`Built Cloudflare Pages worker for ${version}`);
