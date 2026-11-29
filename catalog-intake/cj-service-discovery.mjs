// Account-local Cloudflare service-binding consumer. No public route, keys or orders.
export const queryRooms = Object.freeze(["kitchen","kitchen","kitchen","cleaning","cleaning","cleaning","entryway","entryway","entryway","bedroom","bedroom","lighting"]);
const validId = s => typeof s === "string" && /^(?:\d{16,22}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i.test(s);
const integer = n => Number.isSafeInteger(n) && n>=0 ? n : null;
const safeImage = s => {try{const u=new URL(s);return u.protocol==="https:"&&!u.username&&!u.password&&!u.port&&["cf.cjdropshipping.com","oss-cf.cjdropshipping.com","cc-west-usa.oss-accelerate.aliyuncs.com","cc-west-usa.oss-us-west-1.aliyuncs.com"].includes(u.hostname)&&/\.(?:jpg|jpeg|png|webp)$/i.test(u.pathname)?u.href:null}catch{return null}};
export async function discoverViaService(binding,{limit=500,pointBudget=600,pageSize=100,pages=1,queryStart=0,queryCount=queryRooms.length,pageStart=1}={}){
 if(!binding||typeof binding.searchPage!=="function")throw Error("Private HomeCatalog binding unavailable");
 if(!Number.isInteger(limit)||limit<1||limit>500||!Number.isInteger(pointBudget)||pointBudget<50||pointBudget>1800||!Number.isInteger(pageSize)||pageSize<1||pageSize>100||!Number.isInteger(pages)||pages<1||pages>3)throw Error("Invalid discovery budget");
 if(!Number.isInteger(queryStart)||queryStart<0||!Number.isInteger(queryCount)||queryCount<1||queryStart+queryCount>queryRooms.length||!Number.isInteger(pageStart)||pageStart<1||pageStart+pages-1>3)throw Error("Invalid query range");
 const found=new Map(),requests=[];let points=0,stopReason="queries_complete";
 outer:for(let page=pageStart;page<pageStart+pages;page++)for(let i=queryStart;i<queryStart+queryCount;i++){
  if(points+50>pointBudget){stopReason="point_budget";break outer}
  points+=50;
  let r;try{r=await binding.searchPage(i,page,pageSize)}catch{stopReason="service_unavailable";break outer}
  if(r?.ok!==true||!Array.isArray(r.products)){stopReason="supplier_unavailable";requests.push({queryIndex:i,page,ok:false,code:integer(r?.code)});break outer}
  requests.push({queryIndex:i,page,ok:true,returned:r.products.length});
  for(const p of r.products){
   if(!validId(p.productId)||typeof p.name!=="string"||!p.name.trim()||p.requestedWarehouseCountry!=="US"||!(integer(p.reportedVerifiedInventory)>0))continue;
   const old=found.get(p.productId);if(old){old.matchedQueryIndices=[...new Set([...old.matchedQueryIndices,i])];continue}
   found.set(p.productId,{provider:"CJdropshipping",productId:p.productId,name:p.name.trim().slice(0,200),room:queryRooms[i],matchedQueryIndices:[i],observedAt:p.observedAt??r.observedAt??null,merchantListingCount:integer(p.merchantListings),reportedVerifiedInventory:integer(p.reportedVerifiedInventory),advertisedUnitCostCents:integer(p.advertisedUnitCostCents),supplierMainImage:safeImage(p.image),variant:null,stock:null,shipping:null,photoRights:null,searchVolume:null,checkoutUrl:null,publication:null,saleApproved:false,state:"supplier_discovery"});
  }
  if(found.size>=limit){stopReason="target_reached";break outer}
 }
 const products=[...found.values()].sort((a,b)=>(b.merchantListingCount??-1)-(a.merchantListingCount??-1)||a.productId.localeCompare(b.productId)).slice(0,limit);
 return {schemaVersion:1,kind:"private_supplier_discovery",count:products.length,estimatedPointsConsumed:points,stopReason,requests,products};
}
