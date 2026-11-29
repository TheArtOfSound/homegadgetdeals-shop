import {test} from "node:test";
import assert from "node:assert/strict";
import {normalizePage,rankAndDeduplicate} from "./cj-discovery.mjs";
const make=i=>({id:String(i),nameEn:"Test item "+i,sku:"TEST"+i,sellPrice:"2.50",listedNum:i,bigImage:"https://cf.cjdropshipping.com/test.jpg",warehouseInventoryNum:3,totalVerifiedInventory:2,authorityStatus:"1"});
test("normalize and rank 600 mocked supplier records, never authorize sale",()=>{
 const rows=Array.from({length:12},(_,j)=>normalizePage({code:200,result:true,data:{content:[{productList:Array.from({length:50},(_,i)=>make(j*50+i))}]}},["kitchen","test"],"2026-11-29")).flat();
 const ranked=rankAndDeduplicate([...rows,rows[0]],500);
 assert.equal(ranked.length,500);assert.equal(ranked[0].merchantListingCount,599);
 assert.equal(new Set(ranked.map(x=>x.productId)).size,500);
 assert.ok(ranked.every(x=>x.advertisedUnitCostCents===250&&!x.saleApproved&&!x.checkoutUrl&&x.photoRights===null&&x.searchVolume===null));
});
test("invalid API envelopes fail closed",()=>assert.throws(()=>normalizePage({result:false},["kitchen","test"],"2026-11-29")));
