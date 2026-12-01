import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const output = process.argv[2];
if (!output) throw new Error("Usage: node main-site/build.mjs <output-directory>");

const repo = fileURLToPath(new URL("..", import.meta.url));
const release = execFileSync("git", ["rev-parse", "HEAD"], { cwd: repo, encoding: "utf8" }).trim();
const worker = await readFile(new URL("worker.mjs", import.meta.url), "utf8");
const [arrivalLarge, arrivalSmall] = await Promise.all([
  readFile(new URL("house-arrival-v1.jpg", import.meta.url)),
  readFile(new URL("house-arrival-small-v1.jpg", import.meta.url)),
]);
if (!/^[0-9a-f]{40}$/.test(release)) throw new Error("The source release is invalid");

const houseAssets = Object.fromEntries(await Promise.all(["editorial/after-dark.webp","editorial/house-hero.webp","editorial/kitchen-edit.webp","editorial/slow-evening.webp","fonts/dm-sans-latin-v17.woff2","fonts/instrument-serif-latin-v5.woff2"].map(async path => {
  const bytes = await readFile(new URL("assets/" + path, import.meta.url));
  const mediaType = path.endsWith(".webp") ? "image/webp" : "font/woff2";
  if (mediaType === "image/webp" && (bytes.toString("ascii",0,4)!=="RIFF" || bytes.toString("ascii",8,12)!=="WEBP")) throw new Error("Invalid WebP "+path);
  if (mediaType === "font/woff2" && bytes.toString("ascii",0,4)!=="wOF2") throw new Error("Invalid font "+path);
  return ["/art/"+path,{mediaType,base64:bytes.toString("base64")}];
})));
await mkdir(output, { recursive: true });
await writeFile(resolve(output, "_worker.js"), worker
  .replace('"__HGD_MAIN_RELEASE__"', JSON.stringify(release))
  .replace('"__HGD_MAIN_ARRIVAL_LARGE__"', JSON.stringify(arrivalLarge.toString("base64")))
  .replace('"__HGD_MAIN_ARRIVAL_SMALL__"', JSON.stringify(arrivalSmall.toString("base64")))
  .replace('"__HGD_MAIN_HOUSE_ASSETS__"', JSON.stringify(houseAssets)));
