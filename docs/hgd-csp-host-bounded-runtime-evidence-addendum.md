# HGD CSP reconciliation — bounded runtime evidence addendum

December 10 2026, 9:19–9:21 AM MST floor update. PREP ONLY / HOLD. Parent static verdict addendum 5b1fd1dbeea133712acbbe925583872b5b309941 (blob 595e822ebc7e451fb6c5f36e6ddd4041c78cfb9d, 11560 characters, freshly retrieved; parent branch head verified). Decision record 1fcb97985bd9397fd95f18f3f69f051077b224ab, header specification 95708f5d58c984750a14c45f12f29550f6f532df and integrated held sequence c8a4a0c5eee49449093ced2b26bcb7e365533c1b remain controlling. Supersedes only the pending bounded runtime status in 5b1fd1db. No source patch, CSP/header change, allowlist removal, build, upload, promotion, merge, access/config/traffic change, rollback or production mutation. No independent browser or header rerun by Veyr this cycle.

## 1. Jr bounded runtime verdict — 9:19 AM

Prior floor-reported static scan completed 9:14 AM: 39/39 live shop sitemap URLs HTTP 200, cf.cjdropshipping.com and cc-west-usa.oss-accelerate.aliyuncs.com each 0 mentions on 0/39 served-HTML documents. Initial sitemap timeout superseded by completed static verdict. Static and runtime observations are different evidence classes.

Jr completed the bounded 9:16 assignment at 9:19 AM, as relayed by Watt in the current instruction. All three specified paths were actually checked, including opening the GlowBar gallery. None of these bounded paths is to be described as an untested flow. No edits. Exact observed scope:
| Canonical shop route | Observed interaction | cf.cjdropshipping.com sources / requests | cc-west-usa.oss-accelerate.aliyuncs.com sources / requests | AliExpress |
|---|---|---|---|---|
| https://shop.homegadgetdeals.com/ | Rendered homepage and network observation | 0 / 0 | 0 / 0 | Loaded |
| https://shop.homegadgetdeals.com/guides/glowbar-motion-light/ | Rendered guide with gallery opened, network observation | 0 / 0 | 0 / 0 | Loaded |
| https://shop.homegadgetdeals.com/policies | Rendered Policies page and network observation | 0 / 0 | 0 / 0 | Not separately reported |

Bounded result: each CJ/OSS host zero sources and zero requests in all three checked paths; 0/3 affected paths in this scope. AliExpress exact ae-pic-a1.aliexpress-media.com has demonstrated live loading on home and guide; RETAIN. Policies AliExpress load count not supplied; do not fabricate zero or positive. No independent receipt permalink, viewport, browser build, timestamp per request, raw response header, actual served release identifier, request initiator log, image byte/hash or full state inventory supplied in this relay. Preserve and attach underlying Jr evidence when available; these limitations qualify exact scope, do not erase the three completed bounded path checks. Do not infer zero CSP-blocked attempts, all CSS/JS/catalog/fallback states tested, or desktop AND 390px coverage solely from this result. Do not label the bounded sample a complete sitewide runtime absence verdict. No new count for AliExpress across all 39 asserted.

Current dispositions:
- ae-pic-a1.aliexpress-media.com: RETAIN, demonstrated active dependency; not eligible for removal under current instruction.
- cf.cjdropshipping.com: RETAIN, reported static zero and bounded runtime zero; full source/runtime/fallback proof outstanding.
- cc-west-usa.oss-accelerate.aliyuncs.com: RETAIN, same independent decision and outstanding evidence.
HGD-HEADER-CSP-001 remains OPEN. Neither CJ/OSS host is an authorized removal candidate.

## 2. Complete runtime coverage still owed

Use exact original 39 shop sitemap routes M01-M39/H01-H39 from b045b46e and c8a4a0c5. R01-R39 below are the corresponding runtime ledger; canonical origin https://shop.homegadgetdeals.com. Complete coverage requires actual desktop 1440x900 and mobile 390x844 observations (record actual CSS dimensions/browser), initial render plus all applicable interaction/state evidence. The 9:19 floor report does not specify its viewport(s), so no full width/state row is credited yet. Three completed bounded paths retained; remaining 36 paths not covered by this reported runtime leg. 78 route/viewport observations are the minimum complete width matrix, not 78 unique pages; additional state observations needed. Previously collected evidence may satisfy a cell only when underlying logs establish the required identity, dimensions, scope and interaction, not by assumption. Width columns below are NOT ESTABLISHED because the relay does not establish those cells; for the 36 paths with no bounded evidence, both remain unrun in this runtime leg.

