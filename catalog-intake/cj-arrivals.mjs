// Dynamic, verified-only merchandise display. No raw supplier fields or checkout.
const escapeArrival=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export async function readArrivals(env){
 if(!env.HGD_CATALOG_DB)throw Error("Catalog storage unavailable");
 const result=await env.HGD_CATALOG_DB.prepare("SELECT record_json FROM reviewed_supplier_products ORDER BY updated_at DESC LIMIT 500").all();
 return publicListings(result.results.flatMap(r=>{try{return [JSON.parse(r.record_json)]}catch{return []}}));
}
export function renderArrivals(products,url){
 const q=(url.searchParams.get("q")||"").trim().slice(0,100);
 const matches=products.filter(p=>!q||(p.name+" "+p.room+" "+p.description).toLowerCase().includes(q.toLowerCase()));
 const page=Math.max(1,Math.min(Math.ceil(matches.length/24)||1,Number.parseInt(url.searchParams.get("page")||"1",10)||1));
 const esc=escapeArrival;
 const cards=matches.slice((page-1)*24,page*24).map(p=>'<article class="item"><img loading="lazy" decoding="async" src="'+esc(p.image)+'" alt="'+esc(p.name)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div hidden class="missing">Photo unavailable</div><div class="details"><small>'+esc(p.room)+'</small><h2>'+esc(p.name)+'</h2><p>'+esc(p.description)+'</p><p>'+esc(p.variant)+'</p><strong>$'+(p.retailCents/100).toFixed(2)+'</strong><p class="status">Ordering not yet available</p></div></article>').join("");
 const pagination=Array.from({length:Math.ceil(matches.length/24)},(_,i)=>'<a '+(i+1===page?'aria-current="page"':'')+' href="?q='+encodeURIComponent(q)+'&amp;page='+(i+1)+'">'+(i+1)+'</a>').join(" ");
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>New arrivals | Home Gadget Deals</title><link rel="icon" href="/favicon.svg"><style>*{box-sizing:border-box}body{margin:0;background:#f7f3e9;color:#20362e;font:16px system-ui,sans-serif}main,header{max-width:1180px;margin:auto;padding:22px}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d8d2c5}a{color:inherit}h1{font:clamp(36px,6vw,68px) Georgia,serif;margin:30px 0 12px}h2{font-size:19px;margin:8px 0}form{display:flex;gap:8px;margin:24px 0}input,button{font:inherit;padding:12px;border:1px solid #9bafa1;border-radius:6px;min-width:0}input{flex:1}button{background:#20362e;color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:16px}.item{background:#fffdf7;border:1px solid #d8d2c5;border-radius:8px;overflow:hidden}.item img,.missing{width:100%;aspect-ratio:1;object-fit:contain;background:white}.missing:not([hidden]){display:grid;place-items:center}.details{padding:16px}.details small,.status{color:#586b60}.details p{font-size:14px;line-height:1.4}nav.pages{display:flex;flex-wrap:wrap;gap:12px;padding:22px 0}.pages a{padding:8px}.pages a[aria-current]{background:#20362e;color:white;border-radius:4px}.empty{padding:34px;border:1px solid #d8d2c5;background:#fffdf7}</style></head><body><header><a href="/">Home Gadget Deals</a><a href="/#products">Shop all</a></header><main><h1>New arrivals</h1><p>New home goods are added here after supplier verification. Ordering is enabled separately.</p><form action="/new-arrivals/" method="get"><input type="search" name="q" aria-label="Search new arrivals" placeholder="Search new arrivals" value="'+esc(q)+'"><button>Search</button></form><p role="status">'+matches.length+' verified previews</p><div class="grid">'+(cards||'<div class="empty">'+(q?'No matching arrivals.':'No new arrivals are ready to display yet.')+'</div>')+'</div><nav class="pages" aria-label="Product pages">'+pagination+'</nav></main></body></html>';
}
export function integrateArrivals(worker,publication,view){
 const marker='export default {async fetch(request,env){';
 if(worker.split(marker).length!==2)throw Error("Worker integration anchor changed");
 const route='if(u.pathname==="/new-arrivals"||u.pathname==="/new-arrivals/"){try{const items=await readArrivals(env);return response(renderArrivals(items,u),"text/html; charset=utf-8",200,{"cache-control":"no-store","x-robots-tag":"noindex"});}catch{return response("New arrivals temporarily unavailable","text/plain; charset=utf-8",503,{"cache-control":"no-store"});}}';
 const anchor='if(u.pathname==="/index.html")';
 if(worker.split(anchor).length!==2)throw Error("Route anchor changed");
 const home='if(u.pathname==="/")return response(measured(storefrontHtml,preview,!!testCheckoutConfig(env,u,preview)&&!!env.HGD_TEST_ORDERS_DB),"text/html; charset=utf-8");';
 const replacement='if(u.pathname==="/"){let html=storefrontHtml;try{const items=await readArrivals(env);if(items.length)html=html.replace(\'<a href="/#categories">Categories</a>\',\'<a href="/#categories">Categories</a><a href="/new-arrivals/">New arrivals</a>\');}catch{}return response(measured(html,preview,!!testCheckoutConfig(env,u,preview)&&!!env.HGD_TEST_ORDERS_DB),"text/html; charset=utf-8");}';
 if(worker.split(home).length!==2)throw Error("Homepage integration anchor changed");
 worker=worker.replace(home,()=>replacement);
 return "const {readArrivals,renderArrivals}=(()=>{\n"+publication.replace(/^export /gm,"")+"\n"+view.split("export function integrateArrivals(")[0].replace(/^export /gm,"")+"\nreturn {readArrivals,renderArrivals};})();\n"+worker.replace(anchor,()=>route+anchor);
}
