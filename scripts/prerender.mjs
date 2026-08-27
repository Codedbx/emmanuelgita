/**
 * Build-time prerender.
 *
 * Vite ships a client-rendered SPA: the built index.html body is just
 * `<div id="root"></div>`. Googlebot renders JS on a deferred second pass, but
 * GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and every social unfurler do
 * not execute JavaScript at all — they would see an empty page.
 *
 * This script runs after `vite build`: it serves dist/, loads the page in
 * headless Chrome, and writes the fully-rendered DOM back into dist/index.html.
 * Browsers still boot the React bundle normally (main.tsx uses createRoot, not
 * hydrateRoot, so it simply re-renders over the prerendered markup).
 *
 * prefers-reduced-motion is emulated during the render. The motion components
 * short-circuit to plain, fully-visible markup under that flag, which keeps
 * `opacity: 0` entrance states out of the static HTML.
 */
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, resolve } from "node:path";
import puppeteer from "puppeteer";

const DIST = resolve("dist");
const PORT = 4183;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function serveDist() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
      let filePath = join(DIST, urlPath);
      if (!filePath.startsWith(DIST)) {
        res.writeHead(403).end("Forbidden");
        return;
      }
      // SPA fallback
      if (!existsSync(filePath) || urlPath.endsWith("/")) {
        filePath = join(DIST, "index.html");
      }
      const body = await readFile(filePath);
      res.writeHead(200, {
        "Content-Type": MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream",
      });
      res.end(body);
    } catch {
      res.writeHead(404).end("Not found");
    }
  });
  return new Promise((ok) => server.listen(PORT, () => ok(server)));
}

async function main() {
  if (!existsSync(join(DIST, "index.html"))) {
    throw new Error("dist/index.html not found — run `vite build` first.");
  }

  const server = await serveDist();
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1200, deviceScaleFactor: 1 });

    // Motion components render as plain static markup under this flag.
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);

    await page.goto(`http://localhost:${PORT}/`, {
      waitUntil: "networkidle0",
      timeout: 60_000,
    });

    // Wait until React has actually mounted something.
    await page.waitForFunction(
      () => {
        const root = document.getElementById("root");
        return root && root.children.length > 0 && root.innerText.trim().length > 500;
      },
      { timeout: 30_000 }
    );

    // Scroll the page so every IntersectionObserver-gated section commits its
    // in-view state, then return to the top.
    await page.evaluate(async () => {
      const step = window.innerHeight;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 300));
    });

    const html = await page.evaluate(() => {
      // Any element still left transparent by an interrupted animation would be
      // invisible to a reader; clear those inline styles before serializing.
      document.querySelectorAll("[style]").forEach((el) => {
        const s = el.style;
        if (s.opacity !== "" && Number(s.opacity) < 1) s.opacity = "";
        if (s.transform && /translate|scale/.test(s.transform)) s.transform = "";
      });
      return "<!doctype html>\n" + document.documentElement.outerHTML;
    });

    await writeFile(join(DIST, "index.html"), html, "utf8");

    const text = await page.evaluate(() => document.body.innerText.trim());
    console.log(
      `✓ Prerendered dist/index.html — ${(html.length / 1024).toFixed(1)} KB, ` +
        `${text.split(/\s+/).length} words of crawlable text`
    );
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
