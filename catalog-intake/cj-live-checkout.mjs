// Live hosted Checkout contract, fail closed until merchant credential, tax and
// fulfillment are explicitly configured. Never accept client-provided prices.
import { projectVerifiedListing, priceVerifiedCosts } from "./cj-publication.mjs";
const validId=s=>typeof s==="string"&&/^cj-(?:\d{16,22}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/.test(s);
const validZip=s=>typeof s==="string"&&/^\d{5}$/.test(s);
const validRequest=s=>typeof s==="string"&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(s);
const nowIso=()=>new Date().toISOString();
export function liveConfig(env){
 if(env.HGD_LIVE_CHECKOUT!=="enabled"||env.HGD_LIVE_AUTOMATIC_TAX!=="enabled"||!env.HGD_LIVE_ORDERS_DB||!env.HGD_CATALOG_DB||!env.HOME_CATALOG||typeof env.HGD_STRIPE_LIVE_KEY!=="string"||!/^(?:sk|rk)_live_/.test(env.HGD_STRIPE_LIVE_KEY)||typeof env.HGD_LIVE_WEBHOOK_SECRET!=="string"||!env.HGD_LIVE_WEBHOOK_SECRET.startsWith("whsec_"))return null;
 return {key:env.HGD_STRIPE_LIVE_KEY,account:"acct_1TdqpyGz3eX0vCtE"};
}
export function checkoutQuote(record,quote,zip,now=Date.now()){
 const listing=projectVerifiedListing(record,now);
 if(!listing||!validZip(zip)||quote?.ok!==true||!quote.stock||quote.stock.productId!==record.product.productId||quote.stock.variantId!==record.product.variantId||quote.stock.stockCountry!=="US"||quote.stock.stockQuantity<1||!Number.isSafeInteger(quote.stock.unitCostCents)||quote.stock.unitCostCents<=0||!Array.isArray(quote.options)||!Number.isFinite(Date.parse(quote.observedAt))||Math.abs(now-Date.parse(quote.observedAt))>300000)return null;
 const opt=quote.options.find(x=>x.variantId===record.product.variantId&&x.destinationZip===zip&&Number.isSafeInteger(x.totalPostageCents)&&x.totalPostageCents>=0&&Number.isSafeInteger(x.shippingMinDays)&&Number.isSafeInteger(x.shippingMaxDays)&&x.shippingMinDays>=1&&x.shippingMaxDays>=x.shippingMinDays&&x.shippingMaxDays<=21&&typeof x.carrier==="string"&&x.carrier);
 if(!opt)return null;
 // Use total supplier postage; no assumption that missing shipping taxes are zero.
 const costs={...record.evidence.costs,unitCostCents:quote.stock.unitCostCents,shippingCents:opt.totalPostageCents};
 const price=priceVerifiedCosts(costs);
 if(!price||price.retailCents!==listing.retailCents)return null;
 return {listing,variantId:record.product.variantId,zip,carrier:opt.carrier,amountCents:price.retailCents,quotedAt:quote.observedAt};
}
export async function createCheckout(request,env,fetcher=fetch){
 const fail=(status,error)=>Response.json({error},{status,headers:{"cache-control":"no-store"}});
 const config=liveConfig(env);
 if(!config)return fail(503,"Live checkout is not available");
 if(request.method!=="POST"||request.headers.get("Origin")!=="https://shop.homegadgetdeals.com")return fail(405,"Invalid checkout request");
 const key=request.headers.get("X-HGD-Checkout-Request");
 if(!validRequest(key))return fail(400,"Invalid checkout request");
 const raw=await request.text();
 if(raw.length>1024)return fail(413,"Invalid request");
 let input;try{input=JSON.parse(raw)}catch{return fail(400,"Invalid request")}
 if(!validId(input?.id)||!validZip(input?.zip))return fail(400,"Invalid product or ZIP");
 // Durable claim precedes the supplier call and prevents accidental replay.
 const claim=await env.HGD_LIVE_ORDERS_DB.prepare("INSERT OR IGNORE INTO hgd_live_checkout_attempts(request_id,product_id,zip,created_at) VALUES(?,?,?,?)").bind(key,input.id,input.zip,nowIso()).run();
 if(claim.meta?.changes!==1)return fail(409,"Checkout request was already processed");
 try{
  const row=await env.HGD_CATALOG_DB.prepare("SELECT record_json FROM reviewed_supplier_products WHERE lower(product_id)=?").bind(input.id.slice(3)).first();
  if(!row)return fail(409,"Product no longer available");
  const record=JSON.parse(row.record_json);
  const listing=projectVerifiedListing(record);
  if(!listing||listing.id!==input.id)return fail(409,"Product no longer available");
  const quote=await env.HOME_CATALOG.quoteVariant(record.product.productId,record.product.variantId,input.zip);
  const eligible=checkoutQuote(record,quote,input.zip);
  if(!eligible)return fail(409,"Shipping or price changed; ordering unavailable");
  const auth={Authorization:"Bearer "+config.key};
  const acc=await fetcher("https://api.stripe.com/v1/account",{headers:auth,redirect:"error"});
  if(!acc.ok||(await acc.json()).id!==config.account)return fail(503,"Payment account unavailable");
  const form=new URLSearchParams({mode:"payment",success_url:"https://shop.homegadgetdeals.com/?order=received",cancel_url:"https://shop.homegadgetdeals.com/new-arrivals/",expires_at:String(Math.floor(Date.now()/1000)+2100)});
  form.set("line_items[0][price_data][currency]","usd");
  form.set("line_items[0][price_data][unit_amount]",String(eligible.amountCents));
  form.set("line_items[0][price_data][product_data][name]",listing.name+" — "+listing.variant);
  form.set("line_items[0][quantity]","1");
  form.set("shipping_address_collection[allowed_countries][0]","US");
  form.set("automatic_tax[enabled]","true");
  form.set("metadata[store]","homegadgetdeals");
  form.set("metadata[hgd_request_id]",key);
  form.set("metadata[hgd_product_id]",listing.id);
  const res=await fetcher("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{...auth,"Content-Type":"application/x-www-form-urlencoded","Idempotency-Key":"hgd-live-"+key},body:form,redirect:"error"});
  if(!res.ok)return fail(503,"Checkout unavailable");
  const session=await res.json();
  if(session.livemode!==true||!session.id?.startsWith("cs_live_")||session.amount_subtotal!==eligible.amountCents||session.currency!=="usd"||session.metadata?.hgd_request_id!==key)return fail(502,"Checkout response mismatch");
  const destination=new URL(session.url);
  if(destination.origin!=="https://checkout.stripe.com")return fail(502,"Unexpected checkout destination");
  await env.HGD_LIVE_ORDERS_DB.prepare("INSERT INTO hgd_live_orders(session_id,request_id,product_id,variant_id,zip,carrier,subtotal_cents,currency,status,created_at) VALUES(?,?,?,?,?,?,?,'usd','awaiting_payment',?)").bind(session.id,key,listing.id,eligible.variantId,eligible.zip,eligible.carrier,eligible.amountCents,nowIso()).run();
  return Response.json({url:destination.href},{headers:{"cache-control":"no-store"}});
 }catch{return fail(503,"Checkout unavailable")}
}
// Call only after Stripe signature verification and authoritative Session retrieval.
// A paid order is queued for fulfillment review, not automatically marked shipped.
export function reconcilePaidSession(session,order){
 if(!session||!order||session.id!==order.session_id||session.livemode!==true||session.metadata?.store!=="homegadgetdeals"||session.metadata?.hgd_request_id!==order.request_id||session.metadata?.hgd_product_id!==order.product_id||session.payment_status!=="paid"||session.status!=="complete"||session.mode!=="payment"||session.currency!=="usd"||session.amount_subtotal!==order.subtotal_cents||!Number.isSafeInteger(session.amount_total)||session.amount_total<order.subtotal_cents)return null;
 const address=session.collected_information?.shipping_details?.address??session.shipping_details?.address;
 if(address?.country!=="US"||typeof address.postal_code!=="string")return {status:"manual_review",reason:"shipping_address_unavailable"};
 return address.postal_code.slice(0,5)===order.zip?{status:"paid_pending_fulfillment",reason:null}:{status:"manual_review",reason:"shipping_zip_changed"};
}
