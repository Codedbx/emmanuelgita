/**
 * Generates public/emmanuel-gita-resume.pdf — the single Software Engineer resume.
 *
 * Merged from the two variants that used to live in docs/ (Backend Engineer and
 * Full-Stack Engineer). Those duplicated each other heavily and both carried a
 * "Selected Live Projects" section that restated the experience bullets almost
 * verbatim; that section is dropped here rather than repeated.
 *
 * Rendered with headless Chrome via page.pdf(), so the output is a real PDF with
 * a selectable, machine-readable text layer — ATS systems parse it as text, not
 * as an image. Single column for the same reason: multi-column resumes are a
 * common cause of garbled ATS extraction.
 *
 * Run with `npm run resume`.
 */
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import puppeteer from "puppeteer";

const OUT = resolve("public/emmanuel-gita-resume.pdf");

const contact = [
  { text: "emmanuel.gita@gmail.com", href: "mailto:emmanuel.gita@gmail.com" },
  { text: "+234 703 486 4270", href: "tel:+2347034864270" },
  { text: "emmanuelgita.me", href: "https://emmanuelgita.me" },
  { text: "linkedin.com/in/emmanuelgita", href: "https://linkedin.com/in/emmanuelgita" },
  { text: "github.com/codedbx", href: "https://github.com/codedbx" },
];

const roles = [
  {
    company: "Bomdrive Limited",
    title: "Software Engineer (Contract)",
    period: "Apr 2022 — Present",
    place: "Remote · Fintech & Logistics",
    bullets: [
      "<b>BritEdge</b> (live on Play Store) — own the platform end to end, backend and admin dashboard: transfers, VTU top-ups, property sales, loans, and group savings with built-in lending. <b>$500,000+</b> moved in production.",
      "Built the payroll system end to end. It deducts dues, charges, and loan repayments before disbursement, settled against the same ledger as the rest of the app.",
      "Transaction-lifecycle handling, balance tracking, webhook processing, and automated reconciliation across Safehaven MFB and Reloadly.",
      "<b>BritTransport</b> — ticketing at <b>500+ bookings a day</b>, with QR generation and indexed lookups at boarding. <b>Nairaxi</b> — ride-hailing backend and admin, with real-time geolocation driver matching.",
    ],
  },
  {
    company: "Crudpen Technologies",
    title: "Software Engineer (Freelance)",
    period: "Jan 2022 — Present",
    place: "Remote · Clients in Nigeria, Canada & the UK",
    bullets: [
      "<b>Viraleety</b> (live) — backend for an influencer-brand marketplace: digital wallet, payments across Stripe, Paystack, Flutterwave and Kora, crypto via Cryptomus, and commission payouts that settle without manual work. <b>$40,000+</b> across <b>1,800+ users</b>. Built the React user app and admin as well.",
      "<b>EnRaven Events</b> — sole engineer on a rental and event SaaS (Laravel 12, React, Inertia.js, Filament, Docker): per-day inventory reservation engine, swappable Stripe/Square payments, automated late fees, PDF receipts.",
      "<b>Airflourish</b> — travel backend on Sabre GDS for live flight search and booking, with Stripe payments and the React/Inertia admin.",
    ],
  },
  {
    company: "Paramount Students",
    title: "Backend Engineer",
    period: "May 2024 — Jul 2025",
    place: "Remote · United Kingdom · Education SaaS",
    bullets: [
      "Primary backend engineer on a platform serving <b>1,000+ students</b>. Clean architecture across controllers, services, repositories and DTOs; set the team's architecture and documentation standards.",
      "Real-time chat over WebSocket — one-to-one and group, threading, read receipts, media sharing — plus RBAC with Laravel Sanctum.",
      "Redis-backed queue system handling <b>2,000+ notifications a day</b>, multi-filter search with dynamic query building, and PHPUnit tests over core flows.",
    ],
  },
  {
    company: "Christ Embassy",
    title: "Software Developer",
    period: "Nov 2018 — Dec 2023",
    place: "Yenagoa, Bayelsa · Audio Streaming & Web",
    bullets: [
      "Built and ran a live audio-streaming platform for <b>10,000+ monthly listeners</b>, with real-time commenting over Pusher and a moderation admin. Roughly <b>99.9% uptime</b> over five years on Linux/Apache.",
      "<b>Rhapta</b> — led a giving and partnership tracker (Node.js/TypeScript, React Native, React admin) recording online and offline contributions automatically. <b>Top 21 of 5,000+</b> submissions at a global hackathon; <b>$5,000 award</b>.",
    ],
  },
];

