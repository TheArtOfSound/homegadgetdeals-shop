import { discoverViaService } from "./cj-service-discovery.mjs";

// Scheduled-only consumer. No public discovery route, order placement or payments.
// One claimed run per UTC day; an interrupted run does not automatically retry.
export async function syncCatalog(env,scheduledTime=Date.now()){
 const day=new Date(scheduledTime).toISOString().slice(0,10), startedAt=new Date().toISOString();
 const claimed=await env.CATALOG_DB.prepare("INSERT OR IGNORE INTO supplier_sync_runs(day,started_at,status) VALUES(?,?,'running')").bind(day,startedAt).run();
 if(claimed.meta?.changes!==1)return {status:"already_claimed",day};
 try{
  const result=await discoverViaService(env.HOME_CATALOG,{limit:500,pointBudget:600,pageSize:100,pages:1});
  const unavailable=["supplier_unavailable","service_unavailable"].includes(result.stopReason);
  const status=unavailable?(result.count?"partial":"failed"):"complete";
  await env.CATALOG_DB.prepare("UPDATE supplier_sync_runs SET finished_at=?,status=?,candidate_count=?,estimated_points=?,stop_reason=?,result_json=? WHERE day=? AND status='running'").bind(new Date().toISOString(),status,result.count,result.estimatedPointsConsumed,result.stopReason,JSON.stringify(result),day).run();
  return {day,status,count:result.count,stopReason:result.stopReason};
 }catch{
  await env.CATALOG_DB.prepare("UPDATE supplier_sync_runs SET finished_at=?,status='failed',stop_reason='sync_failed' WHERE day=? AND status='running'").bind(new Date().toISOString(),day).run();
  return {day,status:"failed"};
 }
}
export default {
 async scheduled(controller,env,ctx){ctx.waitUntil(syncCatalog(env,controller.scheduledTime));},
 async fetch(){return new Response("Not found",{status:404});}
};
