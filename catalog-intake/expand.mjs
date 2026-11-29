// Expand reviewed merchandise into the existing deterministic renderer.
// No network, charges, or approval mutations. Discovery-only records stay private.
const roomMap={lighting:["light","light"],kitchen:["prep","kitchen"],cleaning:["sink","clean"],bedroom:["rest","comfort"],entryway:["order","organize"]};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const json=x=>JSON.stringify(x).replace(/</g,"\\u003c");
const clean=x=>typeof x==="string"&&x.trim().length>0&&x.length<=1200&&!/[<>]/.test(x);
const fresh=(x,now)=>{const t=Date.parse(x);return Number.isFinite(t)&&t<=now&&now-t<=7*86400000};
function literal(source,name){const m=source.match(new RegExp("^const "+name+"\\s*=\\s*([\\s\\S]*?);$","m"));if(!m)throw Error("Missing "+name);return {raw:m[0],value:JSON.parse(m[1])}}
function replaceOnce(s,a,b){if(s.split(a).length!==2)throw Error("Missing or duplicate expansion anchor");return s.replace(a,()=>b)}
export function expandMerchandise(worker,html,ledger,validation,now=Date.now()){
 if(validation.errors.length||validation.count!==ledger.products.length)throw Error("Invalid intake");
 const guides=literal(worker,"guides"),retail=literal(worker,"retail"),photos=literal(worker,"supplierPhotos"),notes=literal(worker,"merchandiseFieldNotes");
 const legacyIds=new Set(guides.value.map(x=>x.slug)),reports=new Map(validation.report.map(x=>[x.id,x]));
 const selected=ledger.products.filter(p=>!legacyIds.has(p.id)&&p.publication?.status==="approved");
 const ids=new Set([...legacyIds,...selected.map(p=>p.id)]);
 if(ids.size!==legacyIds.size+selected.length)throw Error("Duplicate publication identity");
 const cards=[],roomAdditions={};
 for(const p of selected){
  const fail=m=>{throw Error(p.id+": "+m)};
  const [room,tone]=roomMap[p.room]||[];
  if(!room||!(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).test(p.id)||/^qa-|^test-|^fixture-/.test(p.id)||/^(QA fixture|test fixture)/i.test(p.name))fail("invalid public identity");
  if(!["review","paused","approved"].includes(p.status)||!clean(p.publication.reviewer)||!fresh(p.publication.at,now))fail("publication review missing or expired");
  const report=reports.get(p.id);
  if(!report||report.blockers.some(b=>b!=="payment page verification"))fail("supplier evidence incomplete");
  const s=p.supplier,q=p.presentation;
  if(!s||!/^\d+$/.test(s.listingId)||s.url!=="https://www.aliexpress.com/item/"+s.listingId+".html"||!s.photos?.length||s.photos.length>8||s.photos.some(x=>!/^https:\/\/ae-pic-a1\.aliexpress-media\.com\/kf\/[A-Za-z0-9._-]+$/.test(x.url)||!clean(x.alt)))fail("unsupported or missing supplier photography");
  if(!q||![p.name,q.category,q.use,q.fit,q.limit,q.spec,q.intro,q.title,q.different,...(q.fieldNotes||[])].every(clean)||q.fieldNotes?.length!==3||!Array.isArray(q.sections)||q.sections.length!==3||q.sections.some(x=>!Array.isArray(x)||x.length!==2||!x.every(clean)))fail("incomplete presentation");
  if(!ids.has(q.related)||q.related===p.id)fail("invalid related product");
  const price=(p.retailCents/100).toFixed(2),id=p.id,href="/guides/"+id+"/",photo=s.photos[0];
  cards.push('<article class="product" id="'+id+'" data-category="'+tone+'" data-price="'+price+'"><figure class="supplier-photo"><a class="catalog-photo-link" href="'+href+'#product-gallery"><img src="'+esc(photo.url)+'" alt="'+esc(photo.alt)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a><figcaption>Supplier listing photo · '+esc(s.variant)+'.</figcaption></figure><div class="product-info"><p class="category">'+esc(q.category)+'</p><h3><a class="product-title-link" href="'+href+'">'+esc(p.name)+'</a></h3><p class="use">'+esc(q.use)+'</p><p class="availability">$'+price+'</p><div class="purchase"><a class="product-detail-link" href="'+href+'">View product <span aria-hidden="true">↗</span></a><p class="small destination">Ordering is paused while availability is checked.</p></div><details class="simple-fit"><summary>Fit &amp; specifications</summary><dl class="fit"><div><dt>Good fit for</dt><dd>'+esc(q.fit)+'</dd></div><div><dt>Keep in mind</dt><dd>'+esc(q.limit)+'</dd></div></dl><p class="spec">'+esc(q.spec)+'</p></details></div></article>');
  guides.value.push({slug:id,title:q.title,intro:q.intro,sections:q.sections,different:q.different,related:q.related});
  retail.value[id]={name:p.name,price,url:p.checkoutUrl};
  photos.value[id]={listingId:s.listingId,listingUrl:s.url,seller:s.seller,variant:s.variant,pinned:s.variantPinned,photos:s.photos};
  notes.value[id]=q.fieldNotes;
  (roomAdditions[room]??=[]).push(id);
 }
 if(!cards.length)return {worker,html,added:[]};
 for(const [name,l] of [["guides",guides],["retail",retail],["supplierPhotos",photos],["merchandiseFieldNotes",notes]])worker=replaceOnce(worker,l.raw,"const "+name+" = "+json(l.value)+";");
 for(const [room,added] of Object.entries(roomAdditions)){
  const line=worker.split("\n").find(l=>l.startsWith(room+":{"));
  const match=line?.match(/slugs:(\[[^\]]*\])/);
  if(!match)throw Error("Room metadata missing "+room);
  worker=replaceOnce(worker,line,line.replace(match[1],json([...JSON.parse(match[1]),...added])));
 }
 const last=[...html.matchAll(/<article class="product" id="[^"]+"[^>]*>[\s\S]*?<\/article>/g)].at(-1);
 if(!last)throw Error("No existing catalog cards");
 const end=last.index+last[0].length;
 html=html.slice(0,end)+cards.join("\n")+html.slice(end);
 html=html.replace(/(<span class="simple-count" id="simple-count"[^>]*>)\d+ products(<\/span>)/,(_,a,b)=>a+guides.value.length+" products"+b);
 if(!worker.includes("const approvedForSale = Object.freeze({});"))throw Error("Sale gate changed");
 return {worker,html,added:selected.map(p=>p.id)};
}
