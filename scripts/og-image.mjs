/**
 * Generates public/og-image.png (1200x630) — the card LinkedIn, WhatsApp, Slack,
 * X and iMessage show when the site is shared.
 *
 * The site's own photo is 809x1080 portrait, the wrong shape for an OG card, so
 * this composes a proper landscape card in headless Chrome and screenshots it.
 * Run with `npm run og` whenever the headline copy or photo changes; the result
 * is a static file in public/ that normal builds copy into dist/.
 *
 * Palette is taken from src/index.css (--hero-bg, --accent, --hero-muted).
 */
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import puppeteer from "puppeteer";

const OUT = resolve("public/og-image.png");
const PHOTO = resolve("src/assets/emmanuel-photo.jpg");

const card = (photoDataUri) => `
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap"
      rel="stylesheet"
    />
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        width: 1200px; height: 630px;
        font-family: 'Inter', system-ui, sans-serif;
        background: hsl(224 45% 6%);
        color: hsl(210 40% 98%);
        display: flex; align-items: center;
        position: relative; overflow: hidden;
      }
      .orb {
        position: absolute; border-radius: 50%;
        filter: blur(90px); opacity: .28;
      }
      .orb-a { width: 620px; height: 620px; background: hsl(43 96% 56%); top: -220px; right: -190px; }
      .orb-b { width: 460px; height: 460px; background: hsl(222 55% 34%); bottom: -220px; left: -120px; }
      .grid {
        position: absolute; inset: 0; opacity: .06;
        background-image:
          linear-gradient(hsl(210 40% 98%) 1px, transparent 1px),
          linear-gradient(90deg, hsl(210 40% 98%) 1px, transparent 1px);
        background-size: 48px 48px;
      }
      .inner {
        position: relative; z-index: 2;
        display: flex; align-items: center; gap: 60px;
        padding: 0 72px; width: 100%;
      }
      .left { flex: 1; min-width: 0; }
      .pill {
        display: inline-flex; align-items: center; gap: 9px;
        padding: 8px 16px; border-radius: 999px;
        background: hsl(43 96% 56% / .12);
        border: 1px solid hsl(43 96% 56% / .3);
        color: hsl(43 96% 56%);
        font-size: 17px; font-weight: 600; letter-spacing: .01em;
        margin-bottom: 26px;
      }
      .dot { width: 8px; height: 8px; border-radius: 50%; background: hsl(43 96% 56%); }
      h1 {
        font-size: 78px; font-weight: 800; line-height: 1.02;
        letter-spacing: -.033em; margin-bottom: 16px;
      }
      h1 .g {
        background: linear-gradient(100deg, hsl(43 96% 56%), hsl(38 92% 66%));
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      }
      h2 {
        font-size: 31px; font-weight: 600; letter-spacing: -.012em;
        color: hsl(210 40% 98% / .93); margin-bottom: 20px;
      }
      p.sub {
        font-size: 21px; line-height: 1.5; font-weight: 400;
        color: hsl(218 14% 62%); margin-bottom: 32px; max-width: 610px;
      }
      .stats { display: flex; gap: 40px; }
      .stat .v {
        font-size: 33px; font-weight: 700; color: hsl(43 96% 56%);
        line-height: 1.1; letter-spacing: -.02em;
      }
      .stat .l {
        font-size: 15px; color: hsl(218 12% 50%); margin-top: 3px;
        font-weight: 500; letter-spacing: .01em;
      }
      .right { flex-shrink: 0; position: relative; }
      .ring {
        position: absolute; inset: -18px; border-radius: 34px;
        border: 1px solid hsl(43 96% 56% / .26);
      }
      .ring2 {
        position: absolute; inset: -34px; border-radius: 42px;
        border: 1px solid hsl(43 96% 56% / .13);
      }
      /* The source photo is a full-body office shot; the frame crops and zooms
         it to a headshot-style composition. */
      .photo-frame {
        width: 330px; height: 400px; border-radius: 26px;
        overflow: hidden; position: relative; z-index: 1;
        box-shadow: 0 28px 70px hsl(224 45% 2% / .7);
        background: hsl(222 34% 12%);
      }
      .photo { position: absolute; width: 560px; height: auto; left: -105px; top: -193px; }
      .photo-frame::after {
        content: ''; position: absolute; inset: 0;
        background: linear-gradient(to top, hsl(224 45% 6% / .4), transparent 46%);
      }
      .badge {
        position: absolute; z-index: 3; right: -20px; bottom: -20px;
        background: linear-gradient(140deg, hsl(43 96% 56%), hsl(38 92% 50%));
        color: hsl(224 45% 8%);
        padding: 15px 21px; border-radius: 18px;
        box-shadow: 0 14px 34px hsl(43 96% 40% / .38);
      }
      .badge .n { font-size: 27px; font-weight: 800; line-height: 1; letter-spacing: -.02em; }
      .badge .t { font-size: 13px; font-weight: 600; opacity: .78; margin-top: 4px; }
      .url {
        position: absolute; z-index: 3; left: 72px; bottom: 40px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 18px; color: hsl(218 12% 44%); letter-spacing: .01em;
      }
    </style>
  </head>
  <body>
    <div class="orb orb-a"></div>
    <div class="orb orb-b"></div>
    <div class="grid"></div>

    <div class="inner">
      <div class="left">
        <div class="pill"><span class="dot"></span>Available for opportunities</div>
        <h1>Emmanuel <span class="g">Gita</span></h1>
        <h2>Software Engineer</h2>
        <p class="sub">
          Production systems across fintech, logistics, travel and SaaS.
          Laravel &middot; PHP &middot; Node.js &middot; React
        </p>
        <div class="stats">
          <div class="stat"><div class="v">4+</div><div class="l">Years professional</div></div>
          <div class="stat"><div class="v">$500K+</div><div class="l">Payments processed</div></div>
          <div class="stat"><div class="v">99.9%</div><div class="l">Uptime sustained</div></div>
        </div>
      </div>

      <div class="right">
        <div class="ring2"></div>
        <div class="ring"></div>
        <div class="photo-frame"><img class="photo" src="${photoDataUri}" alt="" /></div>
        <div class="badge"><div class="n">Lagos, NG</div><div class="t">Open to remote worldwide</div></div>
      </div>
    </div>

    <div class="url">emmanuelgita.me</div>
  </body>
</html>
`;

async function main() {
  const photo = await readFile(PHOTO);
  const dataUri = `data:image/jpeg;base64,${photo.toString("base64")}`;

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await page.setContent(card(dataUri), { waitUntil: "networkidle0", timeout: 60_000 });
    await page.evaluate(() => document.fonts.ready);
    const buf = await page.screenshot({ type: "png" });
    await writeFile(OUT, buf);
    console.log(`✓ public/og-image.png written — 1200x630, ${(buf.length / 1024).toFixed(1)} KB`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("OG image generation failed:", err);
  process.exit(1);
});
