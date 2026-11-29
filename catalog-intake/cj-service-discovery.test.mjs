import {test} from "node:test";
import assert from "node:assert/strict";
import {discoverViaService} from "./cj-service-discovery.mjs";
const row=i=>({productId:String(1000000000000000000n+BigInt(i)),name:"Kitchen item "+i,requestedWarehouseCountry:"US",reportedVerifiedInventory:10,merchantListings:i,advertisedUnitCostCents:199,image:"https://cf.cjdropshipping.com/item.jpg"});
test("500 distinct candidates from five calls",async()=>{
 const r=await discoverViaService({searchPage:async(i,p,n)=>({ok:true,products:Array.from({length:n},(_,j)=>row(i*100+j))})});
 assert.equal(r.count,500);assert.equal(r.estimatedPointsConsumed,250);assert.equal(r.stopReason,"target_reached");
 assert.ok(r.products.every(p=>p.saleApproved===false&&p.checkoutUrl===null&&p.stock===null));
});
test("deduplicate and stop on budget",async()=>{
 const r=await discoverViaService({searchPage:async()=>({ok:true,products:[row(1),row(1)]})},{pointBudget:100});
 assert.equal(r.count,1);assert.equal(r.estimatedPointsConsumed,100);assert.equal(r.stopReason,"point_budget");
});
test("supplier failure stops without fabricated records",async()=>{
 const r=await discoverViaService({searchPage:async()=>({ok:false,code:1600100})});
 assert.equal(r.count,0);assert.equal(r.stopReason,"supplier_unavailable");
});
