// Expand the curated storefront from reviewed canonical intake records.
// Draft candidates remain internal. No checkout is enabled by this module.
const rooms={lighting:["light","light","LIGHTING"],kitchen:["prep","kitchen","KITCHEN & TABLE"],cleaning:["sink","clean","CLEANING"],bedroom:["rest","comfort","COMFORT"],entryway:["order","organize","ORGANIZATION"]};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const json=x=>JSON.stringify(x).replace(/</g,"\\u003c");
const clean=x=>typeof x==="string"&&x.trim().length>0&&x.length<=1200&&!/[<>]/.test(x);
function literal(source,name){const m=source.match(new RegExp("^const "+name+"\\s*=\\s*([\\s\\S]*?);$","m"));if(!m)throw Error("Missing "+name);return {raw:m[0],value:JSON.parse(m[1])}}
function once(s,a,b){if(s.split(a).length!==2)throw Error("Expansion anchor missing or duplicate: "+a.slice(0,80));return s.replace(a,()=>b)}
function supportedPhotoEvidence(s){
 if(!s||!Array.isArray(s.photos)||!s.photos.length||s.photos.length>12)return false;
 const ali=s.provider===undefined||s.provider==="AliExpress";
 const cj=s.provider==="CJdropshipping";
 if(ali)return /^\d+$/.test(s.listingId)&&s.listingUrl==="https://www.aliexpress.com/item/"+s.listingId+".html"&&s.photos.every(p=>typeof p.url==="string"&&/^https:\/\/ae-pic-a1\.aliexpress-media\.com\/kf\/[A-Za-z0-9_.-]+$/.test(p.url));
 if(!cj||typeof s.sku!=="string"||!/^CJ[A-Z0-9-]{5,70}$/i.test(s.sku)||typeof s.listingId!=="string"||!/^(?:\d{16,22}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i.test(s.listingId))return false;
 const hosts=["cf.cjdropshipping.com","cc-west-usa.oss-accelerate.aliyuncs.com"];
 try{const url=new URL(s.listingUrl);if(url.protocol!=="https:"||!["cjdropshipping.com","www.cjdropshipping.com"].includes(url.hostname)||url.username||url.password||url.port||url.search||url.hash||!url.pathname.startsWith("/product/")||!url.pathname.toLowerCase().endsWith("-p-"+s.listingId.toLowerCase()+".html"))return false;
 return s.photos.every(p=>{const u=new URL(p.url);return u.protocol==="https:"&&hosts.includes(u.hostname)&&!u.username&&!u.password&&!u.port&&!u.search&&!u.hash&&/^\/[A-Za-z0-9_.\/-]+\.(?:jpg|jpeg|png|webp)$/i.test(u.pathname)});
 }catch{return false}
}
const fresh=(x,now)=>{const n=Date.parse(x);return Number.isFinite(n)&&n<=now&&now-n<=7*86400000};
export function expandCatalog(worker,html,ledger,now=Date.now()){
 const entries=Object.fromEntries(["guides","retail","supplierPhotos","merchandiseFieldNotes"].map(name=>[name,literal(worker,name)]));
 const guideIds=new Set(entries.guides.value.map(g=>g.slug));
 const existing=new Set(guideIds),allIds=new Set(),variants=new Set(),roomAdditions={},cards=[],fallbacks={};
 const published=ledger.products.filter(p=>!existing.has(p.id)&&p.publication?.state==="reviewed");
 for(const p of ledger.products){
  if(allIds.has(p.id))throw Error("Duplicate intake ID: "+p.id);allIds.add(p.id);
  if(p.supplier?.variantPinned){const key=p.supplier.url+"|"+p.supplier.variant;if(variants.has(key))throw Error("Duplicate supplier variant: "+p.id);variants.add(key)}
 }
 for(const p of published){
  const fail=m=>{throw Error(p.id+": "+m)};
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id)||p.id.startsWith("qa-")||!rooms[p.room]||!clean(p.name)||!Number.isSafeInteger(p.retailCents)||p.retailCents<=0||!["review","approved","paused"].includes(p.status))fail("invalid public identity");
  const s=p.supplier,e=p.evidence||{},q=p.presentation,a=p.publication;
  if(!s||!supportedPhotoEvidence({...s,listingUrl:s.url})||!clean(s.seller)||!clean(s.variant)||s.variantPinned!==true||s.photos.some(x=>!clean(x.alt)))fail("exact supported supplier photography required");
  if(e.rights!=="confirmed"||!fresh(e.verifiedAt,now)||!Array.isArray(e.sourceRefs)||!e.sourceRefs.length||e.sourceRefs.some(x=>typeof x!=="string"||!x.startsWith("https://"))||!clean(a.reviewer)||!fresh(a.at,now))fail("fresh publication and photo rights evidence required");
  if(!q||![q.category,q.use,q.fit,q.limit,q.spec,q.intro,q.title,q.different,...(q.fieldNotes||[])].every(clean)||q.fieldNotes?.length!==3||!Array.isArray(q.sections)||q.sections.length!==3||q.sections.some(x=>!Array.isArray(x)||x.length!==2||!x.every(clean))||!existing.has(q.related))fail("complete presentation and existing related item required");
  const [room,tone,shelf]=rooms[p.room],price=(p.retailCents/100).toFixed(2),href="/guides/"+p.id+"/",first=s.photos[0];
  cards.push('<article class="product" id="'+p.id+'" data-category="'+tone+'" data-price="'+price+'"><figure class="supplier-photo"><a class="catalog-photo-link" href="'+href+'#product-gallery" aria-label="View supplier photographs"><img src="'+esc(first.url)+'" alt="'+esc(first.alt)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a><figcaption>Supplier listing photo</figcaption></figure><div class="product-info"><span class="hgd-shelf-label">'+esc(shelf)+'</span><p class="category">'+esc(q.category)+'</p><h3><a class="product-title-link" href="'+href+'">'+esc(p.name)+'</a></h3><p class="use">'+esc(q.use)+'</p><p class="availability">$'+price+'</p><div class="purchase"><a class="product-detail-link" href="'+href+'">View details <span aria-hidden="true">→</span></a><p class="small destination">Ordering is paused while availability is checked.</p></div><details class="simple-fit"><summary>Fit &amp; specifications</summary><dl class="fit"><div><dt>Good fit for</dt><dd>'+esc(q.fit)+'</dd></div><div><dt>Keep in mind</dt><dd>'+esc(q.limit)+'</dd></div></dl><p class="spec">'+esc(q.spec)+'</p></details></div></article>');
  entries.guides.value.push({slug:p.id,title:q.title,intro:q.intro,sections:q.sections,different:q.different,related:q.related});
  entries.retail.value[p.id]={name:p.name,price,url:p.checkoutUrl};
  entries.supplierPhotos.value[p.id]={listingId:s.listingId,listingUrl:s.url,seller:s.seller,variant:s.variant,pinned:s.variantPinned,photos:s.photos,...(s.provider?{provider:s.provider}:{}),...(s.sku?{sku:s.sku}:{})};
  entries.merchandiseFieldNotes.value[p.id]=q.fieldNotes;
  (roomAdditions[room]??=[]).push(p.id);fallbacks[first.url]=s.photos.slice(1);
 }
 if(!cards.length)return {worker,html,count:existing.size,added:[]};
 if(!worker.includes("const approvedForSale = Object.freeze({});"))throw Error("Live-sale gate changed");
 for(const [name,entry] of Object.entries(entries))worker=once(worker,entry.raw,"const "+name+" = "+json(entry.value)+";");
 for(const [room,ids] of Object.entries(roomAdditions)){
  const line=worker.split("\n").find(l=>l.startsWith(room+":{")),match=line?.match(/slugs:(\[[^\]]*\])/);
  if(!match)throw Error("Room membership anchor missing: "+room);
  worker=once(worker,line,line.replace(match[1],json([...JSON.parse(match[1]),...ids])));
 }
 const last=[...html.matchAll(/<article class="product" id="[^"]+"[^>]*>[\s\S]*?<\/article>/g)].at(-1);
 if(!last)throw Error("Catalog cards missing");
 const end=last.index+last[0].length;
 html=html.slice(0,end)+cards.join("\n")+html.slice(end);
 const count=existing.size+cards.length;
 html=html.replace(/(id="simple-count"[^>]*>)\d+ products/,"$1"+count+" products").replace(/See all \d+ finds/g,"See all "+count+" finds");
 // Add gallery alternate URLs to the existing recovery script without exposing private intake.
 const marker='<script id="hgd-supplier-image-recovery">(()=>{const alternatives=';
 const m=html.indexOf(marker);
 if(m!==-1){const start=m+marker.length,stop=html.indexOf(";for(const img",start);if(stop<0)throw Error("Photo recovery anchor changed");const current=JSON.parse(html.slice(start,stop));html=html.slice(0,start)+json({...current,...fallbacks})+html.slice(stop)}
 else throw Error("Photo recovery script missing");
 return {worker,html,count,added:published.map(p=>p.id)};
}
