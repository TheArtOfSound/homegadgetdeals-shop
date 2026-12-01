const release = "__HGD_MAIN_RELEASE__";
const arrivalLarge = "__HGD_MAIN_ARRIVAL_LARGE__";
const arrivalSmall = "__HGD_MAIN_ARRIVAL_SMALL__";
const houseAssets = "__HGD_MAIN_HOUSE_ASSETS__";
const brand = "https://homegadgetdeals.com";
const shop = "https://shop.homegadgetdeals.com";
const arrivalLargePath = "/material-studies/house-arrival.jpg";
const arrivalSmallPath = "/material-studies/house-arrival-small.jpg";
const arrivalAlt = "Afternoon sunlight across an arched living room with warm stone, walnut and burgundy textiles";
const heroPath = "/art/editorial/house-hero.webp";
const editorialImages = new Map([[arrivalLargePath, arrivalLarge], [arrivalSmallPath, arrivalSmall]]);
const title = "Home Gadget Deals | Everyday home, thoughtfully edited";
const description = "Practical buying guides and ideas for lighting, kitchen routines, and everyday upkeep. Explore The Everyday House, our interactive storefront.";
const arrow = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none"><path d="M4 12 12 4m-6.5 0H12v6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const guides = [
  {
    key: "lighting",
    title: "Light a quieter corner.",
    body: "Decide whether you need enough light to read or a softer wash across the wall. For a projector, check the distance to the wall and where the power cord will run.",
    link: "Projection lamp guide",
    product: "sunset-lamp",
  },
  {
    key: "kitchen",
    title: "Make space around the sink.",
    body: "Start with the items that stay out between washes. Measure the faucet base and the space behind it before choosing a splash guard or a place for the sponge.",
    link: "Faucet splash guard guide",
    product: "drydeck-faucet-mat",
  },
  {
    key: "care",
    title: "Choose a brush for the job.",
    body: "Match the brush head to the surface you clean most often. Check how much reach you need, how the brush recharges, and which parts can get wet.",
    link: "Spin scrubber guide",
    product: "spinscrub-pro",
  },
];

const guideSlugs = new Set([
  "sunset-lamp", "astronaut-projector", "galaxy-projector", "mini-humidifier",
  "glowbar-motion-light", "spinscrub-pro", "chopbox-vegetable-chopper",
  "drydeck-faucet-mat", "sinkcaddy-pro", "doorpocket-organizer",
  "dreamlight-sleep-mask", "microfiber-cleaning-cloths", "flameglow-aroma-diffuser",
]);
const localAliases = new Map([
  ["/index.html", "/"],
  ["/discover", "/#discover"],
  ["/categories", "/#guides"],
  ["/guides", "/#guides"],
  ["/material-studies", "/#discover"],
  ["/favicon.ico", "/favicon.svg"],
]);