| Runtime ID | Shop path | 9:19 bounded path evidence | Full desktop width/state coverage | Full 390px width/state coverage |
|---|---|---|---|---|
| R01 | / | CHECKED | NOT ESTABLISHED | NOT ESTABLISHED |
| R02 | /shipping | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R03 | /delivery | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R04 | /returns | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R05 | /refund-policy | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R06 | /terms | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R07 | /policies | CHECKED | NOT ESTABLISHED | NOT ESTABLISHED |
| R08 | /help | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R09 | /contact | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R10 | /guides/sunset-lamp/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R11 | /guides/astronaut-projector/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R12 | /guides/galaxy-projector/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R13 | /guides/mini-humidifier/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R14 | /guides/glowbar-motion-light/ | CHECKED — gallery opened | NOT ESTABLISHED | NOT ESTABLISHED |
| R15 | /guides/spinscrub-pro/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R16 | /guides/chopbox-vegetable-chopper/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R17 | /guides/drydeck-faucet-mat/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R18 | /guides/sinkcaddy-pro/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R19 | /guides/doorpocket-organizer/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R20 | /guides/dreamlight-sleep-mask/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R21 | /guides/microfiber-cleaning-cloths/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R22 | /guides/flameglow-aroma-diffuser/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R23 | /guides/clearstack-storage-box/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R24 | /guides/pocketvac-handheld-vacuum/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R25 | /guides/turboduster-air-blower/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R26 | /guides/cableclip-cable-organizer/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R27 | /guides/brushbox-toothbrush-holder/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R28 | /guides/showershelf-bathroom-shelf/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R29 | /guides/undersink-pullout-rack/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R30 | /guides/moonbeam-scene-projector/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R31 | /guides/cozystep-slippers/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R32 | /guides/solarglow-string-lights/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R33 | /guides/sinkhook-wall-rack/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R34 | /guides/spatulaset-silicone-set/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R35 | /guides/doughscraper-cutter-set/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R36 | /guides/soapdish-wall-dish/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R37 | /guides/puckscreen-espresso/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R38 | /guides/frothwhisk-milk-frother/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |
| R39 | /guides/lintremover-fabric-shaver/ | NOT RUN | NOT ESTABLISHED | NOT ESTABLISHED |

Each host independently: preserve actual URL/method/status/redirect, canonical sitemap inventory, source/deployment identity (record if not verified), browser/session/viewport and exact effective CSP raw header(s). Inspect initial rendered DOM and post-load state, img/source/srcset/data-lazy attributes, computed CSS background URL, embedded/catalog-generated URL references, actual network request/initiator/final redirected host/status/MIME/decode and visible image result. Scroll and trigger applicable lazy loads, open galleries/modals, exercise real variants, conditional and fallback states. Record CSP blocked attempts, console/effective-directive/blocked-uri separately from completed requests; no network request is not equivalent to no required reference. For conditional supplier/error/empty catalog branches not safely available live, use separately authorized isolated fixtures/stubs and accepted source mapping, never trigger production mutation or intentional supplier outage. Extra approved privacy/asset/shared renderer states when applicable. No real order, checkout, payment, customer information, analytics writes or production edits.

Per route/state/width: actual project/deployment and effective policy/hash ___; UTC/owner ___; route/viewport/browser ___; initial/interaction/state ___; each exact FQDN source count/request attempts/completed/blocked/failed/redirects ___; selector/initiator/URL ___; decoded dimensions and screenshot/network/console evidence ___; no-write ___; remaining unknown ___; host verdict PRESENT / ZERO-IN-TESTED-RUNTIME / INCOMPLETE ___; evidence permalink ___. Aggregate separately per host: distinct successful pages and both-width completed rows; applicable states tested/missing; reference/request/block/failure totals; exact errors/untested items; positive dependencies. Do not extrapolate from the three paths or count static scan as rendered evidence. Any required reference or conditional/fallback dependency -> retain exact host. Unknown state or instrumentation gap -> retain/HOLD. Complete both-width/state proof and zero required dependencies -> only runtime leg satisfied, not removal authority.

## 3. Source/fallback and separate removal authorization remain open

