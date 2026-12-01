import assert from "node:assert/strict";
import {createServer} from "node:http";
import {mkdir} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {chromium} from "playwright";
const {default:worker}=await import(pathToFileURL(resolve(process.argv[2])).href);
const server=createServer(async(req,res)=>{try{const r=await worker.fetch(new Request("https://homegadgetdeals.com"+req.url,{method:req.method}));res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch(e){res.writeHead(500);res.end(String(e))}});
await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const out=process.env.HGD_SCREENSHOT_DIR;if(out)await mkdir(out,{recursive:true});
let browser;
try{browser=await chromium.launch({headless:true});for(const width of [320,390,768,1440]){
 const p=await browser.newPage({viewport:{width,height:900}});const errors=[];p.on("pageerror",e=>errors.push(e.message));await p.goto(base+"/");await p.evaluate(()=>document.fonts.ready);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow "+width);
 assert.equal(await p.locator(".room-card").count(),3);
 for(const im of await p.locator(".hero-art img,.room-card img").all()){await im.scrollIntoViewIfNeeded();await im.evaluate(e=>e.decode());assert.ok(await im.evaluate(e=>e.naturalWidth>=480))}
 assert.ok(await p.evaluate(()=>document.fonts.check('16px "DM Sans"')&&document.fonts.check('16px "Instrument Serif"')));
 for(const a of await p.locator(".nav a,.enter,.closing a").all()){const box=await a.boundingBox();assert.ok(box&&box.height>=44,"touch target "+width)}
 assert.equal(await p.locator(".room-card").first().getAttribute("href"),"https://shop.homegadgetdeals.com/#world-light");
 assert.deepEqual(errors,[]);await p.evaluate(()=>window.scrollTo(0,0));if(out)await p.screenshot({path:resolve(out,"apex-"+width+".png"),fullPage:true,animations:"disabled"});await p.close();console.log("Apex browser checks passed:",width)
}}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
