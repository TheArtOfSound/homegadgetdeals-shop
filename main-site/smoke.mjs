import assert from "node:assert/strict";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";
const {default:worker}=await import(pathToFileURL(resolve(process.argv[2])).href);
const request=(path,host="homegadgetdeals.com",method="GET")=>worker.fetch(new Request("https://"+host+path,{method}));
const page=await request("/");
assert.equal(page.status,200);const html=await page.text();
for(const p of ["house-hero","after-dark","kitchen-edit","slow-evening"])assert.ok(html.includes("/art/editorial/"+p+".webp"));
assert.ok(html.includes("#faf6ef")&&html.includes("Instrument Serif"));assert.ok(!html.includes("buy.stripe.com"));assert.ok(html.includes("https://shop.homegadgetdeals.com/#world-light"));
for(const p of ["house-hero","after-dark","kitchen-edit","slow-evening"]){const r=await request("/art/editorial/"+p+".webp");assert.equal(r.status,200);assert.equal(r.headers.get("content-type"),"image/webp");const b=new Uint8Array(await r.arrayBuffer());assert.equal(String.fromCharCode(...b.slice(0,4)),"RIFF");assert.equal(String.fromCharCode(...b.slice(8,12)),"WEBP")}
for(const p of ["dm-sans-latin-v17","instrument-serif-latin-v5"]){const r=await request("/art/fonts/"+p+".woff2");assert.equal(r.status,200);assert.equal(r.headers.get("content-type"),"font/woff2")}
assert.equal((await request("/material-studies/house-arrival.jpg")).status,200);
assert.equal((await request("/robots.txt")).status,200);assert.match(await (await request("/robots.txt")).text(),/Allow: \//);
assert.match(await (await request("/robots.txt","preview.homegadgetdeals-main.pages.dev")).text(),/Disallow: \//);
const guide=await request("/guides/sunset-lamp/?utm_source=qa");assert.equal(guide.status,302);assert.equal(guide.headers.get("location"),"https://shop.homegadgetdeals.com/guides/sunset-lamp/?utm_source=qa");
assert.equal((await request("/","www.homegadgetdeals.com")).status,308);
assert.equal((await request("/missing")).status,404);assert.equal((await request("/","homegadgetdeals.com","POST")).status,405);
console.log("Main-site material, imagery, font, redirect and routing checks passed.");