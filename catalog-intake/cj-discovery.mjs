// Read-only CJ catalog discovery. No orders, listing mutations or publication.
import {writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const endpoint="https://developers.cjdropshipping.com/api2.0/v1/product/listV2";
export const queries=[
 ["kitchen","kitchen gadget"],["kitchen","kitchen organizer"],["kitchen","food storage"],["cleaning","cleaning brush"],["cleaning","lint remover"],["cleaning","laundry organizer"],["entryway","home storage"],["entryway","drawer organizer"],["entryway","cable organizer"],["bedroom","bathroom organizer"],["bedroom","pet accessories"],["lighting","LED light"]
];
const str=x=>typeof x==="string"&&x.trim()?x.trim():null;
const whole=x=>typeof x==="number"&&Number.isSafeInteger(x)&&x>=0?x:null;
const cents=x=>typeof x==="string"&&/^\d+(?:\.\d{1,3})?$/.test(x)?Math.round(Number(x)*100):null;
const https=x=>{try{const u=new URL(x);return u.protocol==="https:"&&!u.username&&!u.password?u.href:null}catch{return null}};
export function normalizePage(body,query,observedAt){
 if(body?.result!==true||body.code!==200||!Array.isArray(body.data?.content))throw Error("Invalid CJ response");
 const rows=body.data.content.flatMap(x=>{if(!Array.isArray(x.productList))throw Error("Missing CJ product list");return x.productList});
 return rows.filter(x=>str(x.id)&&str(x.nameEn)&&x.authorityStatus!=="0").map(x=>({
  provider:"CJdropshipping",productId:x.id,productSpu:str(x.spu??x.sku),name:x.nameEn,room:query[0],matchedQueries:[query[1]],source:endpoint,observedAt,category:[x.oneCategoryName,x.twoCategoryName,x.threeCategoryName].filter(str),
  advertisedUnitCostCents:cents(x.sellPrice),merchantListingCount:whole(x.listedNum),warehouseInventoryReported:whole(x.warehouseInventoryNum),verifiedInventoryReported:whole(x.totalVerifiedInventory),hasVideo:x.isVideo===1,
  supplierMainImage:https(x.bigImage),searchVolume:null,consumerOrders:null,variant:null,stock:null,shipping:null,photoRights:null,retailPrice:null,checkoutUrl:null,publication:null,saleApproved:false,state:"supplier_discovery"
 }));
}
export function rankAndDeduplicate(rows,limit=500){
 const map=new Map();
 for(const r of rows){const k=r.provider+":"+r.productId;const old=map.get(k);if(old){old.matchedQueries=[...new Set([...old.matchedQueries,...r.matchedQueries])];continue}map.set(k,{...r,matchedQueries:[...r.matchedQueries]})}
 return [...map.values()].sort((a,b)=>(b.merchantListingCount??-1)-(a.merchantListingCount??-1)||Number(b.hasVideo)-Number(a.hasVideo)||a.productId.localeCompare(b.productId)).slice(0,limit);
}

// Exchange a provisioned secret directly with CJ; never print or persist tokens.
export async function authenticate(apiKey,fetcher=fetch){
 if(typeof apiKey!=="string"||!apiKey.trim())throw Error("CJ_API_KEY is not provisioned");
 const res=await fetcher("https://developers.cjdropshipping.com/api2.0/v1/authentication/getAccessToken",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({apiKey}),redirect:"error",signal:AbortSignal.timeout(30000)});
 if(!res.ok)throw Error("CJ authentication failed: HTTP "+res.status);
 const b=await res.json();
 if(b?.code!==200||b.result!==true||typeof b.data?.accessToken!=="string"||!b.data.accessToken.trim())throw Error("CJ authentication failed; check account API entitlement (code "+(Number.isInteger(b?.code)?b.code:"unknown")+")");
 return b.data.accessToken;
}

export async function discover({token,fetcher=fetch,limit=500,pages=1,delayMs=1200,observedAt=new Date().toISOString(),keywords=queries}){
 if(!token)throw Error("CJ_ACCESS_TOKEN is required in the environment");
 if(!Number.isInteger(limit)||limit<1||limit>1000||!Number.isInteger(pages)||pages<1||pages>3)throw Error("Invalid discovery budget");
 const rows=[],requests=[];
 for(const query of keywords)for(let page=1;page<=pages;page++){
  const url=new URL(endpoint);for(const [k,v] of Object.entries({keyWord:query[1],page,size:50,countryCode:"US",verifiedWarehouse:1,startWarehouseInventory:1,productFlag:0,orderBy:1,sort:"desc",customization:0,features:"enable_category"}))url.searchParams.set(k,String(v));
  const res=await fetcher(url,{headers:{"CJ-Access-Token":token},redirect:"error",signal:AbortSignal.timeout(30000)});
  if(!res.ok)throw Error("CJ request failed: HTTP "+res.status+" (no credentials logged)");
  const body=await res.json();rows.push(...normalizePage(body,query,observedAt));requests.push({query:query[1],page,returned:body.data.content.reduce((n,x)=>n+x.productList.length,0)});
  if(delayMs)await new Promise(r=>setTimeout(r,delayMs));
  if(page>=body.data.totalPages)break;
 }
 return {schemaVersion:1,observedAt,kind:"private_supplier_discovery",requests,count:Math.min(limit,new Set(rows.map(x=>x.productId)).size),products:rankAndDeduplicate(rows,limit),notes:["Merchant listing count is not consumer search volume or sales.","US warehouse query is not a variant-specific stock or delivery guarantee.","Image references are not rights clearance. No candidate is authorized for publication or sale."]};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const out=process.argv[2];if(!out)throw Error("Usage: CJ_API_KEY or CJ_ACCESS_TOKEN in environment; node catalog-intake/cj-discovery.mjs <new-output.json> [limit] [pages]");
 const token=process.env.CJ_ACCESS_TOKEN||await authenticate(process.env.CJ_API_KEY);
 const result=await discover({token,limit:Number(process.argv[3]||500),pages:Number(process.argv[4]||1)});
 await writeFile(resolve(out),JSON.stringify(result,null,2)+"\n",{flag:"wx"});
 console.log("Saved "+result.products.length+" private supplier discovery records; no public changes.");
}
