# Home Gadget Deals brand site

The `homegadgetdeals-main` Pages project serves the brand, discovery, and editorial experience on the apex domain. The `homegadgetdeals` project serves The Everyday House on the shop subdomain. Keep each project and its assigned domains paired.

The main site is a self-contained Cloudflare Pages Worker. It does not call the shop or supplier sites to render. The original Material Studies studio illustration is sourced from the storefront repository's `art/studio-still-life-03.jpg.b64` and is labeled as an illustration on the page.

Build the exact checked-out commit with:

```sh
node main-site/build.mjs ../brand-dist
```

Deploy that directory as an advanced-mode Pages release to the existing `homegadgetdeals-main` project. Use a branch name other than the configured production branch `main-site` for a preview. Verify the release SHA header, home page, illustration, robots directives, redirects, and shop links on the preview before a production release.
