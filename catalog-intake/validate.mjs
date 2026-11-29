import {readFileSync} from "node:fs";
const file=process.argv[2]||new URL("./products.json",import.meta.url);
const {schemaVersion,currency,products}=JSON.parse(readFileSync(file,"utf8"));
const errors=[],report=[],ids=new Set(),variants=new Set();
if(schemaVersion!==1||currency!=="USD"||!Array.isArray(products))throw Error("Invalid intake document");
const rooms=new Set(["lighting","kitchen","cleaning","bedroom","entryway"]);
const int=x=>Number.isSafeInteger(x)&&x>=0;
const str=x=>typeof x==="string"&&x.trim().length>0;
const https=x=>{try{return new URL(x).protocol==="https:"}catch{return false}};
const fresh=x=>{const t=Date.parse(x);return Number.isFinite(t)&&Date.now()>=t&&Date.now()-t<=7*86400000};
for(const p of products){
 const bad=m=>errors.push(p.id+": "+m);
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id)||ids.has(p.id))bad("invalid or duplicate ID");ids.add(p.id);
 if(!str(p.name)||!rooms.has(p.room)||!int(p.retailCents)||p.retailCents===0)bad("invalid product identity or price");
 if(!["candidate","review","approved","paused","archived"].includes(p.status))bad("invalid status");
 if(p.checkoutUrl!==null&&(!https(p.checkoutUrl)||new URL(p.checkoutUrl).origin!=="https://buy.stripe.com"))bad("invalid checkout destination");
 const s=p.supplier,e=p.evidence||{},blockers=[];
 if(!s||!str(s.listingId)||!https(s.url)||!str(s.seller)||!str(s.variant)||s.variantPinned!==true)blockers.push("exact supplier variant");
 if(s?.variantPinned){const key=s.url+"|"+s.variant;if(variants.has(key))bad("duplicate supplier variant");variants.add(key)}
 if(!s?.photos?.length||s.photos.some(x=>!https(x.url)||!str(x.alt)))blockers.push("supplier photography");
 if(e.stock!=="in_stock")blockers.push("stock");
 const costs=["unitCostCents","shippingCents","dutiesCents","feeCents","returnsReserveCents"];
 const complete=costs.every(k=>int(e[k]));
 const contribution=complete?p.retailCents-costs.reduce((a,k)=>a+e[k],0):null;
 if(contribution===null||contribution<=0)blockers.push("positive contribution after all costs");
 if(!int(e.shippingMinDays)||!int(e.shippingMaxDays)||e.shippingMinDays>e.shippingMaxDays)blockers.push("delivery window");
 if(e.rights!=="confirmed")blockers.push("merchandise rights");
 if(e.fulfillment!=="confirmed")blockers.push("fulfillment process");
 if(!fresh(e.verifiedAt)||!Array.isArray(e.sourceRefs)||!e.sourceRefs.length||e.sourceRefs.some(x=>!https(x)))blockers.push("fresh evidence references");
 const pay=e.payment;
 if(!fresh(e.paymentPageCheckedAt)||!p.checkoutUrl||!pay||pay.url!==p.checkoutUrl||pay.active!==true||pay.liveMode!==true||pay.productId!==p.id||pay.amountCents!==p.retailCents||pay.currency!=="USD"||!str(pay.merchant)||!https(pay.sourceRef))blockers.push("payment page verification");
 if(p.status==="approved"&&(blockers.length||!str(p.approval?.reviewer)||!fresh(p.approval?.at)))bad("sale approval incomplete: "+blockers.join(", "));
 report.push({id:p.id,status:p.status,contributionCents:contribution,blockers});
}
console.log(JSON.stringify({count:products.length,approved:products.filter(p=>p.status==="approved").length,errors,report},null,2));
if(errors.length)process.exitCode=1;
