import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {expandCatalog} from "./expand.mjs";
import {compileCatalog} from "./compile.mjs";
import {integrateCatalog} from "./runtime.mjs";
const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");
const worker=read("../pages-release.mjs"),html=read("../index.html"),ledger=JSON.parse(read("./products.json"));
const now=Date.parse("2026-11-29T00:00:00Z");
function fixture(i){return {id:"test-expansion-"+i,name:"Synthetic internal test "+i,room:"entryway",retailCents:1099,checkoutUrl:null,status:"review",supplier:{listingId:String(9000000000000+i),url:"https://www.aliexpress.com/item/"+(9000000000000+i)+".html",seller:"TEST ONLY",variant:"Test",variantPinned:true,photos:[{url:"https://ae-pic-a1.aliexpress-media.com/kf/TEST-"+i+".jpg",alt:"Synthetic test only"}]},evidence:{rights:"confirmed",verifiedAt:"2026-11-28",sourceRefs:["https://example.invalid/test"]},publication:{state:"reviewed",reviewer:"Synthetic test",at:"2026-11-28"},presentation:{category:"Test",use:"Test",fit:"Test",limit:"Test",spec:"Test",intro:"Test",title:"Test",different:"Test",related:"doorpocket-organizer",fieldNotes:["Test","Test","Test"],sections:[["Test","Test"],["Test","Test"],["Test","Test"]]}}}
const baseLedger={...ledger,products:ledger.products.map(p=>{const q={...p};delete q.publication;return q})};
const withItems=(...items)=>({...baseLedger,products:[...baseLedger.products,...items]});
test("baseline source unchanged with no reviewed additions",()=>{const x=expandCatalog(worker,html,baseLedger,now);assert.equal(x.worker,worker);assert.equal(x.html,html)});
test("drafts stay private",()=>{const p=fixture(1);delete p.publication;const x=expandCatalog(worker,html,withItems(p),now);assert.equal(x.html,html);assert.equal(x.worker,worker)});
test("fail closed on missing rights, stale evidence, duplicate variant and invalid photo host",()=>{
 for(const edit of [p=>p.evidence.rights=null,p=>p.evidence.verifiedAt="2020-01-01",p=>p.supplier.photos[0].url="https://example.invalid/p.jpg"]){const p=fixture(1);edit(p);assert.throws(()=>expandCatalog(worker,html,withItems(p),now))}
 const p=fixture(1),q=fixture(2);q.supplier=p.supplier;assert.throws(()=>expandCatalog(worker,html,withItems(p,q),now),/Duplicate supplier variant/);
});
test("500-item synthetic catalog compiles and renders without live checkout",()=>{
 const count=500-[...html.matchAll(/<article class="product" id="([^"]+)"/g)].length;
 const d=withItems(...Array.from({length:count},(_,i)=>fixture(i)));
 const x=expandCatalog(worker,html,d,now);
 const report={count:d.products.length,approved:0,errors:[],report:d.products.map(p=>({id:p.id,status:p.status,blockers:[]}))};
 const c=compileCatalog(d,report,x.worker,x.html);
 assert.equal(c.publicCatalog.products.length,500);assert.equal(c.publicCatalog.sitemap.length,501);
 const source=integrateCatalog(x.worker,c.publicCatalog).replace('"__HGD_CATALOG_HTML__"',()=>JSON.stringify(x.html)).replace('"__HGD_EDITORIAL_ASSETS__"',"{}").replace('"__HGD_RELEASE_SHA__"','"qa"').replace("export default {","const app = {");
 const rendered=new Function(source+"\nreturn {home:storefrontHtml,page:guide(guides.at(-1)),eligible:checkoutLink(productsById[guides.at(-1).slug])};")();
 assert.ok(rendered.home.includes('id="test-expansion-'+(count-1)+'"'));assert.ok(rendered.page.includes("Synthetic internal test "+(count-1)));assert.equal(rendered.eligible,"");
});

function cjFixture(){
 const p=fixture(81);p.supplier={provider:"CJdropshipping",listingId:"1234567890123456789",url:"https://www.cjdropshipping.com/product/synthetic-fixture-p-1234567890123456789.html",sku:"CJTEST000001AZ",seller:"Synthetic CJ fixture",variant:"Synthetic white",variantPinned:true,photos:[{url:"https://cf.cjdropshipping.com/test-fixture.jpg",alt:"Synthetic test only"}]};return p;
}
test("reviewed CJ SKU compiles and renders with approved photo and no checkout",()=>{
 const p=cjFixture(),d=withItems(p),x=expandCatalog(worker,html,d,now);
 const report={count:d.products.length,approved:0,errors:[],report:d.products.map(p=>({id:p.id,status:p.status,blockers:[]}))};
 const c=compileCatalog(d,report,x.worker,x.html);
 const source=integrateCatalog(x.worker,c.publicCatalog).replace('"__HGD_CATALOG_HTML__"',()=>JSON.stringify(x.html)).replace('"__HGD_EDITORIAL_ASSETS__"',"{}").replace('"__HGD_RELEASE_SHA__"','"qa"').replace("export default {","const app = {");
 const rendered=new Function(source+"\nreturn {home:storefrontHtml,page:guide(guides.at(-1)),eligible:checkoutLink(productsById[guides.at(-1).slug])};")();
 assert.ok(rendered.home.includes(p.supplier.photos[0].url));assert.ok(rendered.page.includes(p.supplier.photos[0].url));assert.equal(rendered.eligible,"");
});
test("CJ supplier evidence rejects wrong listing identity, absent SKU, off-domain and active photo URLs",()=>{
 for(const edit of [p=>delete p.supplier.sku,p=>p.supplier.url=p.supplier.url.replace("1234567890123456789","9999999999999999999"),p=>p.supplier.photos[0].url="https://cf.cjdropshipping.com.evil.invalid/photo.jpg",p=>p.supplier.photos[0].url="https://cf.cjdropshipping.com/photo.svg",p=>p.evidence.rights=null]){
  const p=cjFixture();edit(p);assert.throws(()=>expandCatalog(worker,html,withItems(p),now));
 }
});
