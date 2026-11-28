# Home Gadget Deals brand site

The `homegadgetdeals-main` Pages project serves the brand, discovery, and editorial experience on the apex domain. The `homegadgetdeals` project serves The Everyday House on the shop subdomain. Keep each project and its assigned domains paired.

The main site is a self-contained Cloudflare Pages Worker. It does not call the shop or supplier sites to render. The generated architectural illustration imagines an arrival room for The Everyday House. The worker serves the 720px and 1360px versions from the same origin.

Build the exact checked-out commit with:

```sh
node main-site/build.mjs ../brand-dist
```

Deploy that directory as an advanced-mode Pages release to the existing `homegadgetdeals-main` project. Use a branch name other than the configured production branch `main-site` for a preview. Verify the release SHA header, home page, illustration, robots directives, redirects, and shop links on the preview before a production release.
