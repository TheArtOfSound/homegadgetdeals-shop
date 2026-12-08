// Runtime migration bridge. Existing artwork, layout and payment gate remain untouched.
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function replaceOnce(source,needle,replacement){
 if(typeof needle==="string"){
  if(source.split(needle).length!==2)throw Error("Missing or duplicate runtime anchor: "+needle.slice(0,80));
  return source.replace(needle,()=>replacement);
 }
 const matches=[...source.matchAll(new RegExp(needle.source,needle.flags.includes("g")?needle.flags:needle.flags+"g"))];
 if(matches.length!==1)throw Error("Expected one runtime anchor: "+needle);
 return source.replace(needle,()=>replacement);
}
function getLiteral(source,name){
 const match=source.match(new RegExp("^const "+name+" = ([\\s\\S]*?);$","m"));
 if(!match)throw Error("Missing runtime literal "+name);
 return {source:match[0],value:JSON.parse(match[1])};
}
export function integrateCatalog(worker,manifest){
 const oldGuides=getLiteral(worker,"guides"),oldRetail=getLiteral(worker,"retail");
 const products=manifest.products;
 const byId=Object.fromEntries(products.map(p=>[p.id,p]));
 if(!same(products.map(p=>p.id),oldGuides.value.map(g=>g.slug)))throw Error("Runtime bridge requires exact existing product identities and order");
 if(products.some(p=>p.orderStatus!=="paused"||p.currency!=="USD"))throw Error("Runtime bridge only supports paused USD products");
 const guides=products.map(p=>({slug:p.id,title:p.guide.title,intro:p.description,sections:p.guide.sections,different:p.guide.different,related:p.guide.related}));
 if(!same(guides,oldGuides.value))throw Error("Guide content parity failure");
 const retail=Object.fromEntries(Object.keys(oldRetail.value).map(id=>{
  const p=byId[id];if(!p)throw Error("Missing product "+id);
  return [id,{name:p.name,price:(p.retailCents/100).toFixed(2),url:oldRetail.value[id].url}];
 }));
 if(!same(retail,oldRetail.value))throw Error("Retail parity failure");
 let result=replaceOnce(worker,oldGuides.source,"const guides = "+JSON.stringify(guides)+";");
 result=replaceOnce(result,oldRetail.source,"const retail = "+JSON.stringify(retail)+";");
 for(const [room,ids] of Object.entries(manifest.rooms)){
  if(!/^(light|prep|sink|rest|order)$/.test(room))throw Error("Unknown room");
  const re=new RegExp("^"+room+":\\{[^\\n]*slugs:(\\[[^\\]]*\\])[^\\n]*$","m");
  const line=result.match(re);
  if(!line)throw Error("Missing room "+room);
  const legacy=JSON.parse(line[1]);
  if(!same([...legacy].sort(),[...ids].sort()))throw Error("Room membership parity failure "+room);
  // Retain existing curated ordering, but take IDs from the generated room group.
  const ordered=legacy.map(id=>ids.find(x=>x===id));
  result=replaceOnce(result,line[0],line[0].replace(line[1],JSON.stringify(ordered)));
 }
 const expected=["https://shop.homegadgetdeals.com/",...products.map(p=>"https://shop.homegadgetdeals.com"+p.route)];
 if(!same(manifest.sitemap,expected))throw Error("Sitemap parity failure");
 const policyPaths=["/shipping","/delivery","/returns","/refund-policy","/terms","/policies","/help","/contact"];
 const published=[expected[0],...policyPaths.map(path=>"https://shop.homegadgetdeals.com"+path),...expected.slice(1)];
 result=replaceOnce(result,'[origin+"/",...["/shipping","/delivery","/returns","/refund-policy","/terms","/policies","/help","/contact"].map(path=>origin+path),...guides.map(g=>origin+link(g.slug))].map(u=>',JSON.stringify(published)+'.map(u=>');
 if(!result.includes("const approvedForSale = Object.freeze({"))throw Error("Live-sale gate changed; stop migration");
 return result;
}
