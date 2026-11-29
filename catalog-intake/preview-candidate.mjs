// QA-only expansion harness. Never import from build-pages.mjs or deploy generated source.
const roomMap={lighting:["light","light"],kitchen:["prep","kitchen"],cleaning:["sink","clean"],bedroom:["rest","comfort"],entryway:["order","organize"]};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeJson=x=>JSON.stringify(x).replace(/</g,"\\u003c");
const text=x=>typeof x==="string"&&x.trim().length>0&&x.length<=1200&&!/[<>]/.test(x);
function replaceOnce(s,a,b){if(s.split(a).length!==2)throw Error("Preview anchor missing or duplicate: "+a.slice(0,70));return s.replace(a,()=>b)}
function literal(s,name){const m=s.match(new RegExp("^const "+name+"\\s*=\\s*([\\s\\S]*?);$","m"));if(!m)throw Error("Missing "+name);return {raw:m[0],value:JSON.parse(m[1])}}
export function previewCandidate(worker,html,p){
 if(!/^qa-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id)||p.status!=="candidate"||p.checkoutUrl!==null||p.supplier!==null)throw Error("Only synthetic, non-purchasable QA candidates are supported");
 const [room,tone]=roomMap[p.room]||[];
 if(!room||!Number.isSafeInteger(p.retailCents)||p.retailCents<=0||!p.name?.startsWith("QA fixture: "))throw Error("Invalid QA identity");
 const q=p.presentation;
 if(!q||![p.name,q.category,q.use,q.fit,q.limit,q.spec,q.intro,q.title,q.different,...(q.fieldNotes||[])].every(text)||q.fieldNotes?.length!==3||!Array.isArray(q.sections)||q.sections.length!==3||q.sections.some(x=>!Array.isArray(x)||x.length!==2||!x.every(text)))throw Error("Incomplete QA presentation");
 const guides=literal(worker,"guides"),retail=literal(worker,"retail"),legacy=literal(worker,"legacyTextOnly"),notes=literal(worker,"merchandiseFieldNotes");
 if(Object.hasOwn(retail.value,p.id)||!Object.hasOwn(retail.value,q.related))throw Error("Duplicate or missing related product");
 const price=(p.retailCents/100).toFixed(2),id=p.id,name=esc(p.name),href="/guides/"+id+"/";
 const card='<article class="product" id="'+id+'" data-category="'+tone+'" data-price="'+price+'"><div class="text-only-label"><span class="missing-photo-caption"><strong>QA preview only</strong><small>No merchandise photograph</small></span></div><div class="product-info"><p class="category">'+esc(q.category)+'</p><h3><a class="product-title-link" href="'+href+'">'+name+'</a></h3><p class="availability">$'+price+'</p><div class="product-path"><a class="guide-link" href="'+href+'">Product details <span aria-hidden="true">→</span></a><button type="button" class="quick-look" aria-label="Quick look at '+name+'" hidden>Quick look <span aria-hidden="true">↗</span></button></div><p class="use">'+esc(q.use)+'</p><details class="quick-fit" open><summary>Fit &amp; specifications <span aria-hidden="true"></span></summary><div class="fit-inner"><dl class="fit"><div><dt>Good fit for</dt><dd>'+esc(q.fit)+'</dd></div><div><dt>Keep in mind</dt><dd>'+esc(q.limit)+'</dd></div></dl><p class="spec">'+esc(q.spec)+'</p></div></details><div class="purchase"><p class="product-evidence" data-state="unpublished"><span>QA fixture only. Not merchandise for sale.</span></p><a class="product-detail-link" href="'+href+'">View product <span aria-hidden="true">↗</span></a><p class="small destination">Ordering is paused while availability is checked.</p><div class="card-tools"><a class="back-choices" href="#choices">All gadgets ↑</a></div></div><div class="product-topline"><span class="product-index">QA / 14</span><button type="button" class="save-product" aria-pressed="false" aria-label="Save '+name+'" hidden><span class="heart-glyph" aria-hidden="true"></span></button><button type="button" class="compare-product" aria-pressed="false" aria-label="Select '+name+' for comparison" hidden><span class="compare-icon" aria-hidden="true"></span><span>Compare</span></button></div></div></article>';
 const last=[...html.matchAll(/<article class="product" id="[^"]+"[^>]*>[\s\S]*?<\/article>/g)].at(-1);
 if(!last)throw Error("Missing catalog cards");
 html=html.slice(0,last.index+last[0].length)+card+html.slice(last.index+last[0].length);
 for(const [name,entry,value] of [["guides",guides,[...guides.value,{slug:id,title:q.title,intro:q.intro,sections:q.sections,different:q.different,related:q.related}]],["retail",retail,{...retail.value,[id]:{name:p.name,price,url:null}}],["legacyTextOnly",legacy,[...legacy.value,id]],["merchandiseFieldNotes",notes,{...notes.value,[id]:q.fieldNotes}]]){
  worker=replaceOnce(worker,entry.raw,"const "+name+" = "+safeJson(value)+";");
 }
 const line=worker.split("\n").find(l=>l.startsWith(room+":{"));
 if(!line)throw Error("Room missing");
 const match=line.match(/slugs:(\[[^\]]*\])/);if(!match)throw Error("Room membership missing");
 worker=replaceOnce(worker,line,line.replace(match[1],safeJson([...JSON.parse(match[1]),id])));
 if(!worker.includes("const approvedForSale = Object.freeze({});"))throw Error("Sale gate missing");
 // Deliberately do not add showroom markers: geometry must be reviewed separately.
 // Return only isolated HTML fragments, not a deployable worker or public manifest.
 const source=worker.replace('"__HGD_CATALOG_HTML__"',()=>safeJson(html)).replace('"__HGD_EDITORIAL_ASSETS__"',"{}").replace('"__HGD_RELEASE_SHA__"','"qa-only"').replace("export default {","const app = {");
 const rendered=new Function(source+"\nreturn {card:cardFor("+safeJson(id)+"),page:guide(guides.find(g=>g.slug==="+safeJson(id)+")),count:guides.length,eligible:productsById["+safeJson(id)+"].previewEligible};")();
 if(rendered.eligible||/<a\b[^>]*href="https:\/\/buy\.stripe\.com/i.test(rendered.page))throw Error("QA checkout leak");
 return {card:rendered.card,page:rendered.page.replace("<head>",'<head><meta name="robots" content="noindex,nofollow">'),count:rendered.count};
}
