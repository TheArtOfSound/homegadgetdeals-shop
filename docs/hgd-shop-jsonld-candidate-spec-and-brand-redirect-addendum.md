# HGD held JSON-LD correction specification and brand redirect evidence addendum

December 10 2026, 9:24–9:25 AM MST floor update. PREP ONLY / HOLD. Metadata b045b46ee85f94eb70aff8ffa7db170078293721 (blob 390f3a907c226e93c7d9e98e9e68492b340d740d), integrated sequence c8a4a0c5eee49449093ced2b26bcb7e365533c1b (blob 28ab03b69cd592c5a08b059169b12ecdde1882dc), header 95708f5d58c984750a14c45f12f29550f6f532df (blob 3d50983b7a402e69d428492339b20c57ab52a2d2), runtime addendum 87fea9e967763aa3944f035cc6110b8101ba0c3e (blob ee22a00a4f3a28aaae8fb0cb59ae4107ed4c4498). All four receipts and current documentation branch head freshly read before preparation. Footer be43539d unchanged. This is a reviewable amendment to M in c8a4a0c5: previously preserve structured data unchanged except specifically approved delta; the proposed delta below is that separate held addition, not approval to implement. Brand redirect evidence in section 6 is a separate amendment to header evidence only. No source patch, build, upload, promotion, merge, header/CSP/cache/edge/access change, fallback authorization or production mutation. No independently repeated JSON-LD/redirect scan by Veyr.

## 1. Baseline and scope

Genspark 9:24 AM floor-reported 39-page shop JSON-LD inventory: 31/39 pages carry exactly one JSON-LD block, all 31 parse; 8 policy/support pages have none; 30 guides split 22 with Product + Offer and 8 with Product without Offer, matching actual no-buy-link split. Homepage is the remaining 1 of 31; exact homepage graph types and per-guide Offer assignment to be pinned from auditable route ledger, not inferred from aggregate counts. Genspark next assigned audit: BreadcrumbList item URLs/names, WebPage.url and Product.url compared to canonical on 31 pages. Findings PENDING as of supplied relay; no defects or pass invented. Parsing only is not semantic/schema eligibility proof. No claim of rich result eligibility or guaranteed search appearance. Original 39 sitemap routes remain baseline: home + eight policy/support + 30 guides. Future approved /privacy is extra, brand apex outside JSON-LD and shop metadata scope. Existing 39/39 HTTP baseline, heading and image inventories remain reported scoped evidence, not candidate proof.

## 2. Exact schema contract — 8 missing pages

Use a single server-rendered <script type="application/ld+json"> block per page. New policy/support pages contain a single JSON object with @context "https://schema.org", exact @type specified below, @id canonical + "#webpage", url exact canonical, name and description equal existing accepted title and HTML meta description. Use literal values from the table, JSON.stringify safely for HTML script context (escape literal less-than, prevent closing script injection, no interpolation of unsanitized data, no HTML-entity-encoded JSON). No placeholder values or JS-only injection. No duplicate script block or entity. CollectionPage and ContactPage are WebPage subtypes. Do not introduce BreadcrumbList for these eight solely to fill a count; there is no independently established breadcrumb presentation/hierarchy for them. If a verified real hierarchy is separately approved, add correct nodes under explicit scope. Do not invent FAQPage, Article, Product, Offer, shipping/refund structured claims, merchant certifications, opening hours, reviews, ratings, support email, contact details or policy guarantees. Current body/heading and policies remain unchanged.