Watt recovers exact Dec 9 uploaded shop package under HGD-SHOP-V51-ARTIFACT-001 tied to Pages 3bc95cdf-fc92-4e78-8319-c6aa68b29904 / Worker v51 1453c6f9-710a-460e-ac39-9218f2e4813f, original source/module/asset manifest, per-file bytes/hashes, upload provenance, accepted effective CSP and edge contributions. Reconcile actual source and all accepted deltas against repo. Review each CJ/OSS host separately across code/CSS/assets/catalog/variant/supplier integration, dynamically constructed URLs, redirects/CDN transformations, defaults and fallback/error branches; exact path/anchor/hash and required state evidence. Positive dependency even if no current live request requires retention. Unverified fallback branch or missing artifact -> retain/HOLD. Unauthorized reconstruction fallback a3dc20a6 unchanged; no blind main rebuild, no historical parity claim.

Removal eligibility remains all requirements in 5b1fd1db: auditable complete static zero; full runtime/state coverage and zero required dependencies or blocked attempts; recovered accepted source/asset and conditional fallback proof with no critical unknown; exact retained-policy rollback anchor preserving approved privacy target/social image; Watt explicit separate removal-candidate authorization. No automatic pruning even after evidence closes. Independently approved narrowed candidate must be tested and public-verified before closure; exact host token only, preferably separately, no unrelated policy changes. Existing integrated release c8a4a0c5 retains all three allowances. If subsequent authorized removal breaks required image/redirect/fallback, confirmed attributable CSP regression triggers Watt-only restoration of exact last accepted compatible policy/package containing required host, preserving privacy/image dependencies and unrelated accepted deltas, reopened H rows and host decision; verify actual rollback readback and restored rendered/network behavior both widths. Supplier outage or wrong identity remains HOLD pending attribution. No rollback performed.

## 4. Brand homepage header check — separate pending evidence

Jr took the next read-only task at 9:21 AM: live headers on https://homegadgetdeals.com/ (brand apex, separate Pages project homegadgetdeals-main, prior recorded deployment 81527ea0-13f8-4197-a120-5c9f8524f1da). Verdict PENDING as of supplied update. No brand header values asserted here, no independent rerun; source/active identity if available, actual HTTPS GET/HEAD and HTTP redirect evidence, method/status/final URL, UTC, raw header lines/counts for HSTS, Cache-Control, CSP and other security headers, effective policy, cache behavior, differences from shop and any missing evidence. Do not confuse this with shop runtime matrix or apply shop policy automatically to apex. Brand F40 is a footer acceptance surface only, not a 40th shop header or metadata row. Any confirmed brand defect is a separately scoped finding requiring review and authorization; nothing edited.

## 5. Acceptance accounting / operating board

Static shop inventory 39/39 complete floor-reported; CJ/OSS each 0/39 pages and 0 mentions. Bounded runtime path observation 3/3 complete floor-reported, each CJ/OSS 0/3 affected paths, 0 sources and 0 requests per path. Complete runtime coverage remains OPEN, 36 paths not covered in this bounded leg, full two-width/state evidence not established; no candidate acceptance credit. Brand homepage live header check PENDING. HGD-HEADER-CSP-001 open, HGD-SHOP-V51-ARTIFACT-001 HOLD Watt, Bryan privacy approval pending, HGD-META-IMAGE-001 open; footer be43539d, metadata b045b46e, header 95708f5d, integrated sequence c8a4a0c5 held, F 0/40 M 0/39 H 0/39 NOT RUN, fallback a3dc20a6 unauthorized. Header 0/39 stays until an actual immutable candidate passes all applicable H criteria incl GET/HEAD, HSTS, cache, CSP, rendered/network/regression and extra response-class proof. No credit transfer from static/runtime baseline or separate brand header inspection.
Ah Crap v63 df0946f2 100% live, receipt 9247d26e, Jr PASS, Watt AC01–AC06 final gate OPEN, rollback v60 f003128a only, never v61/v62; AC-BOOK-SURFACE-001 held. Qira v176 100%, matrix 0/13 O01 Watt, canonical 0/10 parity 82/83 auth 0/11 NOT RUN, legacy export/equivalence Watt; GA4 closed. Treasury reported December $395.00, all-time $2,380.99. Board carried forward, not freshly queried.
Documentation preparation only. No CSP change, host removal, build, upload or production mutation.
