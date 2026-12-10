# HGD shop production source reconciliation — v51 identity recovered, artifact HOLD

Read-only recovery; documentation commit only. No source modification, build, upload, promotion, merge, access change, privacy text approval or footer change. Companion receipt 58a52d6181af746515183cf965cbb84e15db26c1 remains controlling for the privacy target. Source recovery is independent of Bryan approval.

## Verified production identity, December 10 2026

Cloudflare Pages project homegadgetdeals, canonical production deployment 3bc95cdf-fc92-4e78-8319-c6aa68b29904, created 2026-12-09T03:21:40.877242Z, deploy succeeded 03:21:43.987957Z, branch main, trigger ad_hoc, commit_hash and commit_message empty, commit_dirty false (not proof of clean source). URL https://3bc95cdf.homegadgetdeals.pages.dev; custom alias https://shop.homegadgetdeals.com. Project production_script_name pages-worker--25054118-production, preview_script_name pages-worker--25054118-preview; uses_functions true.

Direct Worker deployment read for that exact production script: 3eaec583-bf16-41d6-942c-e8a09d12f6da created 2026-12-09T03:21:43.309635Z, sole active version 1453c6f9-710a-460e-ac39-9218f2e4813f (v51) at 100%, automatic deployment on upload. Version detail GET independently confirms exact UUID, number 51, created at same timestamp, source API, no preview, fetch handler, script ETag 9e581bed4f4403e503105486a173cc4e854aedd420856046bb0c2d0c6d2ff4ae. CF_PAGES_URL binding independently matches the immutable Pages deployment URL; CF_PAGES_COMMIT_SHA empty. This is strong Pages-to-Worker version identification. ETag is opaque provider script metadata, not verified raw SHA-256 of any individual module or proof of Git provenance.

Compatibility date 2026-11-26, flags [], usage standard verified from deployment and script settings; version runtime corroborates date/usage. Project production config agrees. No user env vars reported on deployment. Version bindings directly read:
| Name | Type | Identity/value |
|---|---|---|
| CF_PAGES | plain_text | 1 |
| CF_PAGES_BRANCH | plain_text | main |
| CF_PAGES_COMMIT_SHA | plain_text | empty |
| CF_PAGES_URL | plain_text | https://3bc95cdf.homegadgetdeals.pages.dev |
| HGD_CATALOG_DB | d1 | 29bfb4f1-6a28-4669-b56b-b401ec98a418 |
| HGD_DB | d1 | b877b42b-475b-4da6-bd6d-aad494d1395c |
| HGD_LIVE_ORDERS_DB | d1 | c4fd333c-4bea-4b94-8db4-ae8d58be0c88 |
| HOME_CATALOG | service | isx-pay / production / HomeCatalog |

No data queries or binding changes. Project domains homegadgetdeals.pages.dev and shop.homegadgetdeals.com; deployment alias above. Prior direct zone route read returned no Worker zone routes for homegadgetdeals.com; Pages domain routing applies. Brand separate project homegadgetdeals-main / deployment 81527ea0-13f8-4197-a120-5c9f8524f1da / source 4c000dde58083e58b032e927584225ce69e44524 remains distinct.

## Artifact retrieval evidence and precise blocker

All GETs on same authenticated account, no mutation. API metadata works despite content-download failures.
| Read | Result |
|---|---|
| Pages project/deployment detail | PASS; canonical deployment, script name, runtime, bindings, blank source hash |
| Pages deployment history/logs | PASS; exactly one log "Success: Your site was deployed!" at 2026-12-09T03:21:43.987957Z; no container logs |
| Worker /deployments, /versions, /settings, /versions/1453c6f9-710a-460e-ac39-9218f2e4813f | PASS; v51 identity, active allocation, metadata/settings |
| Worker /content/v2 | HTTP 404 code 10007 "This Worker does not exist on your account." Ray a67d4e278f89e02b-MSP |
| Worker script download (GET script path) | HTTP 404 code 10007 same message; Ray a67d4e263f51acf3-MSP |
| GET workers/services/pages-worker--25054118-production/environments/production/content | HTTP 404 code 10092 environment does not exist; Ray a67d4eacfbc45756-MSP |
| GET workers/services/pages-worker--25054118/environments/production/content | HTTP 404 code 10092 environment does not exist; Ray a67d4eacfbc55756-MSP |

