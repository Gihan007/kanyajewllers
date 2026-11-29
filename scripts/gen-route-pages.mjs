// Runs after `vite build` (npm "postbuild").
//
// GitHub Pages only finds dist/index.html, so every other address (/shop, /about, /product/...) used to be answered by
// 404.html with a "404 Not Found" status. Visitors still saw the page, but Google treats those pages as missing.
// This writes one real HTML file per page (dist/shop.html, dist/product/<id>.html, ...). GitHub Pages serves
// dist/shop.html at /shop with status 200, so every address stays the same.
//
// Each file also carries that page's title, description and preview image, so links shared on WhatsApp or Facebook
// show the right preview. The app removes these build-time tags when it starts (see src/main.jsx).
import fs from "node:fs";
import path from "node:path";
import { allProducts } from "../src/data/products.js";
import { pageSeo, productSeo, notFoundSeo, SITE_URL, DEFAULT_IMAGE } from "../src/data/seo.js";

const DIST = "dist";
const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

const escapeHtml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render({ title, description, path: pagePath, image = DEFAULT_IMAGE, type = "website", noindex = false }) {
  const tag = (html) => `    ${html.replace(/>$/, " data-static-seo>")}`;
  const meta = [
    `<meta name="description" content="${escapeHtml(description)}">`,
    noindex && `<meta name="robots" content="noindex,nofollow">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="KANYÃ">`,
    `<meta property="og:locale" content="en_LK">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${escapeHtml(SITE_URL + pagePath)}">`,
    `<meta property="og:image" content="${escapeHtml(image)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(image)}">`,
  ]
    .filter(Boolean)
    .map(tag)
    .join("\n");

  if (!/<title>[\s\S]*?<\/title>/.test(template) || !template.includes("</head>")) {
    throw new Error("dist/index.html has no <title> or </head> to fill in");
  }
  return template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace("</head>", () => `${meta}\n  </head>`);
}

function write(file, html) {
  const out = path.join(DIST, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

let count = 0;
for (const [pagePath, seo] of Object.entries(pageSeo)) {
  write(pagePath === "/" ? "index.html" : `${pagePath.slice(1)}.html`, render({ ...seo, path: pagePath }));
  count++;
}
for (const product of allProducts) {
  write(`product/${product.id}.html`, render(productSeo(product)));
  count++;
}
// Unknown addresses still get a real 404 status from GitHub Pages; the app then shows its "page not found" view.
write("404.html", render({ ...notFoundSeo, path: "/404" }));

console.log(`route pages written: ${count} pages (${allProducts.length} products) + 404.html`);
