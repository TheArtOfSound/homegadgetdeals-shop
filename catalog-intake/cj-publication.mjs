// Strict public listing projection. Supplier discovery records alone are NEVER eligible.
// All costs are integer USD cents; the proposed margin is a business rule, not a CJ quote.
const whole=x=>Number.isSafeInteger(x)&&x>=0;
const text=x=>typeof x==="string"&&x.trim()!==""&&!/[\x00-\x1f<>]/.test(x);
const identifier=x=>typeof x==="string"&&/^(?:\d{16,22}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i.test(x);
const roomNames={kitchen:"Kitchen",cleaning:"Cleaning",lighting:"Lighting",entryway:"Organization",bedroom:"Comfort"};
const fresh=(x,now,ttl)=>Number.isFinite(Date.parse(x))&&Date.parse(x)<=now&&now-Date.parse(x)<=ttl;
const photo=x=>{try{const u=new URL(x);return u.protocol==="https:"&&!u.username&&!u.password&&!u.port&&["cf.cjdropshipping.com","cc-west-usa.oss-accelerate.aliyuncs.com"].includes(u.hostname)&&/\.(?:jpg|jpeg|png|webp)$/i.test(u.pathname)?u.href:null}catch{return null}};
export function priceVerifiedCosts(costs,{marginBps=3500,minContributionCents=400}={}){
 const fixed=["unitCostCents","shippingCents","dutiesCents","fixedPaymentFeeCents","returnsReserveCents"].map(k=>costs?.[k]);
 const rate=costs?.paymentFeeBps;
 if(!fixed.every(whole)||fixed[0]<=0||!whole(rate)||rate>=10000||!whole(marginBps)||marginBps+rate>=10000||!whole(minContributionCents))return null;
 const base=fixed.reduce((n,x)=>n+x,0);
 const minimum=Math.max(Math.ceil(base*10000/(10000-rate-marginBps)),Math.ceil((base+minContributionCents)*10000/(10000-rate)));
 let retail=Math.ceil((minimum+1)/100)*100-1;
 let contribution=retail-base-Math.ceil(retail*rate/10000);
 while(contribution<minContributionCents||contribution*10000<retail*marginBps){retail+=100;contribution=retail-base-Math.ceil(retail*rate/10000);}
 if(!Number.isSafeInteger(retail)||retail>100000)return null;
 return {retailCents:retail,contributionCents:contribution};
}
export function projectVerifiedListing(record,now=Date.now()){
 const p=record?.product,e=record?.evidence;
 if(!p||!e||record.state!=="reviewed"||p.provider!=="CJdropshipping"||!identifier(p.productId)||!identifier(p.variantId)||!text(p.sku)||!text(p.name)||p.name.length>160||!text(p.description)||p.description.length>500||!text(p.variantName)||p.variantName.length>120||!Object.hasOwn(roomNames,p.room))return null;
 const image=photo(p.image);
 if(!image||e.imageVariantId!==p.variantId||e.photoRights!=="confirmed"||e.productSafety!=="confirmed"||e.fulfillment!=="confirmed"||e.stockCountry!=="US"||e.stockVariantId!==p.variantId||!whole(e.stockQuantity)||e.stockQuantity<1||e.shippingVariantId!==p.variantId||!whole(e.shippingMinDays)||!whole(e.shippingMaxDays)||e.shippingMinDays<1||e.shippingMaxDays>21||e.shippingMaxDays<e.shippingMinDays||!fresh(e.verifiedAt,now,86400000)||!text(e.reviewReference))return null;
 const priced=priceVerifiedCosts(e.costs);
 if(!priced)return null;
 return {id:"cj-"+p.productId.toLowerCase(),name:p.name.trim(),description:p.description.trim(),variant:p.variantName.trim(),room:roomNames[p.room],image,retailCents:priced.retailCents,currency:"USD",availability:"preview_only",orderStatus:"paused",verifiedAt:e.verifiedAt};
}
export function publicListings(records,now=Date.now()){
 const unique=new Map();
 for(const r of records){const p=projectVerifiedListing(r,now);if(p&&!unique.has(p.id))unique.set(p.id,p);}
 return [...unique.values()].slice(0,500);
}