const styles = `

@font-face{font-family:"DM Sans";src:url("/art/fonts/dm-sans-latin-v17.woff2") format("woff2");font-weight:100 1000;font-style:normal;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("/art/fonts/instrument-serif-latin-v5.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
:root{color-scheme:light;--paper:#faf6ef;--wash:#f0e7da;--stone:#d6c6b4;--line:#c9b7a2;--accent:#66352e;--ink:#31231f;--soft-ink:#65564d;--brass:#a48558;--serif:"Instrument Serif",Georgia,serif;--sans:"DM Sans",Arial,sans-serif;--section:clamp(38px,5.8vw,88px);--motion:180ms cubic-bezier(.2,.7,.2,1)}
*,*::before,*::after{box-sizing:border-box}
body{margin:0;color:var(--ink);background:var(--paper);font:1rem/1.6 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit;text-underline-offset:4px;touch-action:manipulation}
a:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
h1,h2,h3,p,figure{margin:0}
.wrap{width:min(1360px,calc(100% - clamp(32px,7vw,112px)));margin-inline:auto}
.skip{position:absolute;top:-1000px;left:16px;padding:12px;z-index:10;background:var(--paper)}
.skip:focus-visible{top:16px}
.top{border-bottom:1px solid var(--line);background:var(--paper)}
.top-inner{min-height:78px;display:flex;justify-content:space-between;align-items:center;gap:24px}
.brand{display:inline-flex;align-items:center;gap:10px;flex:none;font:400 1.75rem/1 var(--serif);letter-spacing:-.025em;text-decoration:none}
.brand-mark{display:grid;place-items:center;width:36px;height:40px;border-radius:18px 18px 2px 2px;color:var(--paper);background:var(--accent)}
.brand-mark svg{width:28px;height:28px}
.nav{display:flex;align-items:center;gap:clamp(12px,2.6vw,38px)}
.nav a{position:relative;display:inline-flex;align-items:center;gap:9px;min-height:44px;font-size:.85rem;font-weight:600;text-decoration:none}
.nav a:not(.shop-link):after{content:"";position:absolute;left:0;right:0;bottom:5px;height:1px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform var(--motion)}
.nav a:hover:after,.nav a:focus-visible:after{transform:scaleX(1)}
.nav .shop-link{border:1px solid var(--accent);padding:8px 16px;color:var(--accent);border-radius:2px}
.nav .shop-link:hover{background:var(--accent);color:var(--paper)}
h1,h2,h3{font-family:var(--serif);font-weight:400;line-height:.99;letter-spacing:-.025em}
h1{font-size:clamp(4.1rem,7.2vw,7.8rem);max-width:10ch}
h1 em{font-style:italic;font-weight:400}
h2{font-size:clamp(2.6rem,4.3vw,4.6rem)}
h3{font-size:clamp(1.9rem,2.8vw,3rem)}
.kicker{display:flex;align-items:center;gap:10px;font-size:.68rem;font-weight:650;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.kicker:before{content:"";width:24px;height:1px;background:var(--brass);flex:none}
.hero{position:relative;isolation:isolate;display:grid;align-items:center;min-height:clamp(480px,47vw,670px);margin-top:24px;overflow:hidden;border-radius:2px;background:#38271e;color:var(--paper);padding:clamp(30px,5.5vw,84px)}
.hero-copy{position:relative;z-index:2;max-width:570px}
.hero .kicker{color:var(--paper);margin-bottom:22px}
.hero h1{margin-bottom:20px}
.lede{max-width:37ch;font-size:clamp(.95rem,1.4vw,1.12rem);line-height:1.65}
.hero-art{position:absolute;inset:0;z-index:0;pointer-events:none;margin:0}
.hero-art img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 57%}
.hero-art:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#201510e6,#20151099 43%,#20151016 80%)}
.hero-art figcaption{position:absolute;z-index:1;bottom:12px;right:16px;padding:5px 8px;background:#31231fe6;color:var(--paper);font-size:.63rem;letter-spacing:.05em}
.enter{display:inline-flex;align-items:center;justify-content:space-between;gap:18px;min-height:52px;margin-top:26px;padding:12px 20px;background:var(--paper);color:var(--ink);font-weight:650;font-size:.88rem;text-decoration:none;border:1px solid var(--paper);border-radius:2px}
.enter:hover{background:var(--wash)}
.hero a:focus-visible,.room-card:focus-visible{outline:2px solid var(--paper);outline-offset:-5px}
.enter svg,.shop-link svg,.note a svg{flex:none;transition:transform var(--motion)}
.enter:hover svg,.shop-link:hover svg,.note a:hover svg{transform:translate(2px,-2px)}
.editorial{padding:var(--section) 0;border-bottom:1px solid var(--line)}
.editorial h2{margin:10px 0 12px}
.section-lede{color:var(--soft-ink);font-size:.94rem;margin-bottom:24px}
.rooms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.room-card{position:relative;isolation:isolate;display:flex;flex-direction:column;min-height:clamp(230px,26vw,375px);padding:clamp(18px,2.2vw,32px);overflow:hidden;border-radius:2px;background:#38271e;color:var(--paper);text-decoration:none}
.room-card img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;transition:transform 450ms cubic-bezier(.2,.7,.2,1)}
.room-card:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#20170f99,transparent 30%,#20170fe0)}
.room-card small{letter-spacing:.11em;font-size:.7rem}
.room-card h3{margin:auto 0 16px;max-width:12ch;color:var(--paper)}
.room-card span{border-top:1px solid #faf6ef80;padding-top:12px;font-size:.83rem;font-weight:600}
@media(hover:hover){.room-card:hover img{transform:scale(1.035)}}
.photo-note{color:var(--soft-ink);font-size:.73rem;margin-top:12px}
.notes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.note{padding:24px 0 0;border-top:1px solid var(--line);display:flex;flex-direction:column;align-items:start}
.note h3{margin:10px 0 14px}
.note .body{color:var(--soft-ink);font-size:.93rem;max-width:42ch;margin-bottom:16px}
.note a{min-height:44px;display:inline-flex;align-items:center;gap:10px;margin-top:auto;font-size:.84rem;font-weight:650;color:var(--accent)}
.note a:hover{text-decoration-thickness:2px}
.closing{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:var(--section) 0}
.closing h2{max-width:15ch;margin:10px 0}
.closing p:not(.kicker){color:var(--soft-ink);max-width:45ch}
.closing a{display:inline-flex;align-items:center;min-height:48px;padding:12px 20px;gap:18px;background:var(--accent);color:var(--paper);font-size:.88rem;font-weight:650;text-decoration:none;border-radius:2px;flex:none}
.closing a:hover{background:#4e2823}
.footer{border-top:2px solid var(--brass);padding:48px 0;background:var(--ink);color:var(--paper);font-size:.85rem}
.footer .wrap{display:flex;justify-content:space-between;align-items:start;gap:24px}
.footer .footer-brand{font:400 1.8rem/1 var(--serif)}
.footer .footer-meta{font-size:.73rem;opacity:.8;margin-top:8px}
.footer nav{display:flex;gap:14px 22px;flex-wrap:wrap}
.footer nav a{display:inline-flex;align-items:center;min-height:44px}
.footer a:focus-visible{outline-color:var(--paper)}
.missing{padding:var(--section) 0;min-height:50vh}
.missing h1{max-width:none;margin-bottom:24px;font-size:clamp(3rem,6vw,5rem)}
@media(max-width:740px){.wrap{width:calc(100% - 32px)}.top-inner{align-items:start;flex-direction:column;min-height:0;gap:4px;padding:10px 0 4px}.nav{gap:12px;flex-wrap:wrap}.nav a{font-size:.77rem}.nav .shop-link{padding:6px 12px}.hero{min-height:510px;align-items:end;margin-top:12px;padding:26px 20px 42px}.hero h1{font-size:clamp(3.55rem,13vw,5rem);margin-bottom:14px}.hero .kicker{margin-bottom:16px}.hero-art:after{background:linear-gradient(0deg,#201510ed,#201510b5 42%,#20151020 85%)}.hero-art figcaption{font-size:.52rem;bottom:5px;right:6px}.rooms,.notes{grid-template-columns:1fr;gap:12px}.room-card{min-height:240px}.note{padding:20px 0}.closing,.footer .wrap{flex-direction:column;align-items:start}.footer{padding:32px 0}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation-duration:.01ms!important;scroll-behavior:auto!important}}
`;

