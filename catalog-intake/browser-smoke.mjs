import assert from "node:assert/strict";
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const {default:worker}=await import(pathToFileURL(resolve(process.argv[2])).href);
const host="127.0.0.1";
const server=createServer(async(req,res)=>{
 try{
  const r=await worker.fetch(new Request("https://shop.homegadgetdeals.com"+req.url,{method:req.method==="HEAD"?"HEAD":"GET"}),{});
  res.writeHead(r.status,Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
 }catch(e){res.writeHead(500);res.end(String(e))}
});
await new Promise(r=>server.listen(0,host,r));
const base="http://"+host+":"+server.address().port;
const screenshotDir=process.env.HGD_SCREENSHOT_DIR;
if(screenshotDir)await mkdir(screenshotDir,{recursive:true});
let browser;
try{
 browser=await chromium.launch({headless:true});
 for(const width of [320,390,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  await page.route("https://ae-pic-a1.aliexpress-media.com/**",route=>route.abort());
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto(base+"/");
  assert.equal(await page.evaluate(()=>getComputedStyle(document.body).getPropertyValue("--eh-porcelain").trim()),"#faf6ef","shared material system");
  for(const sel of ["#simple-search","#simple-sort",'[data-filter="all"]']){
   const bounds=await page.locator(sel).boundingBox();assert.ok(bounds&&bounds.height>=44,"usable control target: "+sel+" at "+width);
  }
  const cards=page.locator("article.product:not([hidden])");
  const count=()=>cards.count();
  const total=await page.locator("article.product").count();
  const kitchenTotal=await page.locator('article.product[data-category="kitchen"]').count();
  assert.ok(total>=13);
  assert.equal(await count(),total);
  assert.equal(await page.locator(".world-house").count(),0);
  assert.equal(await page.locator(".house-art svg").count(),0,"No decorative vector masthead");
  const editorial=page.locator(".house-art img,.house-room img");
  assert.equal(await editorial.count(),4);
  for(const image of await editorial.all()){
   await image.scrollIntoViewIfNeeded();
   await image.evaluate(img=>img.decode());
   assert.ok(await image.evaluate(img=>img.naturalWidth>=480),"Editorial image resolution");
  }
  if(screenshotDir){await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(screenshotDir,"shop-"+width+".png"),fullPage:false,animations:"disabled"});}
  assert.equal(await page.locator(".room-count").count(),3);
  assert.equal(await page.locator(".feature-all").evaluate(e=>getComputedStyle(e).backgroundColor),"rgba(0, 0, 0, 0)");
  await page.locator('[data-room-filter="kitchen"]').click();
  assert.equal(await page.locator("#hgd-active-category").innerText(),"Kitchen");
  assert.ok(await page.locator("#hgd-clear-selection").isVisible());
  await page.locator("#simple-search").fill("sinkcaddy");
  assert.ok((await page.locator("#hgd-active-search").innerText()).includes("sinkcaddy"));
  await page.locator("#hgd-clear-selection").click();
  assert.equal(await count(),total);
  await page.locator('[data-room-filter="kitchen"]').click();
  assert.equal(await count(),kitchenTotal);
  assert.equal(await page.locator('[data-filter="kitchen"]').getAttribute("aria-pressed"),"true");
  await page.locator('[data-filter="all"]').click();
  assert.equal(await count(),total);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"horizontal overflow at "+width);
  await page.locator('[data-filter="kitchen"]').click();
  assert.equal(await count(),kitchenTotal);
  assert.ok(await cards.evaluateAll(a=>a.every(c=>c.dataset.category==="kitchen")));
  await page.locator('[data-filter="all"]').click();
  await page.locator("#simple-search").fill("sinkcaddy");
  assert.ok(await count()>=1);
  assert.ok(await cards.evaluateAll(a=>a.some(c=>c.id==="sinkcaddy-pro")));
  await page.locator("#simple-search").fill("zzzz-no-match");
  assert.equal(await count(),0);
  assert.ok(await page.locator("#simple-empty").isVisible());
  await page.locator("#simple-reset").click();
  assert.equal(await count(),total);
  await page.locator("#sinkcaddy-pro").scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector("#sinkcaddy-pro .supplier-photo")?.classList.contains("photo-failed"));
  assert.equal(await page.locator("#sinkcaddy-pro .supplier-photo img").isVisible(),false);
  await page.locator("#simple-sort").selectOption("low");
  const prices=await cards.evaluateAll(a=>a.map(c=>Number(c.dataset.price)));
  assert.deepEqual(prices,[...prices].sort((a,b)=>a-b));
  await page.locator("#simple-sort").selectOption("high");
  assert.deepEqual(await cards.evaluateAll(a=>a.map(c=>Number(c.dataset.price))),[...prices].sort((a,b)=>b-a));
  await page.locator("#simple-sort").selectOption("featured");
  assert.equal(await cards.first().getAttribute("id"),"sinkcaddy-pro");
  const save=page.locator("#sinkcaddy-pro .eh-card-save");
  await save.click();
  assert.equal(await save.getAttribute("aria-pressed"),"true");
  await page.locator("#eh-saved-filter").click();
  assert.equal(await count(),1);
  assert.equal(await cards.first().getAttribute("id"),"sinkcaddy-pro");
  await page.reload();
  assert.equal(await save.getAttribute("aria-pressed"),"true");
  const link=page.locator("#sinkcaddy-pro .product-detail-link");
  await link.click();
  assert.match(page.url(),/\/guides\/sinkcaddy-pro\/$/);
  assert.ok(await page.locator("#purchase-panel").isVisible());
  assert.equal(await page.locator("#pdp-save").getAttribute("aria-pressed"),"true");
  assert.equal(await page.locator(".eh-story-grid #product-fit").count(),1);
  assert.equal(await page.locator(".eh-product-status").getAttribute("data-order-state"),"available","Approved SinkCaddy is available");
  assert.ok((await page.locator(".pdp-crumb a").nth(1).getAttribute("href")).startsWith("/#world-"));
  await page.waitForSelector(".pdp-thumb.thumb-unavailable",{state:"attached"});
  assert.equal(await page.locator(".pdp-thumb.thumb-unavailable img:visible").count(),0);
  await page.waitForSelector(".pdp-alt-media.alt-unavailable",{state:"attached"});
  assert.equal(await page.locator(".pdp-alt-media.alt-unavailable img:visible").count(),0);
  assert.equal(await page.locator("body.house-product").count(),1);
  assert.equal(await page.evaluate(()=>getComputedStyle(document.body).getPropertyValue("--eh-porcelain").trim()),"#faf6ef","same product-page system");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"product detail overflow at "+width);
  assert.ok(await page.locator('#purchase-panel a[href^="https://buy.stripe.com/"]').count()>0,"Approved SinkCaddy has checkout");
  await page.goto(base+"/guides/glowbar-motion-light/");
  assert.equal(await page.locator(".eh-product-status").getAttribute("data-order-state"),"paused","Paused GlowBar remains marked paused");
  assert.equal(await page.locator('a[href^="https://buy.stripe.com/"]').count(),0,"No checkout link for a paused product");
  if(screenshotDir)await page.screenshot({path:resolve(screenshotDir,"product-"+width+".png"),fullPage:false,animations:"disabled"});
  assert.deepEqual(errors,[],"browser errors at "+width);
  await page.close();
  console.log("Browser checks passed:",width);
 }
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