const skills = [
  [
    "Backend",
    "PHP, Laravel 5–12 (Eloquent, Queues, Sanctum, Filament, Inertia.js), Node.js / Express, REST API design, WebSockets / Pusher, webhooks, OAuth",
  ],
  ["Frontend", "React, React Native, Inertia.js, TypeScript, Tailwind CSS, Blade"],
  ["Data", "MySQL (indexing, query optimization, transactions), Redis, MongoDB"],
  [
    "Payments",
    "Stripe, Paystack, Flutterwave, Kora, Square, Cryptomus, Safehaven MFB, Reloadly, Sabre GDS",
  ],
  [
    "Infrastructure",
    "Linux / Apache, Docker, Git, GitHub Actions, AWS (S3, Amplify, Route 53) · Clean architecture, repository pattern, RBAC, PHPUnit / TDD, Agile",
  ],
];

export const html = `
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Emmanuel Gita — Software Engineer</title>
<meta name="author" content="Emmanuel Gita" />
<style>
  @page { size: A4; margin: 13mm 14mm; }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }

  body {
    font-family: "Segoe UI", Calibri, Arial, sans-serif;
    font-size: 9pt;
    line-height: 1.35;
    background: #ffffff;
    color: #14181f;
  }

  a { color: inherit; text-decoration: none; }

  /* ---- Header ---- */
  header { border-bottom: 1.5pt solid #14181f; padding-bottom: 5.5pt; margin-bottom: 8.5pt; }

  .name-row {
    display: flex; align-items: baseline; justify-content: space-between;
    gap: 12pt; margin-bottom: 4pt;
  }
  h1 { font-size: 21pt; font-weight: 700; letter-spacing: -0.4pt; line-height: 1; }
  .title { font-size: 10.5pt; font-weight: 600; color: #b45309; letter-spacing: 0.1pt; }

  .contact { font-size: 8pt; color: #4a5261; line-height: 1.5; }
  .contact-loc { font-size: 8pt; color: #4a5261; margin-bottom: 0.5pt; }
  .contact span:not(:last-child)::after { content: ' · '; color: #9aa2b1; }
  .contact a { border-bottom: 0.4pt solid #c8cdd6; }

  /* ---- Summary ---- */
  .summary { margin-bottom: 6pt; font-size: 9.2pt; line-height: 1.44; }

  /* ---- Sections ---- */
  h2 {
    font-size: 8.3pt; font-weight: 700; text-transform: uppercase;
    letter-spacing: 1.1pt; color: #14181f;
    border-bottom: 0.6pt solid #d3d8e0;
    padding-bottom: 2.5pt; margin-bottom: 6pt;
  }
  section { margin-bottom: 6.5pt; }

  /* ---- Roles ---- */
  .role { margin-bottom: 5.2pt; break-inside: avoid; }
  .role:last-child { margin-bottom: 0; }

  .role-head {
    display: flex; align-items: baseline; justify-content: space-between;
    gap: 10pt; margin-bottom: 0.5pt;
  }
  .company { font-size: 10.3pt; font-weight: 700; letter-spacing: -0.1pt; }
  .period { font-size: 8.4pt; font-weight: 500; color: #4a5261; white-space: nowrap; }
  .role-sub {
    display: flex; align-items: baseline; justify-content: space-between;
    gap: 10pt; margin-bottom: 3.8pt;
  }
  .job-title { font-size: 9.3pt; font-weight: 600; color: #b45309; }
  .place { font-size: 8.3pt; color: #6b7280; }

  ul { list-style: none; }
  li { position: relative; padding-left: 9pt; margin-bottom: 1.6pt; }
  li:last-child { margin-bottom: 0; }
  li::before {
    content: ''; position: absolute; left: 0; top: 4.6pt;
    width: 2.4pt; height: 2.4pt; border-radius: 50%; background: #b45309;
  }
  li b { font-weight: 600; }

  /* ---- Skills ---- */
  .skill-row { display: flex; gap: 8pt; margin-bottom: 2.6pt; }
  .skill-row:last-child { margin-bottom: 0; }
  .skill-key {
    flex: 0 0 52pt; font-weight: 600; font-size: 8.6pt;
    color: #14181f; padding-top: 0.2pt;
  }
  .skill-val { flex: 1; color: #2c333f; }

  /* ---- Education ---- */
  .edu-row {
    display: flex; align-items: baseline; justify-content: space-between;
    gap: 10pt; margin-bottom: 2.6pt;
  }
  .edu-row:last-child { margin-bottom: 0; }
  .edu-main b { font-weight: 600; }
  .edu-meta { font-size: 8.4pt; color: #4a5261; white-space: nowrap; }
</style>
</head>
<body>

<header>
  <div class="name-row">
    <h1>Emmanuel Gita</h1>
    <div class="title">Software Engineer</div>
  </div>
  <div class="contact-loc">Lagos, Nigeria · Open to remote</div>
  <div class="contact">${contact
    .map((c) => `<span><a href="${c.href}">${c.text}</a></span>`)
    .join("")}</div>
</header>

<p class="summary">
  Software engineer with 4+ years building production systems, self-taught from 2014. My
  specialty is payment and fintech infrastructure: transaction lifecycles, reconciliation,
  and third-party integrations. Primarily Laravel and PHP, also Node.js, plus the React
  frontends and admin dashboards that ship alongside. <b>$500,000+</b> moved in production.
</p>

<section>
  <h2>Experience</h2>
  ${roles
    .map(
      (r) => `
  <div class="role">
    <div class="role-head">
      <div class="company">${r.company}</div>
      <div class="period">${r.period}</div>
    </div>
    <div class="role-sub">
      <div class="job-title">${r.title}</div>
      <div class="place">${r.place}</div>
    </div>
    <ul>${r.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
  </div>`
    )
    .join("")}
</section>

<section>
  <h2>Technical Skills</h2>
  ${skills
    .map(
      ([k, v]) => `
  <div class="skill-row">
    <div class="skill-key">${k}</div>
    <div class="skill-val">${v}</div>
  </div>`
    )
    .join("")}
</section>

<section>
  <h2>Education</h2>
  <div class="edu-row">
    <div class="edu-main">
      <b>B.Eng, Electrical &amp; Electronics Engineering</b> · Federal University Otuoke
    </div>
    <div class="edu-meta">2019–2024 · CGPA 4.05/5.0</div>
  </div>
  <div class="edu-row">
    <div class="edu-main">
      <b>Google Africa Developer Scholarship</b> · Java and Kotlin for Android
    </div>
    <div class="edu-meta">2020, 2022</div>
  </div>
</section>

</body>
</html>
`;

async function main() {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0", timeout: 60_000 });
    await page.evaluate(() => document.fonts.ready);

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
    await writeFile(OUT, pdf);

    // Measure the flowed content against one page's printable height. PDF page
    // objects live in compressed streams, so counting them by regex is not
    // reliable — this measures the same layout the PDF was produced from.
    const MM = 96 / 25.4;
    const printableH = Math.round((297 - 26) * MM);
    const printableW = Math.round((210 - 28) * MM);
    await page.setViewport({ width: printableW, height: printableH });
    const contentH = await page.evaluate(() => document.body.scrollHeight);
    const pages = Math.max(1, Math.ceil(contentH / printableH));
    console.log(
      `✓ public/emmanuel-gita-resume.pdf — ${(pdf.length / 1024).toFixed(1)} KB, A4, ` +
        `~${pages} page(s) (content ${contentH}px / ${printableH}px per page)`
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Resume generation failed:", err);
  process.exit(1);
});
