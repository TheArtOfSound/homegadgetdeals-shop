import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const output = process.argv[2];
if (!output) throw new Error("Usage: node main-site/build.mjs <output-directory>");

const repo = fileURLToPath(new URL("..", import.meta.url));
const release = execFileSync("git", ["rev-parse", "HEAD"], { cwd: repo, encoding: "utf8" }).trim();
const worker = await readFile(new URL("worker.mjs", import.meta.url), "utf8");
const artwork = (await readFile(new URL("studio-still-life.jpg.b64", import.meta.url), "utf8")).trim();
if (!/^[0-9a-f]{40}$/.test(release) || !/^[a-z0-9+/]+={0,2}$/i.test(artwork)) {
  throw new Error("The source release or artwork is invalid");
}

await mkdir(output, { recursive: true });
await writeFile(resolve(output, "_worker.js"), worker
  .replace('"__HGD_MAIN_RELEASE__"', JSON.stringify(release))
  .replace('"__HGD_MAIN_ARTWORK__"', JSON.stringify(artwork)));
