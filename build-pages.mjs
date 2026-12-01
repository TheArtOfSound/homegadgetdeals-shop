import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compileCatalog } from "./catalog-intake/compile.mjs";
import { integrateCatalog } from "./catalog-intake/runtime.mjs";
import { expandCatalog } from "./catalog-intake/expand.mjs";
import { integrateArrivals } from "./catalog-intake/cj-arrivals.mjs";
import { integrateLiveCheckout } from "./catalog-intake/cj-checkout-integration.mjs";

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
const modified = git("status", "--porcelain", "--", "index.html", "pages-release.mjs", "build-pages.mjs", "art", "catalog-intake");
const version = modified ? `${commit}-dirty` : commit;

const [template, catalog] = await Promise.all([
  readFile(new URL("./pages-release.mjs", import.meta.url), "utf8"),
  readFile(new URL("./index.html", import.meta.url), "utf8")
]);
const editorialAssets = Object.fromEntries(await Promise.all([
  ["house-arrival-v1.jpg", "image/jpeg"],
  ["house-arrival-small-v1.jpg", "image/jpeg"],
  ["editorial/house-hero.webp", "image/webp"],
  ["editorial/after-dark.webp", "image/webp"],
  ["editorial/kitchen-edit.webp", "image/webp"],
  ["editorial/slow-evening.webp", "image/webp"],
  ["fonts/dm-sans-latin-v17.woff2", "font/woff2"],
  ["fonts/instrument-serif-latin-v5.woff2", "font/woff2"]
].map(async ([name, mediaType]) => {
  const bytes = await readFile(new URL("./art/" + name, import.meta.url));
  if (mediaType === "image/webp" && (bytes.length < 1024 || bytes.toString("ascii", 0, 4) !== "RIFF" || bytes.toString("ascii", 8, 12) !== "WEBP")) {
    throw new Error("Invalid editorial WebP: " + name);
  }
  return ["/art/" + name, { mediaType, base64: bytes.toString("base64") }];
})));

const ledgerFile = fileURLToPath(new URL("./catalog-intake/products.json", import.meta.url));
const ledger = JSON.parse(await readFile(ledgerFile, "utf8"));
const validation = JSON.parse(execFileSync(process.execPath, [
  fileURLToPath(new URL("./catalog-intake/validate.mjs", import.meta.url)), ledgerFile
], { encoding: "utf8" }));
const materialSystem = await readFile(new URL("./art/everyday-house-system-v2.css", import.meta.url), "utf8");
if (catalog.split("</style>").length !== 2 || !materialSystem.includes("--eh-porcelain")) throw new Error("Missing Everyday House material system");
const brandedCatalog = catalog.replace("</style>", () => "\n" + materialSystem + "\n</style>");
const expanded = expandCatalog(template, brandedCatalog, ledger);
const compiled = compileCatalog(ledger, validation, expanded.worker, expanded.html);
let worker = integrateCatalog(expanded.worker, compiled.publicCatalog);
worker = integrateArrivals(worker, await readFile(new URL("./catalog-intake/cj-publication.mjs", import.meta.url),"utf8"), await readFile(new URL("./catalog-intake/cj-arrivals.mjs",import.meta.url),"utf8"));
worker = integrateLiveCheckout(worker, await readFile(new URL("./catalog-intake/cj-publication.mjs",import.meta.url),"utf8"), await readFile(new URL("./catalog-intake/cj-live-checkout.mjs",import.meta.url),"utf8"));
for (const [marker, content] of [
  ['"__HGD_CATALOG_HTML__"', expanded.html],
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
