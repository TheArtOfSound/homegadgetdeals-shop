// Scheduled enrichment: private evidence, NOT sale approval.
// Reject risky and out-of-scope names before consuming supplier quota.
const reject=/\b(?:knife|knives|scimitar|butcher|slaughter|boning|pest|cockroach|gel|poison|pesticide|hunting|weapon|gun|hidden camera|spy|medical|steriliz\w*|baby|kids|children|car|vehicle|automobile|electrical drill)\b/i;
const suitable=/\b(?:organizer|holder|storage|rack|basket|hanger|caddy|drawer|cable|drain|brush|scrub|cloth|sponge|rolling pin|spoon|siliconecover|silicone cover|spray bottle|soup pot|lamp|light|fan|humidifier|diffuser)\b/i;
export function candidateSuitable(p){return typeof p?.name==="string"&&suitable.test(p.name)&&!reject.test(p.name);}
export async function verifyCandidate(service,p,zip="85225"){
 if(!candidateSuitable(p))return {status:"excluded",productId:p.productId};
 const r=await service.getVariants(p.productId);
 if(r?.ok!==true||!Array.isArray(r.products))return {status:"supplier_error",productId:p.productId,code:r?.code??null};
 const v=r.products.filter(x=>x.productId===p.productId&&typeof x.variantId==="string"&&typeof x.sku==="string"&&typeof x.image==="string"&&Number.isSafeInteger(x.unitCostCents)&&x.unitCostCents>0).sort((a,b)=>a.unitCostCents-b.unitCostCents||a.variantId.localeCompare(b.variantId))[0];
 if(!v)return {status:"no_exact_variant_photo",productId:p.productId};
 // Leave a gap between supplier RPCs; the shared account has a QPS limit.
 await new Promise(resolve=>setTimeout(resolve,2500));
 const q=await service.quoteVariant(p.productId,v.variantId,zip);
 if(q?.ok!==true)return {status:"supplier_error",productId:p.productId,code:q?.code??null};
 const usable=q.stock?.variantId===v.variantId&&q.stock?.productId===p.productId&&q.stock?.stockCountry==="US"&&q.stock?.stockQuantity>0&&Array.isArray(q.options)&&q.options.some(x=>x.variantId===v.variantId&&x.destinationZip===zip);
 return {status:usable?"quoted":"no_eligible_freight_or_stock",productId:p.productId,variant:v,stock:q.stock??null,freight:q.options??[],observedAt:q.observedAt??null,destinationZip:zip,photoRights:null,productSafety:null,fulfillment:null,saleApproved:false};
}
export async function enrichOne(env,scheduledTime=Date.now()){
 const slot=new Date(Math.floor(scheduledTime/600000)*600000).toISOString(),day=slot.slice(0,10);
 // Atomically reserve max 30 points per product (variant + stock + freight).
 const available=await env.CATALOG_DB.prepare("SELECT p.product_id,p.record_json FROM supplier_candidates_latest p WHERE NOT EXISTS(SELECT 1 FROM supplier_variant_checks v WHERE v.product_id=p.product_id AND (v.status!='supplier_error' OR COALESCE(json_extract(v.result_json,'$.code'),0)!=1600200 OR julianday(v.started_at)>julianday('now','-30 minutes'))) AND (SELECT count(*) FROM supplier_variant_checks v WHERE v.product_id=p.product_id AND v.day=strftime('%Y-%m-%d','now'))<2 AND json_extract(p.record_json,'$.supplierMainImage') IS NOT NULL ORDER BY json_extract(p.record_json,'$.merchantListingCount') DESC LIMIT 1000").all();
 const candidate=available.results.find(row=>{try{return candidateSuitable(JSON.parse(row.record_json))}catch{return false}});
 if(!candidate)return {status:"no_suitable_candidates"};
 const claim=await env.CATALOG_DB.prepare(
 "INSERT OR IGNORE INTO supplier_variant_checks(slot,day,product_id,status,started_at,reserved_points) SELECT ?,?,?,'running',?,30 WHERE NOT EXISTS(SELECT 1 FROM supplier_variant_checks WHERE day=? AND (status='running' OR (status='supplier_error' AND (COALESCE(json_extract(result_json,'$.code'),0)!=1600200 OR julianday(started_at)>julianday('now','-30 minutes'))))) AND NOT EXISTS(SELECT 1 FROM supplier_sync_batches WHERE day=? AND (status='running' OR (status='failed' AND (COALESCE(json_extract(result_json,'$.requests[0].code'),0)!=1600200 OR julianday(slot)>julianday(?,'-30 minutes'))))) AND (SELECT count(*) FROM supplier_variant_checks WHERE day=?)<30"
 ).bind(slot,day,candidate.product_id,new Date().toISOString(),day,day,slot,day).run();
 if(claim.meta?.changes!==1)return {status:"skipped"};
 try{
  const row=await env.CATALOG_DB.prepare("SELECT p.record_json FROM supplier_variant_checks v JOIN supplier_candidates_latest p ON p.product_id=v.product_id WHERE v.slot=?").bind(slot).first();
  if(!row)throw Error("Candidate gone");
  const result=await verifyCandidate(env.HOME_CATALOG,JSON.parse(row.record_json));
  await env.CATALOG_DB.prepare("UPDATE supplier_variant_checks SET status=?,finished_at=?,result_json=? WHERE slot=? AND status='running'").bind(result.status,new Date().toISOString(),JSON.stringify(result),slot).run();
  return {status:result.status};
 }catch{
  await env.CATALOG_DB.prepare("UPDATE supplier_variant_checks SET status='supplier_error',finished_at=? WHERE slot=? AND status='running'").bind(new Date().toISOString(),slot).run();
  return {status:"supplier_error"};
 }
}
