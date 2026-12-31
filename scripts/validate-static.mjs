import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "styles.css"), "utf8");
const config = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8"));
const robots = readFileSync(resolve(root, "robots.txt"), "utf8");
const sitemap = readFileSync(resolve(root, "sitemap.xml"), "utf8");
const localReferences = new Set();
const imageTags = [...html.matchAll(/<img\b([^>]*)>/g)].map(
  ([, attributes]) => attributes,
);

function addReference(value, source) {
  if (!value || /^(?:[a-z]+:|\/\/|#)/i.test(value)) return;
  const pathValue = value.split(/[?#]/, 1)[0];
  const absolute = resolve(root, pathValue);
  const pathFromRoot = relative(root, absolute);
  assert(
    pathFromRoot && !pathFromRoot.startsWith("..") && !isAbsolute(pathFromRoot),
    `${source} escapes the repository: ${value}`,
  );
  assert(
    existsSync(absolute),
    `${source} points to a missing local file: ${JSON.stringify(value)}`,
  );
  localReferences.add(pathValue.replaceAll("\\", "/"));
}

for (const [index, attributes] of imageTags.entries()) {
  assert(
    /\balt\s*=\s*(?:"[^"]*"|'[^']*')/i.test(attributes),
    `Image ${index + 1} is missing alt text.`,
  );
  const source = attributes.match(/\bsrc\s*=\s*(["'])(.*?)\1/i)?.[2];
  addReference(source, `Image ${index + 1}`);
  const srcset = attributes.match(/\bsrcset\s*=\s*(["'])(.*?)\1/is)?.[2];
  for (const candidate of srcset?.split(",") ?? []) {
    addReference(
      candidate.trim().split(/\s+/, 1)[0],
      `Image ${index + 1} srcset`,
    );
  }
}

for (const [, , value] of html.matchAll(
  /\b(?:src|href)\s*=\s*(["'])(.*?)\1/gi,
)) {
  addReference(value, "HTML reference");
}
for (const [, value] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
  addReference(value.trim(), "CSS URL");
}

assert(
  !/\sstyle\s*=/i.test(html),
  "Inline style attributes violate the configured CSP.",
);
assert(
  !/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")/i.test(html),
  "Unexpected inline script found.",
);
assert(
  config.headers?.some((rule) => rule.source === "/(.*)"),
  "Vercel headers rule is missing.",
);
assert(
  config.headers[0].headers.some(
    (header) => header.key === "Content-Security-Policy",
  ),
  "Content-Security-Policy header is missing.",
);
assert(
  /User-agent:\s*\*/i.test(robots),
  "robots.txt is missing a wildcard user-agent.",
);
assert(
  robots.includes("Sitemap: https://marceloandrade.vercel.app/sitemap.xml"),
  "robots.txt does not reference the canonical sitemap.",
);
assert(
  /<urlset\b[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/.test(
    sitemap,
  ),
  "Sitemap namespace is invalid.",
);
for (const [label, pattern] of [
  ["HTML language", /<html\b[^>]*\blang="en"/i],
  ["page title", /<title>[^<]+<\/title>/i],
  ["meta description", /<meta\b[^>]*name="description"[^>]*content="[^"]+"/i],
  [
    "canonical URL",
    /<link\b[^>]*rel="canonical"[^>]*href="https:\/\/marceloandrade\.vercel\.app\//i,
  ],
  [
    "Open Graph URL",
    /<meta\b[^>]*property="og:url"[^>]*content="https:\/\/marceloandrade\.vercel\.app\//i,
  ],
  [
    "Open Graph image",
    /<meta\b[^>]*property="og:image"[^>]*content="https:\/\/marceloandrade\.vercel\.app\/img\/og-portfolio\.jpg"/i,
  ],
  [
    "Twitter card",
    /<meta\b[^>]*name="twitter:card"[^>]*content="summary_large_image"/i,
  ],
]) {
  assert(pattern.test(html), `${label} metadata is missing or invalid.`);
}
assert(
  sitemap.includes("<loc>https://marceloandrade.vercel.app/</loc>"),
  "Canonical homepage is missing from the sitemap.",
);
assert(
  !/localhost|127\.0\.0\.1/.test(sitemap),
  "Development URL found in sitemap.",
);

process.stdout.write(
  `Static checks passed: ${imageTags.length} images, ${localReferences.size} distinct local references, Vercel security headers, robots.txt, and canonical sitemap.\n`,
);
