import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {compileCatalog} from "./compile.mjs";
import {integrateCatalog} from "./runtime.mjs";
const ledger=JSON.parse(readFileSync(new URL("./products.json",import.meta.url),"utf8"));
const worker=readFileSync(new URL("../pages-release.mjs",import.meta.url),"utf8");
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const validation=spawnSync(process.execPath,[fileURLToPath(new URL("./validate.mjs",import.meta.url))],{encoding:"utf8"});
assert.equal(validation.status,0,validation.stderr);
const manifest=compileCatalog(ledger,JSON.parse(validation.stdout),worker,html).publicCatalog;
function render(source){
 const script=source.replace('"__HGD_CATALOG_HTML__"',()=>JSON.stringify(html)).replace('"__HGD_EDITORIAL_ASSETS__"',"{}").replace('"__HGD_RELEASE_SHA__"','"qa"').replace("export default {","const app = {");
 return new Function(script+"\nreturn {home:storefrontHtml,pages:guides.map(g=>guide(g)),sitemap};")();
}
test("compiled runtime preserves existing HTML and sitemap exactly",()=>{
 const before=render(worker),after=render(integrateCatalog(worker,manifest));
 assert.deepEqual(after,before);
 assert.equal(after.pages.length,13);
 for(const page of [after.home,...after.pages])assert.doesNotMatch(page,/<a\b[^>]*href="https:\/\/buy\.stripe\.com/i);
});
test("reject changed ordering state",()=>{const m=structuredClone(manifest);m.products[0].orderStatus="approved";assert.throws(()=>integrateCatalog(worker,m),/paused/)});
test("reject missing product",()=>{const m=structuredClone(manifest);m.products.pop();assert.throws(()=>integrateCatalog(worker,m),/identities/)});
test("reject room drift",()=>{const m=structuredClone(manifest);m.rooms.light.pop();assert.throws(()=>integrateCatalog(worker,m),/Room membership/)});
test("reject changed sale gate",()=>{assert.throws(()=>integrateCatalog(worker.replace("const approvedForSale = Object.freeze({});","const approvedForSale = {};"),manifest),/Live-sale gate/)});