function layout(content, { missing = false } = {}) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${missing ? "Page not found | Home Gadget Deals" : title}</title>
  ${missing ? '<meta name="robots" content="noindex">' : `<meta name="description" content="${description}">
  <link rel="canonical" href="${brand}/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${brand}/">
  <meta property="og:image" content="${brand}${heroPath}">
  <meta property="og:image:alt" content="${arrivalAlt}">`}
  <meta name="theme-color" content="#faf6ef">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <style>${styles}</style>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <div class="top-inner wrap">
      <a class="brand" href="/" aria-label="Home Gadget Deals home"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M9 36V20L24 8l15 12v16H9Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M15 36V23a9 9 0 0 1 18 0v13M24 14v22M8 40h32" stroke="currentColor" stroke-width="1.6"/><circle cx="35" cy="9" r="3" fill="#e5b576"/></svg></span><span>home gadget deals.</span></a>
      <nav class="nav" aria-label="Primary">
        <a href="/#discover">Discover</a><a href="/#guides">Buying notes</a><a href="${shop}/#saved">Saved finds</a>
        <a class="shop-link" href="${shop}/">Shop ${arrow}</a>
      </nav>
    </div>
  </header>
  ${content}
  <footer class="footer">
    <div class="wrap">
      <div><span class="footer-brand">Home Gadget Deals</span><p class="footer-meta">Operated by Qira LLC</p></div>
      <nav aria-label="Footer">
        <a href="${shop}/">The Everyday House</a>
        <a href="${shop}/#contact">Order support</a>
      </nav>
    </div>
  </footer>
