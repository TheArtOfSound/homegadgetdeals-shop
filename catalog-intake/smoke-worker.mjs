import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const file=process.argv[2];
if(!file)throw Error("Pass built worker .mjs path");
const {default:worker}=await import(pathToFileURL(resolve(file)).href);
const ledger=JSON.parse(readFileSync(new URL("./products.json",import.meta.url),"utf8"));
const legacyIds=new Set([...readFileSync(new URL("../index.html",import.meta.url),"utf8").matchAll(/<article class="product" id="([^"]+)"/g)].map(m=>m[1]));
const visible=ledger.products.filter(p=>legacyIds.has(p.id)||p.publication?.state==="reviewed");
const privateIds=ledger.products.filter(p=>!visible.includes(p));
const origin="https://shop.homegadgetdeals.com",preview="https://qa.homegadgetdeals.pages.dev";
const request=(host,path,options)=>worker.fetch(new Request(host+path,options),{});
let checked=0;
const bodies=new Map();
const allowedUrls=new Set(ledger.products.map(p=>p.checkoutUrl).filter(Boolean));
for(const host of [origin,preview]){
 for(const path of ["/",...visible.map(p=>"/guides/"+p.id+"/")]){
  const res=await request(host,path);
  assert.equal(res.status,200,path);
  assert.match(res.headers.get("content-type"),/text\/html/);
  assert.ok(res.headers.get("x-hgd-release"));
  assert.equal(Boolean(res.headers.get("x-robots-tag")),host===preview);
  const body=await res.text();
  bodies.set(host+path,body);
  for(const m of body.matchAll(/<a\b[^>]*href="(https:\/\/buy\.stripe\.com[^"]*)"/gi))assert.ok(allowedUrls.has(m[1]),"Unlisted checkout link: "+m[1]);
  assert.doesNotMatch(body,/QA fixture: Cable organizer/);
  if(path!=="/")assert.match(body,/id="purchase-panel"/);
  else {
   assert.match(body,/<body class="simple-shop">/);
   assert.match(body, /Availability varies by product\./);
   assert.doesNotMatch(body, /Ordering is temporarily paused while supplier availability is checked/);
   assert.equal([...body.matchAll(/<article class="product" id="([^"]+)"/g)].length,visible.length);
   assert.match(body,/id="simple-search"/);
   assert.match(body,/id="simple-sort"/);
   assert.match(body,/id="simple-count"/);
   assert.ok(body.indexOf('id="featured"')<body.indexOf('id="products"'),"Editorial picks precede catalog");
   for(const asset of ["house-hero","after-dark","kitchen-edit","slow-evening"])assert.ok(body.includes("/art/editorial/"+asset+".webp"),asset+" referenced by homepage");
   assert.doesNotMatch(body,/<section class="world-house"/);
   assert.doesNotMatch(body,/id="wh-tray"/);
  }
  checked++;
 }
 const sitemap=await request(host,"/sitemap.xml");
 assert.equal(sitemap.status,200);
 assert.equal((await sitemap.text()).match(/<loc>/g).length,visible.length+1);
 const robots=await request(host,"/robots.txt");
 assert.match(await robots.text(),host===preview?/Disallow: \//:/Allow: \//);
 assert.equal((await request(host,"/guides/qa-cable-organizer/")).status,404);
 for(const p of privateIds)assert.equal((await request(host,"/guides/"+p.id+"/")).status,404);
}
for(const path of ["/art/house-arrival-v1.jpg","/art/house-arrival-small-v1.jpg","/art/editorial/house-hero.webp","/art/editorial/after-dark.webp","/art/editorial/kitchen-edit.webp","/art/editorial/slow-evening.webp","/art/room-light-v1.jpg","/art/room-prep-v1.jpg","/art/room-sink-v1.jpg","/art/room-rest-v1.jpg","/art/room-order-v1.jpg","/art/fonts/dm-sans-latin-v17.woff2","/art/fonts/instrument-serif-latin-v5.woff2"]){
 const res=await request(origin,path);
 assert.equal(res.status,200,path);
 const bytes=new Uint8Array(await res.arrayBuffer());
 assert.ok(bytes.length>100,path);
 if(path.endsWith(".jpg"))assert.deepEqual([...bytes.slice(0,2)],[255,216]);
 else if(path.endsWith(".webp")){assert.match(res.headers.get("content-type"),/image\/webp/);assert.equal(String.fromCharCode(...bytes.slice(0,4)),"RIFF");assert.equal(String.fromCharCode(...bytes.slice(8,12)),"WEBP");}
 else assert.equal(String.fromCharCode(...bytes.slice(0,4)),"wOF2");
 checked++;
}
const saleApprovedIds=["sunset-lamp","spinscrub-pro","drydeck-faucet-mat","sinkcaddy-pro",...ledger.products.filter(p=>p.status==="approved").map(p=>p.id)];
const homeBody=bodies.get(origin+"/");
const projectorCard=homeBody.match(/<article class="product" id="galaxy-projector"[\s\S]*?<\/article>/)?.[0];
const projectorPage=bodies.get(origin+"/guides/galaxy-projector/");
assert.match(projectorCard, /\$14\.99<\/p><p class="small"><strong>Remote not included\./);
assert.match(projectorPage, /class="pdp-price-note"><strong>Remote not included\./);
assert.match(projectorPage, /id="purchase-panel"[\s\S]*?Remote not included\.[\s\S]*?Buy securely/);
for(const html of [projectorCard,projectorPage]){
 assert.doesNotMatch(html,/S4dee4c1623b3449899e1c799df730a17F|S089acc40853a4c56b4236194a3736d5f3|USB power · remote<\//);
}

for(const id of saleApprovedIds){const p=ledger.products.find(x=>x.id===id);assert.ok(homeBody.includes('href="'+p.checkoutUrl+'"'),"Homepage buy link missing: "+id);assert.ok(bodies.get(origin+"/guides/"+id+"/").includes('href="'+p.checkoutUrl+'"'),"Guide buy link missing: "+id);}
for(const p of visible.filter(p=>!saleApprovedIds.includes(p.id)))assert.ok(!bodies.get(origin+"/guides/"+p.id+"/").includes('href="'+p.checkoutUrl+'"'),"Buy link must stay off: "+p.id);
assert.equal((await request(origin,"/api/cart/preview-quote",{method:"POST"})).status,404);
assert.equal((await request(origin,"/api/cart/test-checkout",{method:"POST"})).status,404);
console.log("Worker response smoke checks passed:",checked,"HTML/asset responses plus sitemap, robots, QA and payment isolation.");
