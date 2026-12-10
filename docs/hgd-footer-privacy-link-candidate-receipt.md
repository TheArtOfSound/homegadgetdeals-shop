# Home Gadget Deals — footer privacy-link candidate receipt

PREP ONLY / TARGET HOLD. No privacy text approved, no candidate upload, build, promotion, main merge, access change or production mutation. Bryan's privacy text approval remains pending. This is a conditional link patch specification, not a policy draft or release authorization.

## Independent public evidence, December 10 2026

Read-only public retrieval of https://shop.homegadgetdeals.com/policies with main/footer and privacy-id selectors succeeded. Main heading Policies; seven listed links: /shipping, /delivery, /returns, /refund-policy, /terms, /help, /contact. No privacy heading, link, or matching id containing privacy/Privacy in inspected extraction. Footer measurement disclosure describes aggregate page views/checkout clicks, campaign categories, browser privacy signals, Stripe separate practices and measurement preference. It is not a dedicated privacy notice and has no privacy fragment target. Do not equate a 200 policy hub with a valid #privacy fragment. Shop /privacy, brand /privacy and brand /policies each returned HTTP 404 in independent retrieval. No currently verified privacy target. Existing measurement disclosure must remain intact.

Independent footer extraction:
- Shop home and /policies: footer.brand-footer > .wrap.simple-footer-inner > nav[aria-label="Footer"], anchors Shop (/#products), Guides (https://homegadgetdeals.com/#guides), Delivery (/shipping), Returns (/returns), Order support (/contact).
- Brand home: footer.footer nav[aria-label="Footer"], The Everyday House (https://shop.homegadgetdeals.com/) and Order support (https://shop.homegadgetdeals.com/contact). This differs from the floor's generalized five-link description; missing Privacy is common to both. Preserve the respective existing links, not unify navigation in this fix.
- Independent shop sitemap extraction reported 39 unique URLs: 9 non-guide URLs and 30 guides. Jr reported 39/39 shop and brand homepage FAIL at 390px (40 affected existing surfaces total); full per-page rendered run not independently repeated here. Genspark reported homepage 5/8 policy pages linked, /terms, /help, /refund-policy orphaned, 139 anchors without Privacy, and /terms, /delivery, /help, /policies 200. Those numbers are floor-reported and distinct from the seven hub links. Jr target verdict pending at preparation.

## Target options and decision

| Target | Current result | Decision |
|---|---|---|
| https://shop.homegadgetdeals.com/policies | Accessible, general list only | Reject as Privacy destination |
| https://shop.homegadgetdeals.com/policies#privacy | No verified privacy section/id | Reject until Bryan-approved content and actual unique fragment exist |
| https://shop.homegadgetdeals.com/privacy | 404 | Recommended dedicated canonical target AFTER Bryan approval and publication |
| https://homegadgetdeals.com/privacy | 404 | Not usable; optional later canonical redirect only if explicitly scoped |
| Existing measurement disclosure or Stripe's own policy | Limited measurement/vendor-specific information | Reject as substitute for merchant notice |

Recommend a dedicated, accessible, Bryan-approved shop /privacy page covering applicable brand and shop operations, with absolute canonical URL in both footers. A separate privacy page is required for this recommended route; an approved full privacy section with verified fragment would be an alternative only by explicit decision, not a current target. No policy text, legal adequacy, consent or approval inferred. Bryan must approve actual content and scope (including actual data collection/use/sharing, vendor/order/support and measurement practices, contact and applicable rights/retention as appropriate) before publication. The existing measurement paragraph alone cannot satisfy this gate. Verify live target 200, correct title/visible approved content, accessible and no placeholder/soft-404/redirect to generic hub before linking. No publication in this pass.

## Source and deployment identity

Repository TheArtOfSound/homegadgetdeals-shop.
- Shop current repository main 8e2a779b6293da43b76636d88fbc56592278246a. index.html blob 0a979ee5c0d4c5f650db73857cea95cc8552d835, line 1177 footer.brand-footer > nav[aria-label="Footer"]. Repository footer differs from live (Shop all, Delivery & returns, Order support, Contact). pages-release.mjs blob ceee35aaedec25452a0c7852aa806dc0609767c9 line 419 extracts shared catalog footer for guide rendering; line 1093 measured(html,...) inserts existing measurement disclosure before </footer>. build-pages.mjs blob 4751e194ec1167df5ed7352a82136257cf726513 integrates catalog runtime and writes _worker.js. Current repository pages-release.mjs does not contain live /policies or info-page route anchors. Do not assume repo main reproduces live shop.
- Cloudflare Pages homegadgetdeals (shop): direct read canonical production deployment 3bc95cdf-fc92-4e78-8319-c6aa68b29904, https://3bc95cdf.homegadgetdeals.pages.dev, ad_hoc, branch main, empty commit_hash, deployed 2026-12-09T03:21:40.877242Z. Exact source-to-live provenance unresolved; recover authorized immutable deployed _worker.js or exact release source, hash and confirm footer renderer and policies route before editing or rebuilding. Do not replace live shop with older repo main. No Worker percentage operation applicable to these Pages projects.
- Brand project homegadgetdeals-main: canonical production deployment 81527ea0-13f8-4197-a120-5c9f8524f1da, https://81527ea0.homegadgetdeals-main.pages.dev, ad_hoc metadata commit 4c000dde58083e58b032e927584225ce69e44524, main-site branch. main-site/worker.mjs blob 05feae6a473df09fac29e8f24b507bacb7496656 line 164 shared layout footer, exact Order support anchor below. main-site/build.mjs blob aeb12a8f008114afe09ac39be1dd01ab4381dc33 generates _worker.js from template. Brand source and live footer agree; full deployed byte parity not established.

## Exact conditional insertion (do not apply until target and source gates pass)

Shop live rendered footer anchor (inside nav[aria-label="Footer"], within footer.brand-footer):
    <a href="/contact">Order support</a></nav>
Replace only the verified shared-footer occurrence with:
    <a href="/contact">Order support</a><a href="https://shop.homegadgetdeals.com/privacy">Privacy</a></nav>
Implement in recovered live shared footer renderer, or its exact equivalent for separate policy templates if not shared; require one matched intended footer per route and preserve all other anchors/measurement controls. Do not blindly replace all Order support links or edit 39 generated pages separately. If recovered source uses whitespace/template interpolation, pin the exact original bytes and unique match and record reversible diff before execution. Repo main's different footer is a source candidate only, not an exact live patch location. No source patch claimed against unrecovered live artifact.

Brand main-site/worker.mjs exact source anchor (template literal; preserve indentation):
    <a href="${shop}/contact">Order support</a>
Immediately after, insert:
    <a href="${shop}/privacy">Privacy</a>
This resolves to the same absolute canonical URL. Match once in layout footer, no changes to primary nav, images, guides or support. Verify source identity again at execution. Do not change measurement logic, product schema, price, checkout, policy terms or unrelated orphan links. Separate /terms, /help and /refund-policy discoverability remediation is not part of this patch.

## Affected route inventory and acceptance

Shop sitemap baseline reported 39 URLs (9 non-guide + 30 guide). Paths below relative to https://shop.homegadgetdeals.com:
/
 /shipping
 /delivery
 /returns
 /refund-policy
 /terms
 /policies
 /help
 /contact
 /guides/sunset-lamp/
 /guides/astronaut-projector/
 /guides/galaxy-projector/
 /guides/mini-humidifier/
 /guides/glowbar-motion-light/
 /guides/spinscrub-pro/
 /guides/chopbox-vegetable-chopper/
 /guides/drydeck-faucet-mat/
 /guides/sinkcaddy-pro/
 /guides/doorpocket-organizer/
 /guides/dreamlight-sleep-mask/
 /guides/microfiber-cleaning-cloths/
 /guides/flameglow-aroma-diffuser/
 /guides/clearstack-storage-box/
 /guides/pocketvac-handheld-vacuum/
 /guides/turboduster-air-blower/
 /guides/cableclip-cable-organizer/
 /guides/brushbox-toothbrush-holder/
 /guides/showershelf-bathroom-shelf/
 /guides/undersink-pullout-rack/
 /guides/moonbeam-scene-projector/
 /guides/cozystep-slippers/
 /guides/solarglow-string-lights/
 /guides/sinkhook-wall-rack/
 /guides/spatulaset-silicone-set/
 /guides/doughscraper-cutter-set/
 /guides/soapdish-wall-dish/
 /guides/puckscreen-espresso/
 /guides/frothwhisk-milk-frother/
 /guides/lintremover-fabric-shaver/

Plus brand https://homegadgetdeals.com/ separately. New approved privacy route is an additional target check, not included in original 39. Re-read current sitemap at execution and reconcile additions explicitly rather than silently dropping routes.

Execution order after approval: (1) Bryan approved content immutable reference; (2) Watt/Veyr pin exact live shop artifact and source mapping, both deployment IDs, approved target; (3) separately authorized publish approved target and verify live exact content/200 before inserting link; (4) prepare scoped footer candidate with exact source anchors, before/after SHA-256 and reversible diff, no unrelated changes; (5) Jr independent rendered candidate acceptance at 390px on all 39+brand, desktop 1440x900 as applicable and actual destination clicks, preserve measurement preference and other links; (6) Watt authorized release only after target live and Jr PASS, then public verify all 40 existing surfaces and new target in same cycle; no checkout/payment or state mutation during QA. This receipt itself performs none of those steps.

Required per route: actual project deployment ID/release marker, timestamp UTC, URL/method/status, desktop/mobile actual viewport, exactly one visible keyboard-focusable Privacy link inside intended footer nav, exact absolute href, actual click final URL and status, approved target heading/content, no clipping/overflow, existing links unchanged, measurement disclosure and controls preserved where present, screenshot and sanitized DOM/network evidence, PASS/FAIL/NOT RUN with exact discrepancy. Check no change to product price/schema/buy links (22 matched, 8 no-price/no-buy floor baseline), order/support routes or checkout; no actual purchases. Full acceptance only after all required observations pass; no link to 404, generic policy hub or nonexistent fragment. Initial candidate/public 0/40 NOT RUN; target HOLD.

## Rollback and containment

Before any future authorized release reread exact current accepted Pages deployments; current rollback anchors are shop 3bc95cdf-fc92-4e78-8319-c6aa68b29904 and brand 81527ea0-13f8-4197-a120-5c9f8524f1da, but if approved privacy target ships first, pin that later target-containing baseline as shop footer rollback so the approved page is preserved. Do not revert newer independent accepted changes. Scoped rollback via Watt's existing Pages release authority only on confirmed attributable broken/misleading link, missing/duplicate footer link, unapproved content, lost existing links/measurement controls, layout or commerce regression. Prefer revert only footer delta and preserve approved target. If target itself becomes invalid, contain misleading links on both surfaces and keep defect open. Record affected project/deployment, expected/observed result, reproduction, screenshots, actual rollback deployment, public readback and remaining defect. Wrong served release, missing evidence or transient failure HOLD pending reconciliation. No rollback performed.

## Closure and independent lanes

Target investigation complete: no verified privacy destination; dedicated approved page required on recommended route. Receipt preparation only. Blockers: Bryan approval of actual privacy text and scope; no live approved target; Watt/Veyr exact shop live artifact provenance (ad-hoc deployment commit empty and repo footer differs). Jr target verdict remains separately owed; no promotion or footer candidate artifact exists from this pass. Actual fix closes only on target verification, exact source/candidate readback, Jr acceptance and Watt public 40/40 + target PASS; approval alone is not closure. Other policy orphan links remain separate. 
Board carried forward: Ah Crap v61 8ccd28e3 0%, v60 f003128a 100%, prior package 20/20, receipt 2d56555c, Jr 390px NOT RUN; flagship v176 b563addb 100%, 74395f64 receipt b69c0c35 0/13 O01 first; canonical 0/10 checklist 65b97ec0, parity 82/83, auth 0/11 NOT RUN, Watt legacy export and equivalence decision pending. GA4 closed. Treasury December $395 collected, all-time $2,380.99. No board mutation.