Documented Pages project endpoints expose metadata and logs, no deployment artifact download in the discovered schema. Deployment build_config build_command, destination_dir, root_dir all null; clone/build stages idle; ad-hoc upload, no reproducible build log. GitHub repository Actions artifact listing total 2, both named hgd-main-verified, dated Dec 1 (IDs 15464963688 head 5b96053a00ecd9361a66dcff3771b52b9b7b64b1 and 15464789629 head 802bcf2855f350ad9453f4561e2dc051a9f6d474); neither identified as Dec 9 shop upload. Desktop Commander device listing: no devices connected; no authorized upload-host artifact access available through that connector.

Exact blocker HGD-SHOP-V51-ARTIFACT-001: the active Pages-managed Worker v51 identity and runtime are recovered but raw deployed package/module content is not retrievable via available content endpoints. No module count, filenames, entrypoint or per-module SHA-256 can be asserted from metadata alone. Repository main is not the live upload source merely because CF_PAGES_BRANCH is main. Public HTML is not source export.

## Repository main comparison

Current main independently read: 8e2a779b6293da43b76636d88fbc56592278246a. Recursive tree not truncated, 72 blobs. Repo build-pages.mjs generates _worker.js from pages-release.mjs, index.html, catalog transforms and assets; this describes repo build output, not verified v51 module shape. Live footer (Shop, Guides, Delivery, Returns, Order support) differs from main index.html footer (Shop all, Delivery & returns, Order support, Contact); main pages-release.mjs lacks /policies and info-page route anchors present in live public /policies. See 58a52d61 for inspected source anchors and public evidence. This is a behavior/source-anchor mismatch, not a full deployed file diff. No blind rebuild from main.

