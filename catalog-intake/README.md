# Catalog intake (Muse/Watt)

Run `node catalog-intake/validate.mjs` against the seeded file, or pass a candidate JSON file. This is a staging contract only; it does not change storefront rendering, live Stripe settings, or approvedForSale. Existing catalog is seeded as candidates with no invented evidence.

Muse should discover supplier listings through authorized access, deduplicate by exact listing and variant, append normalized candidates, document timestamped stock, shipping, total cost, rights, fulfillment and checkout evidence, then open a PR. A separate reviewer approves sale eligibility. Never infer evidence from a generic AliExpress shell, price-history archive or a product image alone. Prices are integer USD cents. Contribution = retail less unit cost, shipping, duties, fees and returns reserve. A positive amount is necessary, not sufficient; a business margin threshold still needs approval. Seven-day freshness is a proposed initial upper bound; recheck availability before publication and periodically thereafter. Do not put credentials or customer data in this file. No purchasing or charge creation by the intake job.

Next implementation: generate all catalog surfaces from one canonical product data source (product details, room assignments, catalog, search, comparison, sitemap, schema and checkout) and migrate existing runtime without changing production purchase behavior silently. Use preview and an independent reviewer; keep test checkout isolated. Do not merge until the existing release and data model are reconciled.

### Payment evidence and tests

For approval, `evidence.paymentPageCheckedAt` must accompany a verified `evidence.payment` object: `url` (exact checkout URL), `active: true`, `liveMode: true`, `productId` (matched catalog ID), `amountCents` (exact retail cents), `currency: "USD"`, `merchant` (verified merchant identity), and `sourceRef` (HTTPS reference to authorized evidence). These are reviewer attestations, not automatic proof that a payment page is correct. A generic Stripe shell or timestamp alone is insufficient. Never enter fabricated values to pass validation. Use authorized account metadata or a fully rendered checkout and match the merchant, price, product, currency and live status without charging.

Run regression tests with `node --test catalog-intake/validate.test.mjs`. Fixtures are synthetic and must never be published or charged.
