import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {previewCandidate} from "./preview-candidate.mjs";
import {fixture} from "./preview-fixture.mjs";
const worker=readFileSync(new URL("../pages-release.mjs",import.meta.url),"utf8");
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
test("fourteenth product uses existing card and detail renderer",()=>{
 const r=previewCandidate(worker,html,fixture);
 assert.equal(r.count,14);
 assert.match(r.card,/compare-product/);
 assert.match(r.card,/QA preview only/);
 assert.match(r.page,/QA fixture: Cable organizer/);
 assert.match(r.page,/id="purchase-panel"/);
 assert.match(r.page,/The entryway/);
 assert.match(r.page,/content="noindex,nofollow"/);
 assert.doesNotMatch(r.page,/<a\b[^>]*href="https:\/\/buy\.stripe\.com/i);
});
for(const [label,mutate] of [["real ID",p=>p.id="real-item"],["checkout link",p=>p.checkoutUrl="https://buy.stripe.com/example"],["supplier claim",p=>p.supplier={}],["approval",p=>p.status="approved"],["markup",p=>p.presentation.intro="</script>"],["missing field",p=>delete p.presentation.fit],["missing related",p=>p.presentation.related="missing"]]){
 test("reject "+label,()=>{const p=structuredClone(fixture);mutate(p);assert.throws(()=>previewCandidate(worker,html,p))});
}