File-by-file comparison baseline below: Git blob SHA-1 and repository byte length are exact tree metadata; deployed corresponding file/module SHA-256, mapping and byte verdict unavailable. Source files need not correspond one-to-one with generated modules; NOT RUN is the only honest verdict until upload artifact recovered. 72 repo files inventoried, zero asserted deployed byte matches, zero asserted byte mismatches, 72 comparisons NOT RUN.
| Repo path | Git blob SHA | Bytes | Deployed comparison |
|---|---|---:|---|
| .github/workflows/catalog-release.yml | abe03d0f29b379f3a49e1eb7af970621b9b2bf05 | 3864 | NOT RUN — deployed bytes/mapping absent |
| .github/workflows/cj-catalog-discovery.yml | 7b1f8ce8f616546d581d2c068443973becd8ada0 | 1594 | NOT RUN — deployed bytes/mapping absent |
| CNAME | d5e6b51d833fe5a12feb76b6a1fa7c2cb3662ef1 | 24 | NOT RUN — deployed bytes/mapping absent |
| art/editorial/after-dark.webp | 34dc0b02dffb90415eb19c38ab3eeabbc14dabf5 | 53628 | NOT RUN — deployed bytes/mapping absent |
| art/editorial/house-hero.webp | 3b6b303e7263d8826daf1272e65b7446459c4ed0 | 87782 | NOT RUN — deployed bytes/mapping absent |
| art/editorial/kitchen-edit.webp | 0ba368af4713b3d9a2fdf033a1ee2f9d6333f245 | 74684 | NOT RUN — deployed bytes/mapping absent |
| art/editorial/slow-evening.webp | 16a60ed97f6dd87e54d074808052b5d352410397 | 63858 | NOT RUN — deployed bytes/mapping absent |
| art/everyday-house-system-v2.css | 5c854b3500566eb81eb63fa2d5663bf596828ad2 | 33105 | NOT RUN — deployed bytes/mapping absent |
| art/fonts/OFL-DM-Sans.txt | a0eedfbf0df0e9ef2cc76bb0943bcde49c3b3a25 | 4388 | NOT RUN — deployed bytes/mapping absent |
| art/fonts/OFL-Instrument-Serif.txt | e1801b959d17c62ffc42ed6ca650328e1a2f95d2 | 4404 | NOT RUN — deployed bytes/mapping absent |
| art/fonts/dm-sans-latin-v17.woff2 | 01383d7e5c4340847b8fe4570ad0458e6582989d | 36932 | NOT RUN — deployed bytes/mapping absent |
| art/fonts/instrument-serif-latin-v5.woff2 | 0ad69719cac6f45ed3057825095b0cdffa7d3c99 | 21032 | NOT RUN — deployed bytes/mapping absent |
| art/house-arrival-small-v1.jpg | b089d667eadff5ef29227938d000d6b0b7fea763 | 54323 | NOT RUN — deployed bytes/mapping absent |
| art/house-arrival-v1.jpg | 9b3f0a505e4b436cdf039586376f388f965f0f2b | 177131 | NOT RUN — deployed bytes/mapping absent |
| art/studio-room-03.png.b64 | aa775250aa4aec452c36b7384e6c7e687f865eba | 604300 | NOT RUN — deployed bytes/mapping absent |
| art/studio-still-life-03.jpg.b64 | 45657a5b54067be952400dc73a454199e61185a9 | 62408 | NOT RUN — deployed bytes/mapping absent |
| build-pages.mjs | 4751e194ec1167df5ed7352a82136257cf726513 | 4034 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/5core-public-candidates-2026-11-29.json | 0df0eba6b3a31e052146ee3b20f1be08d72b654d | 154342 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/README.md | cfee10bc9f6232699e5611ce0042bec6adad2b78 | 8990 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/browser-smoke.mjs | b24a16a30163049b23a0c713a41cd23585dcd182 | 7575 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-arrivals.mjs | e10225dc44a111b2c2ff0f66454aadd085113a25 | 13365 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-checkout-integration.mjs | 723fd8632666e06c0750fd781ad23f511fed4c58 | 882 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-discovery-request.json | 483d1fad59b6e7264bc4db3c7d3b4c7d66b60f49 | 159 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-discovery.mjs | 8cacf365decff0ac5384c406c5f4f0d25704ee62 | 5721 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-discovery.test.mjs | 2b2f4625493b52b0da6e859e0b9f5bd913ad9421 | 1979 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-enrichment.mjs | e9c3ab349ef137fcb46586d7b6fca0c9843cff7e | 4868 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-enrichment.sql | f40433b2f91bac0c7c18059b4aba6440b4f6aad3 | 494 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-live-checkout.mjs | 5146396493e67d740f24b9fe883046c583b54789 | 11662 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-live-checkout.sql | a0b1ece88e29b0af087574cc6b88cdd150f13f01 | 800 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-publication-schema.sql | 7d722c37ccfea9fb6368af3ba82c342e3377e976 | 174 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-publication.mjs | 4f750884679f20e633a17ce2ec678250e9635066 | 3355 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-publication.test.mjs | 0bab535a61603de7433b7cf846fd57695fc5cffa | 2301 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-service-discovery.mjs | 4518d646ecf52b0b658777bf425cd8745a10adda | 3404 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-service-discovery.test.mjs | 0b73d767b65fadeccdecc6437b7c33a8415551c9 | 1290 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-sync-incremental.sql | 021f414f61e614b00ae44befc5848dfdab49e9d2 | 1110 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-sync-schema.sql | cc92434319f5eeac43aaaf0ba79dedaddc908b10 | 426 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/cj-sync-worker.mjs | 7fc1bc050111271c660a2863896b63c66e6e338a | 3065 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/compile.mjs | 25880d087368c7e46324ad7cddc3df401d98bd27 | 3763 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/compile.test.mjs | 9a76ea06c29dcec21b2d8a0c311ca4bd67f3cedf | 2250 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/demand-evidence-2026-11-29.json | 2aaccdf7c50f21c1bc5bf1e4c6c751883cc816cc | 4424 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/discovery-backlog.json | 694dadae214a2404dc6674390042ee480b2bda84 | 143105 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/expand.mjs | e2a1c26fdf28d7faa15d3b6739782687ab6f7520 | 7823 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/expand.test.mjs | 5d17ea3a8e57b50547519035d50bf881e086f660 | 5327 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/generate.mjs | be2701fbca619a1be1c3c117bd95181b305c9e43 | 1308 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/preview-candidate.mjs | 85b9b7925f15f4ce580aae1a32130fe9ee434927 | 5791 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/preview-candidate.test.mjs | 49b6fb08724088e1e623c4bb9d39651726e91293 | 1348 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/preview-fixture.mjs | ea0d5c78ff7dc39b181a9aa84c5e2720b31ba0f6 | 656 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/products.json | 06ed333d2db08cc978da97b914cf2e19640c47ad | 120702 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/recovered-datasupply-candidates.json | 033f20924f05d3238c725c951d74b75ca193de2f | 34058 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/retry-history-migration.sql | dc86f43cb9f0c9483cdb5fcd470603b91925f209 | 2360 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/runtime.mjs | 5ce146776db9718bcb53c481f086e18e0b8484fe | 3225 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/runtime.test.mjs | aa09dd96eee16eaa785875bfa69c4294ece2e422 | 2599 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/smoke-worker.mjs | 194d615cd99d578cccb3bc48edb5c0908fd23714 | 5617 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/stripe-live-link-audit-2026-11-29.json | 8298bcf7972ba78727aa224a0f933d6234964d68 | 4528 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/supplier-discovery-2026-11-29.json | 3d064f3d70d5b704640a73f79a0e5d67afe49a05 | 55036 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/supplier-verification-queue.json | f3434d25ace39a327f4f3acec59ae2fa30f0f301 | 39015 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/unified-sourcing-queue-2026-11-29.json | de0eb35cd9c862d757a82a57656d7870076cd6a6 | 125557 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/validate.mjs | a04f6d7b7bf9bfd2aa6af91923746067002f3d48 | 3163 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/validate.test.mjs | c9f7b8b9555a445ecf5ec6418131e6d35d10a220 | 3387 | NOT RUN — deployed bytes/mapping absent |
| catalog-intake/vistashops-public-candidates-2026-11-29.json | 8e9f8dda37ac2060a8169c6dddbd45f4dbd725f0 | 152134 | NOT RUN — deployed bytes/mapping absent |
| docs/automatic-product-publication.md | c54de3248b041a8c1492544d5c0597ca59bd9a56 | 1500 | NOT RUN — deployed bytes/mapping absent |
| docs/everyday-house-design-system.md | 2ee7c65b7d8c528e5b9f06b7ce3b7eed740a5af4 | 955 | NOT RUN — deployed bytes/mapping absent |
| docs/merchandise-rights.md | 7de4e1ed0ba666328ab2906c90e2b4bcc6d08594 | 1845 | NOT RUN — deployed bytes/mapping absent |
| docs/product-photography-policy.md | ecc1c68f49f665363c6f1793bf058e5ab357c07d | 1374 | NOT RUN — deployed bytes/mapping absent |
| docs/release-20261126-pass-1.md | a2e73962659a97a8ce37da285efdcdbbed1c5344 | 2782 | NOT RUN — deployed bytes/mapping absent |
| docs/release-20261126-pass-6.md | 552bbf430af51494766e14dbef975c9abf42af00 | 2059 | NOT RUN — deployed bytes/mapping absent |
| docs/release-supplier-photo-restoration-20261126.md | 4755f4a35ac4c40d38beee79308d243e0678db16 | 640 | NOT RUN — deployed bytes/mapping absent |
| docs/sourcing-evidence-handoff-20261126.md | 113a538a4ef684b0f12a401121a962f710acd1c1 | 902 | NOT RUN — deployed bytes/mapping absent |
| docs/supplier-image-audit.json | 2e86b4f0bb7cf113a4214a92ca4d533979feafb4 | 47028 | NOT RUN — deployed bytes/mapping absent |
| hgd-test-orders.sql | 3e78d70970f3497de1b0b3796beee64cfdb1775d | 1291 | NOT RUN — deployed bytes/mapping absent |
| index.html | 0a979ee5c0d4c5f650db73857cea95cc8552d835 | 261149 | NOT RUN — deployed bytes/mapping absent |
| pages-release.mjs | ceee35aaedec25452a0c7852aa806dc0609767c9 | 955137 | NOT RUN — deployed bytes/mapping absent |

