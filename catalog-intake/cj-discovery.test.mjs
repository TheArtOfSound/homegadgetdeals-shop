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

test("API key exchange sends credential only to official CJ endpoint and returns token",async()=>{
 const {authenticate}=await import("./cj-discovery.mjs");
 const token=await authenticate("mock-key",async(url,options)=>{
  assert.equal(url,"https://developers.cjdropshipping.com/api2.0/v1/authentication/getAccessToken");assert.equal(options.method,"POST");assert.equal(options.redirect,"error");assert.deepEqual(JSON.parse(options.body),{apiKey:"mock-key"});
  return {ok:true,json:async()=>({code:200,result:true,data:{accessToken:"mock-token"}})};
 });
 assert.equal(token,"mock-token");
 await assert.rejects(()=>authenticate("",async()=>{throw Error("should not fetch")}),/not provisioned/);
 await assert.rejects(()=>authenticate("mock-key",async()=>({ok:true,json:async()=>({code:123,result:false,message:"mock-key"})})),e=>!e.message.includes("mock-key"));
});
