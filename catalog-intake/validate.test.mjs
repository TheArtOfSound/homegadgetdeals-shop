import {test} from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
const cli=fileURLToPath(new URL("./validate.mjs",import.meta.url));
const now=new Date().toISOString();
const fixture=()=>({schemaVersion:1,currency:"USD",products:[{
 id:"example-lamp",name:"Synthetic test lamp",room:"lighting",retailCents:1699,status:"approved",checkoutUrl:"https://buy.stripe.com/example",
 supplier:{listingId:"test",url:"https://example.com/item",seller:"Test seller",variant:"blue",variantPinned:true,photos:[{url:"https://example.com/photo.jpg",alt:"Test photo"}]},
 evidence:{stock:"in_stock",unitCostCents:500,shippingCents:200,dutiesCents:0,feeCents:80,returnsReserveCents:100,shippingMinDays:3,shippingMaxDays:7,rights:"confirmed",fulfillment:"confirmed",verifiedAt:now,sourceRefs:["https://example.com/evidence"],paymentPageCheckedAt:now,payment:{url:"https://buy.stripe.com/example",active:true,liveMode:true,productId:"example-lamp",amountCents:1699,currency:"USD",merchant:"Test merchant",sourceRef:"https://example.com/payment-evidence"}},
 approval:{reviewer:"Test reviewer",at:now}
}]});
function run(doc){
 const dir=mkdtempSync(join(tmpdir(),"hgd-intake-"));
 try{
  const file=join(dir,"candidate.json");writeFileSync(file,JSON.stringify(doc));
  const result=spawnSync(process.execPath,[cli,file],{encoding:"utf8"});
  assert.ifError(result.error);
  return {status:result.status,report:JSON.parse(result.stdout)};
 }finally{rmSync(dir,{recursive:true,force:true})}
}
test("complete synthetic approval passes",()=>{const r=run(fixture());assert.equal(r.status,0);assert.equal(r.report.approved,1)});
const cases=[
 ["timestamp alone",p=>delete p.evidence.payment],
 ["wrong URL",p=>p.evidence.payment.url="https://buy.stripe.com/other"],
 ["wrong product",p=>p.evidence.payment.productId="other"],
 ["wrong amount",p=>p.evidence.payment.amountCents=1],
 ["wrong currency",p=>p.evidence.payment.currency="EUR"],
 ["inactive",p=>p.evidence.payment.active=false],
 ["test mode",p=>p.evidence.payment.liveMode=false],
 ["missing merchant",p=>p.evidence.payment.merchant=""],
 ["missing evidence source",p=>delete p.evidence.payment.sourceRef],
 ["stale payment evidence",p=>p.evidence.paymentPageCheckedAt="2000-01-01"]
];
for(const [label,mutate] of cases)test("rejects approval: "+label,()=>{const d=fixture();mutate(d.products[0]);const r=run(d);assert.equal(r.status,1);assert.ok(r.report.errors.some(x=>x.includes("payment page verification")))});
test("incomplete candidate is retained without approval",()=>{const d=fixture();d.products[0].status="candidate";delete d.products[0].evidence.payment;const r=run(d);assert.equal(r.status,0);assert.equal(r.report.approved,0);assert.ok(r.report.report[0].blockers.includes("payment page verification"))});
test("seed ledger approvals are evidence-complete only",()=>{const r=spawnSync(process.execPath,[cli],{encoding:"utf8"});assert.equal(r.status,0,r.stderr);const report=JSON.parse(r.stdout);assert.equal(report.approved,18);assert.ok(report.report.filter(x=>x.status==='approved').every(x=>x.blockers.length===0));assert.ok(report.count>=13);assert.ok(report.report.filter(x=>x.status==='candidate').length>=13)});