## Next executable recovery, Watt / Veyr

1. Watt on actual upload host locates the original Dec 9 shop direct-upload output directory, exact _worker.js file or multipart module package, route/static asset manifest if present, upload transcript/command and recorded source working tree or commit/diff. Pin source host path, timestamp, original file inventory and SHA-256 per raw file (do not normalize or rebuild). If provider-supported authorized exact artifact export exists, use it instead; no access bypass or credential transfer. Provide privately to Veyr, along with provenance tying upload to Pages 3bc95cdf and v51 1453c6f9. If unavailable, report exact missing artifact and owner; ETag alone cannot establish parity.
2. Veyr records entry/module types, names/count, byte lengths and SHA-256, route manifest, actual source inputs, compares to repository main pinned above. Separate generated artifact comparison from source-tree diff; do not claim per-source parity from minified or concatenated output. Identify every exact match, changed file, missing/extra, and unknown; preserve all live changes. Independent clean reconstruction only when recipe/input source recovered and authorized; compare package bytes and runtime/bindings. Do not touch live deployment.
3. Source closure only after exact artifact inventory, source mapping and comparison receipts are complete. Current status metadata identity PASS; artifact recovery HOLD; module hashes NOT RUN; file-by-file deployed diff NOT RUN. No privacy dependency for recovery. Privacy publication separately requires Bryan approval; footer candidate and Jr 0/40 remain held. No build, upload, promotion or merge authorized by this receipt.

