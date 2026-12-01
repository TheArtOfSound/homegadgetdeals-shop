import { discoverViaService } from "./cj-service-discovery.mjs";
import { enrichOne } from "./cj-enrichment.mjs";

// Scheduled only; one reserved 50-point query per 10-minute slot, up to 12/day.
// Fail closed after a failed or interrupted request. Existing once-daily runs
// suppress incremental requests for that day to avoid double spending.
export async function syncCatalog(env, scheduledTime=Date.now()){
 const slot=new Date(Math.floor(scheduledTime/600000)*600000).toISOString();
 const day=slot.slice(0,10), now=new Date().toISOString();
 const page=1+((Math.max(0,Math.floor((Date.parse(day+"T00:00:00Z")-Date.parse("2026-11-29T00:00:00Z"))/86400000)))%3);
 const claim=await env.CATALOG_DB.prepare(`INSERT OR IGNORE INTO supplier_sync_batches(slot,day,query_index,page,started_at,status)
 SELECT ?,?,(SELECT count(*) FROM supplier_sync_batches WHERE day=? AND status='complete'),?,?,'running'
 WHERE (SELECT count(*) FROM supplier_sync_batches WHERE day=?)<12
 AND NOT EXISTS(SELECT 1 FROM supplier_sync_batches WHERE day=? AND (status='running' OR (status='failed' AND (COALESCE(json_extract(result_json,'$.requests[0].code'),0)!=1600200 OR julianday(slot)>julianday(?,'-30 minutes')))))
 AND NOT EXISTS(SELECT 1 FROM supplier_variant_checks WHERE day=? AND (status='running' OR (status='supplier_error' AND julianday(slot)>julianday(?,'-30 minutes'))))
 AND NOT EXISTS(SELECT 1 FROM supplier_sync_runs WHERE day=?)`).bind(slot,day,day,page,now,day,day,slot,day,slot,day).run();
 if(claim.meta?.changes!==1)return {status:"skipped",day};
 const job=await env.CATALOG_DB.prepare("SELECT query_index,page FROM supplier_sync_batches WHERE slot=?").bind(slot).first();
 try{
  if(!job)throw Error("Missing reserved slot");
  const r=await discoverViaService(env.HOME_CATALOG,{limit:100,pointBudget:50,pageSize:100,pages:1,queryStart:job.query_index,queryCount:1,pageStart:job.page});
  const status=["supplier_unavailable","service_unavailable"].includes(r.stopReason)?"failed":"complete";
  await env.CATALOG_DB.prepare("UPDATE supplier_sync_batches SET finished_at=?,status=?,candidate_count=?,stop_reason=?,result_json=? WHERE slot=? AND status='running'").bind(new Date().toISOString(),status,r.count,r.stopReason,JSON.stringify(r),slot).run();
  return {status,day,count:r.count,queryIndex:job.query_index,page:job.page};
 }catch{
  await env.CATALOG_DB.prepare("UPDATE supplier_sync_batches SET finished_at=?,status='failed',stop_reason='sync_failed' WHERE slot=? AND status='running'").bind(new Date().toISOString(),slot).run();
  return {status:"failed",day};
 }
}
export default {
 async scheduled(controller,env,ctx){ctx.waitUntil((async()=>{// Drain the existing candidate backlog before spending points on more searches.
 // A skipped or failed claim must not fall through to another supplier request.
 const verification=await enrichOne(env,controller.scheduledTime);
 if(verification.status==="no_suitable_candidates")await syncCatalog(env,controller.scheduledTime);})());},
 async fetch(){return new Response("Not found",{status:404});}
};
