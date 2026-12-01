import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { chromium } from "playwright";

const ROOT = resolve(process.argv[2] ?? ".");
const CONCURRENCY = Math.max(1, Number(process.env.SHOT_CONCURRENCY ?? 4));
const VIEWPORT = { width: 1280, height: 800 }; // the email shows it about 520px wide: sharp on retina, ~100-200 KB
const TRIES = 2;

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff",
};

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return null;
  }
}

/** The sites whose photo is missing or shows another version of index.html. */
function staleSites() {
  return readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules")
    .map((d) => d.name)
    .filter((slug) => existsSync(join(ROOT, slug, "index.html")))
    .map((slug) => ({ slug, siteHash: sha256(readFileSync(join(ROOT, slug, "index.html"))) }))
    .filter(({ slug, siteHash }) => {
      const meta = readJson(join(ROOT, slug, "preview.json"));
      return !(meta?.siteHash === siteHash && existsSync(join(ROOT, slug, "preview.jpg")));
    });
}

/** Serves the checkout read-only on 127.0.0.1, the way Pages serves it (folder -> index.html). */
function serve() {
  const server = createServer((req, res) => {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (path.endsWith("/")) path += "index.html";
    const file = normalize(join(ROOT, path));
    if (!file.startsWith(ROOT + sep) || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    try {
      res.writeHead(200, { "Content-Type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream" });
      res.end(readFileSync(file));
    } catch {
      res.writeHead(404).end(); // a folder without a trailing slash
    }
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

async function shoot(browser, base, { slug, siteHash }) {
  const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, reducedMotion: "reduce" });
  try {
    // Shops open a newsletter popup (a <dialog>, showModal() after 6 s) that would cover the hero: no dialog
    // opens in the photo. Seen 1 Dec on backerei-lindner-graz and bluebonnet-candle-co-san-antonio.
    await context.addInitScript(() => {
      HTMLDialogElement.prototype.showModal = function () {};
      HTMLDialogElement.prototype.show = function () {};
    });
    const page = await context.newPage();
    // networkidle: the photos are looked up by script after load. Some pages never go quiet (a slider, a map),
    // so a timeout there still takes the photo of what is on screen.
    await page.goto(`${base}/${encodeURIComponent(slug)}/`, { waitUntil: "load", timeout: 45_000 });
    await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => undefined);
    await page.evaluate(() => document.fonts.ready);
    // Images above the fold that are still loading, then a moment for entrance animations.
    await page
      .waitForFunction(() => [...document.images].every((img) => img.complete || img.getBoundingClientRect().top > innerHeight), null, {
        timeout: 15_000,
      })
      .catch(() => undefined);
    await page.waitForTimeout(1_500);
    // A dialog opened another way (the open attribute) is closed as well.
    await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
    await page.screenshot({ path: join(ROOT, slug, "preview.jpg"), type: "jpeg", quality: 80 });
    // Written after the photo: a run that dies in between leaves the old hash, so the site is taken again.
    writeFileSync(join(ROOT, slug, "preview.json"), `${JSON.stringify({ siteHash, shotAt: new Date().toISOString() })}\n`);
  } finally {
    await context.close();
  }
}

/** Runs `work` over `items`, at most `limit` at a time. */
async function pool(items, limit, work) {
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) await work(items[next++]);
  });
  await Promise.all(workers);
}

const sites = staleSites();
console.log(sites.length ? `${sites.length} site(s) to photograph: ${sites.map((s) => s.slug).join(", ")}` : "Every photo is current");
if (sites.length) {
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  // SHOT_CHANNEL=msedge or chrome: an installed browser instead of Playwright's Chromium, for a local run.
  const browser = await chromium.launch(process.env.SHOT_CHANNEL ? { channel: process.env.SHOT_CHANNEL } : {});
  const failed = [];
  try {
    await pool(sites, CONCURRENCY, async (site) => {
      for (let attempt = 1; attempt <= TRIES; attempt++) {
        try {
          await shoot(browser, base, site);
          console.log(`ok   ${site.slug}`);
          return;
        } catch (err) {
          console.warn(`fail ${site.slug} (try ${attempt}/${TRIES}): ${err instanceof Error ? err.message : err}`);
        }
      }
      failed.push(site.slug);
    });
  } finally {
    await browser.close();
    server.close();
  }
  if (failed.length) {
    // The others are committed anyway; these are taken again by the next run (or Run workflow).
    console.error(`Not photographed: ${failed.join(", ")}`);
    process.exitCode = 1;
  }
}