## Ah Crap cross-lane receipt

Fresh Cloudflare read: ahcrap-public-accessibility active d2de4ec6-813d-4f24-9c95-e7da92d11508, 2026-12-10T15:29:24.81539Z, v60 f003128a-9108-4274-8ea3-1929ba58348f 100%, v61 8ccd28e3-a423-4aeb-aff0-ed2e3f8d7fa3 explicitly 0%; previews disabled. Prior write succeeded before YepCode transport verification expired. No repeat registration or promotion. Header Cloudflare-Workers-Version-Overrides: ahcrap-public-accessibility="8ccd28e3-a423-4aeb-aff0-ed2e3f8d7fa3" applied to canonical /pricing, /book?service=pet&frequency=weekly&route_offer=weekly and /assets/guided-intake.js?v=20261130g. Expected candidate-specific pricing CTA contains route_offer=weekly; candidate JS contains offerQuery.get('route_offer')==='weekly' and full approved conditional copy; ordinary v60 lacks these additions. Existing x-ac-guided-release marker alone cannot distinguish versions. Watt must confirm actual response status/body/header and negative control, then Jr executes independent 390px check; NOT RUN until candidate demonstrably served. No promotion before Jr PASS; v60 rollback.

Board carried forward: v176 100%, matrix 74395f64 receipt b69c0c35 0/13 O01 first; canonical 0/10 checklist 65b97ec0, parity 82/83, auth 0/11 NOT RUN; Watt legacy export and equivalence decision pending; GA4 closed; December $395 and lifetime $2,380.99 reported.