| Path (canonical origin https://shop.homegadgetdeals.com) | @type | Exact name | Exact description |
|---|---|---|---|
| /shipping | WebPage | Shipping \| Home Gadget Deals | Shipping cost, delivery window, tax, and tracking for Home Gadget Deals. |
| /delivery | WebPage | Delivery \| Home Gadget Deals | Recorded delivery window and shipping cost for Home Gadget Deals. |
| /returns | WebPage | Returns \| Home Gadget Deals | What is and is not recorded about returns. |
| /refund-policy | WebPage | Refunds \| Home Gadget Deals | What is and is not recorded about refunds. |
| /terms | WebPage | Terms \| Home Gadget Deals | Recorded operating facts and the terms still missing. |
| /policies | CollectionPage | Policies \| Home Gadget Deals | Shipping, delivery, returns, refunds, terms, and contact. |
| /help | WebPage | Help \| Home Gadget Deals | How to read an order summary and where to get support. |
| /contact | ContactPage | Contact \| Home Gadget Deals | Product questions and order support for Home Gadget Deals. |

Example exact decoded JSON for /shipping (other seven substitute exact table values and canonical, no new fields):
```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://shop.homegadgetdeals.com/shipping#webpage","url":"https://shop.homegadgetdeals.com/shipping","name":"Shipping | Home Gadget Deals","description":"Shipping cost, delivery window, tax, and tracking for Home Gadget Deals."}
```
Values sourced from b045b46e independently extracted prior title/description/canonical evidence. If recovered/live baseline changed, HOLD/reconcile rather than silently overwriting. New privacy target, if separately approved/published, may use WebPage same contract with exact approved title/description and canonical; separately verify, not counted in original 39. No new privacy policy text here.

## 3. Existing 31 blocks and commerce invariant

Retain one existing parseable server block and its accepted graph for homepage and 30 guides; do not duplicate or blanket rewrite @graph, IDs, product names, images, brand, identifiers, reviews or Offer fields. Apply only exact audited semantic/url correction below after recovering source. For homepage WebPage node if present, url canonical /; if description is tied to existing HTML description, synchronize that actual WebPage description with approved b045b46e home D ("Explore useful home finds for better-lit evenings, clearer counters and everyday routines. Browse product details, buying guides and current availability."). Do not overwrite organization/product description or invent homepage graph types. No unverified schema claims.

Guide Product graph:
- Actual buyable pinned product and functioning intended purchase control/link confirmed from accepted source and rendered page: preserve truthful existing Offer only when exact visible price/currency, configuration, buyability/availability and offer destination match accepted catalog/checkout record. Do not add a buy button, change price, expand variant, infer availability or turn reference price into purchasable price. Pin all 22 exact route IDs and values from floor ledger and source prior to implementation; if discrepancy HOLD and reconcile authorized commerce state rather than inventing schema. Verify safe link href/contract without payment/checkout submission.
- No actual buy link / ordering paused / reference-only product: retain Product description/entity, no Offer or AggregateOffer or nested offers property or indirect offer node asserting availability. A visible reference price is not an Offer. Never synthesize Offer, price, priceCurrency, availability, SKU, review, rating or fake checkout URL to satisfy a validator or search-result requirement. Preserve all eight existing no-Offer guide graphs and no-buy behavior. Pin exact eight route IDs from Genspark and recovered catalog; aggregate count alone does not establish names. If a future approved change in commerce state occurs, repin ledger and separately authorize corresponding schema delta, not count as same baseline. Product-only informational markup may not qualify for product rich results; accept truthful markup without inventing missing commercial data.
- Baseline expected split 22 Product+Offer, 8 Product/no Offer; retain 30 Product guide graphs, no new Offer on eight policy pages or homepage unless existing accepted legitimate homepage graph separately evidenced. Inspect nested @graph/arrays and all offer-like nodes, not just text matching.

## 4. Genspark canonical/breadcrumb reconciliation — PENDING results

Record for each existing 31 block: route, actual GET final URL/status, exact HTML canonical (including guide trailing slash), graph node @type/@id/url, BreadcrumbList and each ListItem position/name/item (string or @id), expected navigable hierarchy, exact mismatch/absence/duplicate, raw block evidence/hash and owner/UTC. Compare decoded normalized absolute HTTPS values, preserving actual path and slash; no query/fragment in page url except separate entity IDs (#webpage/#product etc) and real verified fragment semantics where appropriate. Do not silently normalize errors. WebPage.url must equal that page's exact self canonical. Product.url for the product represented by a guide should be the canonical guide URL when that is the accepted product landing page; if evidence establishes a genuinely separate product entity URL, HOLD for explicit mapping rather than overwriting it blindly. Do not set Offer.url to canonical merely because Product.url should match; preserve verified accepted checkout/offer URL and distinct entity ID semantics. Where WebPage or Product URL property absent, record absent separately from mismatch; for actual WebPage and guide Product nodes propose canonical url addition only after verifying entity identity/source, no new entities to inflate coverage. Do not rewrite all @id values or destroy references.

BreadcrumbList, if present: validate sequential unique positions, human-readable names matching actual route/hierarchy, item URLs resolving to correct genuine destinations, self canonical final item when final item URL exists (if omitted, verify last item names current page and accept omission if semantically valid). Do not invent /guides index (previously unverified/404), path components or false breadcrumb UI. Ancestors use their own verified canonical URLs, not current page canonical for every item. Preserve valid structure, names and legitimate item omission; correct only verified incorrect item URL/name/position against real navigation and visible content. Absent BreadcrumbList is not a mismatch or an automatic instruction to add. If hierarchy cannot be supported, HOLD targeted correction until confirmed, no fabricated path. Use exact Genspark results when delivered, pin evidence and source anchors, classify PASS / exact discrepancy / absent / NOT RUN and reconcile with Jr. No blanket fixes based on anticipated results.

## 5. Integration, acceptance and rollback

Recover original Dec 9 package under HGD-SHOP-V51-ARTIFACT-001, mapped to Pages 3bc95cdf-fc92-4e78-8319-c6aa68b29904 / Worker v51 1453c6f9-710a-460e-ac39-9218f2e4813f; exact accepted renderer/graph generator, catalog data and source/delta hashes, all approved live behavior. No blind main rebuild; a3dc20a6 fallback unauthorized. HGD-META-IMAGE-001 stays separate; do not repurpose editorial social preview image as actual Product.image or change existing product photography. Apply F then M social tags + separately identifiable M-J JSON-LD delta (this spec, after authorization), H last, then integrated review/Jr acceptance and Watt shop-first then brand release only per c8a4a0c5. Brand receives no schema change. Bryan privacy approval and image/source gates unchanged. HGD-HEADER-CSP-001 remains open; full runtime coverage 39 routes/both widths owed; no allowlist removal. Header and metadata social checks unchanged except explicit approved M-J delta; compare graph semantics to original and ensure no collateral edits. No candidate exists.

Combined metadata acceptance adds J subchecks to M01-M39, not a fourth independent release denominator and not 39 new pages. Current J 0/39 NOT RUN, M 0/39 NOT RUN, F 0/40 NOT RUN, H 0/39 NOT RUN. M row only PASS once both nine social tags and J checks pass on exact immutable candidate; no count from prior parse inventory. Expected one block per 39 existing pages (39 parseable blocks, eight new; 31 existing blocks preserved except approved deltas). 351 social tag instances unchanged. Use full inventory:

| ID | Shop path | Expected graph | Jr JSON-LD |
|---|---|---|---|
| J01 | / | Existing homepage graph | NOT RUN |
| J02 | /shipping | WebPage | NOT RUN |
| J03 | /delivery | WebPage | NOT RUN |
| J04 | /returns | WebPage | NOT RUN |
| J05 | /refund-policy | WebPage | NOT RUN |
| J06 | /terms | WebPage | NOT RUN |
| J07 | /policies | CollectionPage | NOT RUN |
| J08 | /help | WebPage | NOT RUN |
| J09 | /contact | ContactPage | NOT RUN |
| J10 | /guides/sunset-lamp/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J11 | /guides/astronaut-projector/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J12 | /guides/galaxy-projector/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J13 | /guides/mini-humidifier/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J14 | /guides/glowbar-motion-light/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J15 | /guides/spinscrub-pro/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J16 | /guides/chopbox-vegetable-chopper/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J17 | /guides/drydeck-faucet-mat/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J18 | /guides/sinkcaddy-pro/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J19 | /guides/doorpocket-organizer/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J20 | /guides/dreamlight-sleep-mask/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J21 | /guides/microfiber-cleaning-cloths/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J22 | /guides/flameglow-aroma-diffuser/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J23 | /guides/clearstack-storage-box/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J24 | /guides/pocketvac-handheld-vacuum/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J25 | /guides/turboduster-air-blower/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J26 | /guides/cableclip-cable-organizer/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J27 | /guides/brushbox-toothbrush-holder/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J28 | /guides/showershelf-bathroom-shelf/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J29 | /guides/undersink-pullout-rack/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J30 | /guides/moonbeam-scene-projector/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J31 | /guides/cozystep-slippers/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J32 | /guides/solarglow-string-lights/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J33 | /guides/sinkhook-wall-rack/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J34 | /guides/spatulaset-silicone-set/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J35 | /guides/doughscraper-cutter-set/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J36 | /guides/soapdish-wall-dish/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J37 | /guides/puckscreen-espresso/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J38 | /guides/frothwhisk-milk-frother/ | Existing Product graph; Offer only if buyable | NOT RUN |
| J39 | /guides/lintremover-fabric-shaver/ | Existing Product graph; Offer only if buyable | NOT RUN |

Per J route record owner/UTC/evidence link, candidate deployment/source/package and actual served identity, raw GET first hop/status/final URL/canonical, raw JSON-LD block count and bytes/hash, parse and Schema.org type/graph validation, @id and entity reference integrity, WebPage/Product url expected/actual or legitimate absence, BreadcrumbList positions/name/item/verified hierarchy, T/D and home synchronization, actual visible product/price/currency/configuration/availability/ordering state and buy-link evidence, Offer count/type/fields/destination or confirmed zero, no false claims, existing graph comparator and approved delta, desktop/390px render/DOM parity and no layout/content/checkout/schema regressions, no order/payment/analytics writes, PASS/FAIL/HOLD/NOT RUN and exact discrepancy/owner. For 8 new nodes require exact @context/type/@id/url/name/description from table, no extras or duplicate claims. For 31 preserve actual graph, all JSON parse, no duplicate @id definitions with conflict, no invalid references introduced; appropriate semantics even if not eligible for special search appearance. No inference of PASS from validator syntax alone. Pin route-by-route 22/8 buyability ledger with approved source and visible control evidence. Candidate identity drift or unclear commerce/hierarchy -> HOLD; missing observations NOT RUN; wrong schema/Offer/canonical or regression FAIL. Jr full 39 candidate proof; Watt same-cycle public verification no overrides on exact live identity. Do not submit orders, payments or write production data in QA.

Confirmed attributable false Offer, price/availability/checkout mismatch, wrong or duplicate entity/canonical/breadcrumb, broken graph parsing or layout/commerce/indexability regression triggers Watt-only scoped rollback to exact last accepted compatible shop package preserving approved privacy target/social asset, other accepted deltas and brand independence, per c8a4a0c5. Stop dependent brand release if shop fails, capture exact evidence, actual rollback deployment/readback and public restored proof; reopen affected J/M and integration rows. Wrong identity/incomplete or inherited defect HOLD pending attribution. No rollback now.

## 6. Header lane 95708f5d — brand www redirect evidence, 9:25 AM

Supersedes brand header pending note in 87fea9e9 for the bounded HTTPS www-to-apex check only. Jr 9:25 AM verdict and Genspark independent confirmation at 9:25 AM relayed by Watt (seven reported observations, no raw trace or permalink supplied to Veyr):
| HTTPS hop | Status | Cache-Control | CSP img-src | HSTS |
|---|---:|---|---|---|
| https://www.homegadgetdeals.com/ | 308, one redirect to brand apex | no-store | self (reported) | Absent |
| https://homegadgetdeals.com/ | 200 final | public, max-age=300 | self (reported) | Absent |

Record reported one-hop HTTPS path, exact Cache-Control values and observed img-src self (not a full CSP policy string, do not reconstruct it; raw quoted token/counts to verify), no HSTS on either HTTPS host. Do not infer all other headers, query/method behavior, certificate coverage, plain HTTP redirect path, edge configuration or all brand routes tested. Independent confirmation is Genspark's, not Veyr's own request. Prior brand deployment anchor homegadgetdeals-main 81527ea0-13f8-4197-a120-5c9f8524f1da is historical; no fresh identity read here. Brand and shop are distinct projects/hosts.

Header follow-up: record HSTS gap on both www and apex in header lane, not as completed HSTS correction and not as additional shop H rows. Preserve demonstrated 308 one-hop/no-store and final 200/public max-age=300/brand self-only image policy; no supplier allowance copied to brand, no shop-wide cache policy imposed on brand. Recommend separately scoped host-specific HSTS review using 95708f5d's conservative max-age=31536000 with no includeSubDomains/preload, subject to TLS/HTTP upgrade/certificate, edge response ownership, existing inherited policies and explicit Watt authorization for each host (including redirect response). No apex HSTS modification authorized by shop spec; host-only policy on apex does not cover www/shop. Verify raw GET/HEAD both HTTPS hops, exact Location and path/query, duplicate header counts, plain HTTP chain, valid TLS, effective CSP and asset rendering, preserve caching; no preload or broad subdomain change. Brand header defect stays header-lane item; future separate acceptance evidence outside H01-H39, F40 remains brand footer only. H 0/39 unchanged. No header change.

## 7. Board and closure

Closed this cycle: JSON-LD spec and brand redirect evidence documentation only. Genspark inventory 31/39 parseable (floor reported), 8 missing, 22 Product+Offer, 8 Product no Offer; canonical/breadcrumb node audit PENDING. Brand HTTPS redirect bounded check complete floor-reported, HSTS absent both hosts remains open header finding. Complete runtime coverage owed Jr 39 routes desktop/390px and states; CSP/asset recovery pending, all three host allowances retained. HGD sequence c8a4a0c5 held, footer be43539d 0/40, metadata b045b46e 0/39, header 95708f5d 0/39 NOT RUN, HGD-SHOP-V51-ARTIFACT-001 HOLD Watt, Bryan privacy approval pending, HGD-META-IMAGE-001/HGD-HEADER-CSP-001 open, a3dc20a6 unauthorized. Ah Crap v63 df0946f2 100% live receipt 9247d26e, Jr PASS, Watt AC01–AC06 OPEN, v60 f003128a only rollback never v61/v62. v176 100%, matrix 0/13 O01 Watt, canonical 0/10 parity 82/83 auth 0/11 NOT RUN, legacy export/equivalence Watt; GA4 closed. Treasury reported December $395.00 all-time $2,380.99. Board carried forward, not independently queried. No build, upload, promotion or production mutation.
