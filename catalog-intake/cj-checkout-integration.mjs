// Keep checkout disabled unless production origin and all activation gates pass.
export function integrateLiveCheckout(worker,publication,checkout){
 const anchor='const preview=u.origin!==origin;';
 if(worker.split(anchor).length!==2)throw Error("Checkout route anchor changed");
 const route=anchor+'if(u.pathname==="/api/cart/live-checkout"||u.pathname==="/api/cart/live-webhook"){if(preview)return new Response("Not found",{status:404});return u.pathname.endsWith("live-checkout")?hgdCreateCheckout(request,env):hgdReceiveLiveWebhook(request,env);}';
 const closure="const {hgdCreateCheckout,hgdReceiveLiveWebhook}=(()=>{\n"+publication.replace(/^export /gm,"")+"\n"+checkout.replace(/^import .*$/gm,"").replace(/^export /gm,"")+"\nreturn {hgdCreateCheckout:createCheckout,hgdReceiveLiveWebhook:receiveLiveWebhook};})();\n";
 return closure+worker.replace(anchor,()=>route);
}
