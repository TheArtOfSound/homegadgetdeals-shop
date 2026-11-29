// Pure compiler: staging only. No I/O, no network, no publication.
const roomKeys={lighting:"light",kitchen:"prep",cleaning:"sink",bedroom:"rest",entryway:"order"};
const origin="https://shop.homegadgetdeals.com";
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function literal(source,name){
 const re=new RegExp("^const "+name+" = ([\\s\\S]*?);$","m");
 const match=source.match(re);
 if(!match)throw Error("Missing source literal: "+name);
 return JSON.parse(match[1]);
}
export function compileCatalog(ledger,validation,worker,html){
 if(validation.errors.length||validation.count!==ledger.products.length)throw Error("Invalid intake validation");
 const guides=literal(worker,"guides"),retail=literal(worker,"retail"),photos=literal(worker,"supplierPhotos");
 const reportById=new Map(validation.report.map(r=>[r.id,r]));
 const intake=new Map(ledger.products.map(p=>[p.id,p]));
 const cardIds=[...html.matchAll(/<article class="product" id="([^"]+)"/g)].map(m=>m[1]);
 const guideIds=guides.map(g=>g.slug);
 if(new Set(guideIds).size!==guideIds.length||!equal([...cardIds].sort(),[...guideIds].sort())||!equal(Object.keys(retail).sort(),[...guideIds].sort()))throw Error("Legacy guide/card/retail identity drift");
 const errors=[],products=[];
 for(const guide of guides){
  const id=guide.slug,p=intake.get(id),r=retail[id],s=photos[id],result=reportById.get(id);
  if(!p||!result){errors.push(id+": missing intake record or report");continue}
  if(p.name!==r.name||p.retailCents!==Math.round(Number(r.price)*100)||p.checkoutUrl!==r.url)errors.push(id+": name, price or checkout drift");
  if(Boolean(p.supplier)!==Boolean(s)||(s&&(p.supplier.listingId!==s.listingId||p.supplier.url!==s.listingUrl||p.supplier.variantPinned!==s.pinned||(p.supplier.provider??"AliExpress")!==(s.provider??"AliExpress")||(p.supplier.sku??null)!==(s.sku??null)||!equal(p.supplier.photos,s.photos))))errors.push(id+": supplier provenance drift");
  if(!roomKeys[p.room]||!guideIds.includes(guide.related))errors.push(id+": invalid room or related product");
  const room=roomKeys[p.room];
  // Existing room assignments are explicit in worker; check by known room block.
  const roomLine=worker.split("\n").find(l=>l.startsWith(room+':{'));
  if(!roomLine||!roomLine.includes(JSON.stringify(id)))errors.push(id+": existing room assignment drift");
  if(p.status==="archived")continue;
  // Checkout deliberately excluded from this public projection even for approved records.
  const route="/guides/"+id+"/";
  products.push({id,name:p.name,room,route,retailCents:p.retailCents,currency:"USD",description:guide.intro,
   guide:{title:guide.title,sections:guide.sections,different:guide.different,related:guide.related},
   orderStatus:"paused"});
 }
 if(errors.length)throw Error(errors.join("\n"));
 const visible=new Set(products.map(p=>p.id));
 for(const p of products)if(!visible.has(p.guide.related))p.guide.related=null;
 const rooms=Object.fromEntries(Object.values(roomKeys).map(room=>[room,products.filter(p=>p.room===room).map(p=>p.id)]));
 const search=products.map(p=>({id:p.id,name:p.name,room:p.room,route:p.route,terms:[p.name,p.description].join(" ").toLowerCase()}));
 const sitemap=[origin+"/",...products.map(p=>origin+p.route)];
 const schema={"@context":"https://schema.org","@type":"ItemList",itemListElement:products.map((p,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Product",name:p.name,url:origin+p.route,description:p.description}}))};
 return {publicCatalog:{schemaVersion:1,products,rooms,search,sitemap,schema},internalReport:{legacyCount:guideIds.length,publicCount:products.length,unintegratedIds:ledger.products.filter(p=>!guideIds.includes(p.id)).map(p=>p.id),approvedCount:validation.approved,checkoutEnabledCount:0}};
}