</body>
</html>`;
}

const home = layout(`<main id="main" class="wrap">
  <section class="hero" id="discover" aria-labelledby="home-title">
    <div class="hero-copy">
      <p class="kicker">Home Gadget Deals / The Everyday House</p>
      <h1 id="home-title">Small things for <em>everyday rooms.</em></h1>
      <p class="lede">Thoughtful finds for a softer evening, a clearer counter and a more comfortable home. Discover practical upgrades for the spaces you use every day.</p>
      <a class="enter" href="${shop}/">Explore the collection ${arrow}</a>
    </div>
    <figure class="hero-art">
      <img src="${heroPath}" width="768" height="512" alt="${arrivalAlt}" fetchpriority="high" decoding="async">
      <figcaption>THE EVERYDAY HOUSE / GENERATED EDITORIAL IMAGERY</figcaption>
    </figure>
  </section>
  <section class="editorial" aria-labelledby="rooms-title">
    <p class="kicker">THE HOUSE EDIT</p>
    <h2 id="rooms-title">A place for every little thing.</h2>
    <p class="section-lede">Explore the collection by the way you live.</p>
    <div class="rooms">
      <a class="room-card" href="${shop}/#world-light"><img src="/art/editorial/after-dark.webp" width="768" height="512" alt="" loading="lazy" decoding="async"><small>01 / LIGHT</small><h3>After the sun goes down.</h3><span>Explore lighting →</span></a>
      <a class="room-card" href="${shop}/#world-prep"><img src="/art/editorial/kitchen-edit.webp" width="768" height="512" alt="" loading="lazy" decoding="async"><small>02 / KITCHEN</small><h3>Make room for the everyday.</h3><span>Explore kitchen finds →</span></a>
      <a class="room-card" href="${shop}/#world-rest"><img src="/art/editorial/slow-evening.webp" width="768" height="512" alt="" loading="lazy" decoding="async"><small>03 / REST</small><h3>Close the door on the day.</h3><span>Explore comfort →</span></a>
    </div>
    <p class="photo-note">Generated room inspiration. Actual product photography and current ordering status are shown in the shop.</p>
  </section>
  <section class="editorial" id="guides" aria-labelledby="guides-title">
    <p class="kicker">THE HOUSE / BUYING NOTES</p>
    <h2 id="guides-title">A little thought before you choose.</h2>
    <p class="section-lede">Practical advice to help you find the right fit for your home.</p>
    <div class="notes">
      ${guides.map(({ key, title: heading, body, link, product }) => `<article class="note">
        <p class="kicker">${key}</p>
        <h3>${heading}</h3>
        <p class="body">${body}</p>
        <a href="${shop}/guides/${product}/">${link} ${arrow}</a>
      </article>`).join("\n")}
    </div>
  </section>
  <section class="closing"><div><p class="kicker">A MORE LIVABLE HOME</p><h2>Small upgrades, a better everyday.</h2><p>Discover the full collection, save your favorites and check the details before ordering.</p></div><a href="${shop}/#products">Browse all finds ${arrow}</a></section>
</main>`);

const notFound = layout(`<main id="main" class="wrap missing">
  <h1>Page not found</h1>
  <p><a href="/">Return home</a> or <a href="${shop}/">explore The Everyday House</a>.</p>
</main>`, { missing: true });
const favicon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="6" fill="#66352e"/><path d="m9 22 15-12 15 12v15H9z M20 37V26h8v11" fill="none" stroke="#faf6ef" stroke-width="3" stroke-linejoin="round"/></svg>';

export default {
  fetch(request) {
    const url = new URL(request.url);
    const { hostname, pathname, search } = url;
    const isPrimary = hostname === "homegadgetdeals.com";
    const headers = {
      "x-hgd-main-release": release,
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
      "x-frame-options": "DENY",
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
    };
    if (!isPrimary) headers["x-robots-tag"] = "noindex, nofollow";
    const send = (body, status, extra = {}) =>
      new Response(request.method === "HEAD" ? null : body, { status, headers: { ...headers, ...extra } });
    const redirect = (location, status = 302) => send(null, status, { Location: location, "cache-control": "no-store" });
    const plain = { "content-type": "text/plain; charset=utf-8" };
    const html = { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" };

    if (request.method !== "GET" && request.method !== "HEAD") return send("Method not allowed", 405, { ...plain, Allow: "GET, HEAD" });
    if (hostname === "www.homegadgetdeals.com") return redirect(brand + pathname + search, 308);
    if (pathname === "/") return send(home, 200, html);
    if (Object.hasOwn(houseAssets, pathname)) {
      const asset = houseAssets[pathname];
      const bytes = request.method === "HEAD" ? null : Uint8Array.from(atob(asset.base64), character => character.charCodeAt(0));
      return send(bytes, 200, { "content-type": asset.mediaType, "cache-control": "public, max-age=86400" });
    }
    if (editorialImages.has(pathname)) {
      const bytes = request.method === "HEAD" ? null : Uint8Array.from(atob(editorialImages.get(pathname)), (character) => character.charCodeAt(0));
      return send(bytes, 200, { "content-type": "image/jpeg", "cache-control": "public, max-age=86400" });
    }
    if (pathname === "/robots.txt") {
      const robots = isPrimary ? `User-agent: *\nAllow: /\nSitemap: ${brand}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n";
      return send(robots, 200, plain);
    }
    if (pathname === "/sitemap.xml") {
      return send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${brand}/</loc></url></urlset>`, 200, {
        "content-type": "application/xml; charset=utf-8",
      });
    }
    if (pathname === "/favicon.svg") return send(favicon, 200, { "content-type": "image/svg+xml" });

    const path = pathname.replace(/\/$/, "");
    if (path === "/shop") return redirect(shop + "/" + search);
    const guide = path.match(/^\/guides\/([a-z0-9-]+)$/);
    if (guide && guideSlugs.has(guide[1])) return redirect(shop + path + "/" + search);
    const alias = localAliases.get(path);
    if (alias) {
      const destination = new URL(alias, url.origin);
      destination.search = search;
      return redirect(destination.href);
    }

    return send(notFound, 404, { ...html, "x-robots-tag": "noindex" });
  },
};
