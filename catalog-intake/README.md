# Catalog intake (Muse/Watt)

Run `node catalog-intake/validate.mjs` against the seeded file, or pass a candidate JSON file. This is a staging contract only; it does not change storefront rendering, live Stripe settings, or approvedForSale. Existing catalog is seeded as candidates with no invented evidence.

Muse should discover supplier listings through authorized access, deduplicate by exact listing and variant, append normalized candidates, document timestamped stock, shipping, total cost, rights, fulfillment and checkout evidence, then open a PR. A separate reviewer approves sale eligibility. Never infer evidence from a generic AliExpress shell, price-history archive or a product image alone. A rendered AliExpress Choice pooled offer may be the source of record for a Choice SKU only when the actual offer seller, exact selectable variant, repeat-buyer price, stock, destination-specific delivery and source timestamp are recorded together; a generic shell, redirect or promotional teaser alone is not evidence. This does not waive photography, margin, fulfillment or payment verification. Prices are integer USD cents. Contribution = retail less unit cost, shipping, duties, fees and returns reserve. A positive amount is necessary, not sufficient; a business margin threshold still needs approval. Seven-day freshness is a proposed initial upper bound; recheck availability before publication and periodically thereafter. Do not put credentials or customer data in this file. No purchasing or charge creation by the intake job.

Next implementation: generate all catalog surfaces from one canonical product data source (product details, room assignments, catalog, search, comparison, sitemap, schema and checkout) and migrate existing runtime without changing production purchase behavior silently. Use preview and an independent reviewer; keep test checkout isolated. Do not merge until the existing release and data model are reconciled.

### Payment evidence and tests

For approval, `evidence.paymentPageCheckedAt` must accompany a verified `evidence.payment` object: `url` (exact checkout URL), `active: true`, `liveMode: true`, `productId` (matched catalog ID), `amountCents` (exact retail cents), `currency: "USD"`, `merchant` (verified merchant identity), and `sourceRef` (HTTPS reference to authorized evidence). These are reviewer attestations, not automatic proof that a payment page is correct. A generic Stripe shell or timestamp alone is insufficient. Never enter fabricated values to pass validation. Use authorized account metadata or a fully rendered checkout and match the merchant, price, product, currency and live status without charging.

Run regression tests with `node --test catalog-intake/validate.test.mjs`. Fixtures are synthetic and must never be published or charged.

### Staged catalog compilation

Run `node catalog-intake/generate.mjs catalog-intake/products.json /tmp/hgd-catalog-stage` and `node --test catalog-intake/*.test.mjs` from the repository root. This writes a sanitized catalog.json in the staging destination only. It reconciles existing guide IDs, merchandise cards, prices, checkout URLs, supplier photo provenance and room membership; a mismatch stops compilation. The output contains guide copy, room memberships, search terms, canonical routes, sitemap entries and Product/ItemList schema without offers or private supplier/payment data. New intake candidates remain internal until their presentation metadata and publishing rules are integrated. All exported order states remain paused, even if the input includes a reviewed record. The storefront worker does not consume this manifest yet; do not deploy it as a production catalog. Next: migrate public presentation fields to canonical records, attach verified photography and room geometry placements, implement runtime rendering in preview, and independently exercise all public surfaces before replacing legacy definitions.

### Runtime migration bridge

The Pages build now validates and compiles the intake ledger, then feeds the manifest into the legacy renderer at build time. The bridge replaces guide data, retail identity and prices, room membership and sitemap inputs while retaining the original curated room order, artwork, card layout, private checkout configuration and empty live-sale gate. It fails if the existing IDs, order, guide copy, retail fields, rooms or release gate drift. No new products or archived records are allowed through this parity-only bridge. Run `node --test catalog-intake/*.test.mjs` and `node build-pages.mjs /tmp/hgd-pages-preview`. A native build, asset delivery and independent browser preview are required before release. This is not yet arbitrary product-page generation: the next migration must add canonical presentation fields (card copy, specs, fit, category, photos, related items, field notes and placement coordinates) and remove the exact-legacy parity constraint under preview tests.

### New-product renderer proof

`preview-candidate.mjs` accepts a synthetic `qa-*` candidate with structured presentation fields and no supplier or checkout URL, and uses the existing card and detail-page renderer to produce isolated QA HTML. The fixture demonstrates a fourteenth record without editing the original templates. Run `node --test catalog-intake/preview-candidate.test.mjs`. This harness does not write to the production catalog, produce a deployable worker, create public routes, or modify 3D placement. Candidate input rejects markup, missing presentation fields, non-QA IDs and any checkout or supplier claim. The resulting page is marked noindex; do not upload it to a public site. Real-product publication requires the next canonical presentation migration, evidence gates, safe asset handling, geometry validation and release approval.

### Scalable publication bridge (2026-11-29)
`expand.mjs` is called by staging generation and Pages build. Existing legacy products are preserved. Additional canonical intake records stay private unless `publication: {state: "reviewed", reviewer, at}` is present, status is review/approved/paused, exact pinned supplier variant and approved photo URLs match a supported AliExpress or CJ source, image rights and source evidence are fresh, and `presentation` contains category/use/fit/limit/spec/intro/title/different, related existing product ID, three fieldNotes and three [heading, text] sections. The module generates cards, guides, room assignments and image recovery configuration; existing compile/runtime validation and the empty live-sale gate remain active. CJ publication requires provider `CJdropshipping`, exact listing ID and product URL, SKU, pinned variant, verified image rights and fresh reviewer evidence. Only approved raster URLs from the explicitly supported supplier CDNs are accepted. No discovery-only record can be published. Existing AliExpress records remain supported. Test fixtures are synthetic and must never be added to products.json. Run `node --test catalog-intake/*.test.mjs`, the native build and browser smoke before release. The 500-record stress test is an architectural test, not evidence of available inventory or mobile performance.

### CJ bulk discovery
Run `node catalog-intake/cj-discovery.mjs /tmp/cj-discovery.json 500 1` with `CJ_ACCESS_TOKEN` already supplied securely in the process environment. Do not paste or commit credentials. Twelve keyword searches request 50 products each, filtered by CJ trending flag, US warehouse and reported verified inventory, then deduplicated and sorted by merchant listing count. More pages may be requested within the API quota. Output is private discovery only; it never modifies products.json or checkout. CJ merchant listing counts are not consumer sales or keyword search volume. Each chosen SKU still needs exact variant, current inventory/shipping costs, photo rights and reviewed publication. See https://developers.cjdropshipping.com/en/api/api2/api/product.html .

### Live-sale authorization (2026-12-02)

Bryan Leonard authorized live sale for evidence-complete records on
2026-12-02. Seven intake records carry full evidence, verified Stripe
payment links and reviewer approval in `products.json`; the four legacy
products with pinned variants and verified payment evidence (Sunset Glow,
SpinScrub Pro, DryDeck, SinkCaddy Pro) are approved in the template's
`approvedForSale` gate in `pages-release.mjs`. The gate must remain a
frozen object literal; expand/runtime/preview checks verify the frozen
gate exists, not that it is empty. Merchandise rights are attested on the
catalog-wide basis documented in `docs/merchandise-rights.md`. All other
products remain paused: unpinned variants or unpublished photography keep
their checkout suppressed by design. Production is a direct upload of the
built worker to the Cloudflare Pages project `homegadgetdeals` (the
project is not GitHub-connected); see
`~/workspace/dropship-ecom/PUBLISH-PROCEDURE.md` for the repeatable flow.
