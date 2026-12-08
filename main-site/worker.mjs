const release = "__HGD_MAIN_RELEASE__";
const arrivalLarge = "__HGD_MAIN_ARRIVAL_LARGE__";
const arrivalSmall = "__HGD_MAIN_ARRIVAL_SMALL__";
const brand = "https://homegadgetdeals.com";
const shop = "https://shop.homegadgetdeals.com";
const arrivalLargePath = "/material-studies/house-arrival.jpg";
const arrivalSmallPath = "/material-studies/house-arrival-small.jpg";
const arrivalAlt = "Sunlight falls across a timber bench and terracotta floor beyond an olive-green arch";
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
  :root {
    color-scheme: light;
    --paper: #f5efe5;
    --ink: #253933;
    --soft-ink: #4c5b52;
    --line: #bfb9a9;
    --accent: #974c31;
    --wash: #e9e1d3;
    --serif: Georgia, "Times New Roman", serif;
    --sans: Arial, Helvetica, sans-serif;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; color: var(--ink); background: var(--paper); font: 1rem/1.55 var(--sans); }
  a { color: inherit; text-underline-offset: .22em; }
  a:focus-visible { outline: 3px solid var(--accent); outline-offset: 5px; }
  h1, h2, h3, p, figure { margin: 0; }
  .wrap { width: min(1340px, calc(100% - clamp(32px, 8vw, 144px))); margin-inline: auto; }
  .skip { position: absolute; top: -1000px; left: 1rem; padding: .75rem; z-index: 2; background: var(--paper); }
  .skip:focus-visible { top: 1rem; }
  .top { border-bottom: 1px solid var(--line); }
  .top-inner { min-height: 72px; display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
  .brand { font: 600 clamp(1.16rem, 2.4vw, 1.5rem)/1.1 var(--serif); text-decoration: none; }
  .nav { display: flex; align-items: center; gap: clamp(.75rem, 3vw, 2.375rem); }
  .nav a { display: inline-flex; min-height: 44px; align-items: center; font-size: .88rem; text-decoration: none; }
  .nav a:hover, .brand:hover { text-decoration: underline; }
  .nav .shop-link { padding-inline: .875rem; border: 1px solid var(--ink); gap: .55rem; }
  .hero { display: grid; grid-template-columns: .85fr 1.15fr; align-items: center; gap: clamp(2rem, 6vw, 6rem); padding: clamp(2.75rem, 7vw, 7rem) 0; }
  .kicker { font-size: .73rem; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; color: var(--soft-ink); }
  h1, h2, h3 { font-family: var(--serif); font-weight: 400; line-height: 1.03; }
  h1 { margin-bottom: 1.1rem; font-size: clamp(3.15rem, 5.45vw, 6.6rem); letter-spacing: -.065em; max-width: 11ch; }
  h1 em { color: var(--accent); font-weight: 400; }
  h2 { font-size: clamp(2.6rem, 5vw, 5rem); letter-spacing: -.055em; }
  h3 { font-size: clamp(1.85rem, 2.6vw, 3rem); letter-spacing: -.035em; }
  .lede { max-width: 35ch; color: var(--soft-ink); font-size: clamp(1rem, 1.5vw, 1.2rem); }
  .hero-art { position: relative; }
  .hero-art img { display: block; width: 100%; height: auto; background: var(--wash); }
  figcaption { color: var(--soft-ink); font-size: .78rem; margin-top: .65rem; }
  .enter { display: inline-flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 52px; margin-top: 1.5rem; padding: .7rem 1rem; background: var(--ink); color: var(--paper); text-decoration: none; font-weight: 700; }
  .enter:hover { background: #374d45; }
  .enter svg, .shop-link svg, .note a svg { flex: none; transition: transform .16s ease; }
  .enter:hover svg, .shop-link:hover svg, .note a:hover svg { transform: translate(2px, -2px); }
  .editorial { border-top: 1px solid var(--line); padding: clamp(2.5rem, 5vw, 4.5rem) 0; }
  .editorial h2 { margin: .45rem 0 clamp(1.5rem, 4vw, 2.5rem); }
  .notes { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(1.2rem, 3vw, 3rem); }
  .note { border-top: 1px solid var(--line); padding-top: 1.15rem; display: flex; flex-direction: column; align-items: start; }
  .note h3 { margin: .52rem 0 .72rem; }
  .note .body { color: var(--soft-ink); max-width: 42ch; margin-bottom: 1rem; }
  .note a { min-height: 44px; display: inline-flex; align-items: center; gap: .55rem; margin-top: auto; font-size: .9rem; font-weight: 700; }
  .note a:hover { color: var(--accent); }
  .footer { border-top: 1px solid var(--line); padding-block: 1.6rem; font-size: .85rem; }
  .footer .wrap { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
  .footer nav { display: flex; gap: 1.35rem; flex-wrap: wrap; }
  .missing { padding: clamp(2rem, 8vw, 7rem) 0; }
  .missing h1 { max-width: none; }
  @media (max-width: 900px) {
    .hero { gap: 2rem; }
    h1 { font-size: clamp(2.8rem, 6vw, 4.2rem); }
  }
  body { overflow-x: clip; }
  @media (max-width: 675px) {
    .hero { grid-template-columns: 1fr; align-items: start; gap: 1.75rem; padding-block: 2.3rem; }
    .notes { grid-template-columns: 1fr; }
    .top-inner { flex-wrap: wrap; align-items: flex-start; }
    .nav { flex-wrap: wrap; gap: .35rem 1rem; width: 100%; }
    .nav .shop-link { padding-inline: .6rem; }
    .top-inner { min-height: 62px; }
    .footer .wrap { flex-direction: column; gap: .45rem; }
    h1 { font-size: clamp(3.1rem, 10vw, 4.6rem); }
  }
  @media (max-width: 370px) {
    .brand { font-size: 1.06rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    .enter svg, .shop-link svg, .note a svg { transition: none; }
    .enter:hover svg, .shop-link:hover svg, .note a:hover svg { transform: none; }
  }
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
  <meta property="og:image" content="${brand}${arrivalLargePath}">
  <meta property="og:image:alt" content="${arrivalAlt}">`}
  <meta name="theme-color" content="#f5efe5">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <style>${styles}</style>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <div class="top-inner wrap">
      <a class="brand" href="/">Home Gadget Deals</a>
      <nav class="nav" aria-label="Primary">
        <a href="/#guides">Guides</a>
        <a class="shop-link" href="${shop}/">Shop ${arrow}</a>
        <a href="${shop}/contact">Order support</a>
      </nav>
    </div>
  </header>
  ${content}
  <footer class="footer">
    <div class="wrap">
      <span>Home Gadget Deals</span>
      <nav aria-label="Footer">
        <a href="${shop}/">The Everyday House</a>
        <a href="${shop}/contact">Order support</a>
      </nav>
    </div>
  </footer>
</body>
</html>`;
}

const home = layout(`<main id="main" class="wrap">
  <section class="hero" id="discover" aria-labelledby="home-title">
    <div>
      <h1 id="home-title">Small things for <em>everyday rooms.</em></h1>
      <p class="lede">Ideas for lighting, kitchen routines, and daily upkeep. Explore The Everyday House to see how the collection fits into the rooms you use.</p>
      <a class="enter" href="${shop}/">Explore The Everyday House ${arrow}</a>
    </div>
    <figure class="hero-art">
      <img src="${arrivalLargePath}" srcset="${arrivalSmallPath} 720w, ${arrivalLargePath} 1360w"
        sizes="(max-width: 400px) calc(100vw - 32px), (max-width: 675px) 92vw, (max-width: 1500px) 53vw, 760px"
        width="1360" height="906" alt="${arrivalAlt}" fetchpriority="high">
      <figcaption>The Everyday House, an architectural illustration.</figcaption>
    </figure>
  </section>
  <section class="editorial" id="guides" aria-labelledby="guides-title">
    <p class="kicker">Buying notes</p>
    <h2 id="guides-title">Start with the room.</h2>
    <div class="notes">
      ${guides.map(({ key, title: heading, body, link, product }) => `<article class="note">
        <p class="kicker">${key}</p>
        <h3>${heading}</h3>
        <p class="body">${body}</p>
        <a href="${shop}/guides/${product}/">${link} ${arrow}</a>
      </article>`).join("\n")}
    </div>
  </section>
</main>`);

const notFound = layout(`<main id="main" class="wrap missing">
  <h1>Page not found</h1>
  <p><a href="/">Return home</a> or <a href="${shop}/">explore The Everyday House</a>.</p>
</main>`, { missing: true });
const favicon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="6" fill="#253933"/><path d="m9 22 15-12 15 12v15H9z M20 37V26h8v11" fill="none" stroke="#f5efe5" stroke-width="3" stroke-linejoin="round"/></svg>';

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
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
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
