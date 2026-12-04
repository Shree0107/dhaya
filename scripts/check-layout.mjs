// Layout checker: run with the site running (npm run dev or npm run start), then:
//   npm run check:layout            (defaults to http://localhost:3005)
//   BASE_URL=https://your-site.vercel.app npm run check:layout
//
// Uses your installed Google Chrome through playwright-core (no browser download).
// Writes screenshots to ./screenshots and prints every problem it finds.

import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3005";
const OUT = "screenshots";
mkdirSync(OUT, { recursive: true });

const PAGES = ["/", "/about", "/products", "/process", "/clients", "/contact"];
const VIEWPORTS = [
  { w: 1920, h: 1080 },
  { w: 1920, h: 760 }, // short laptop / browser with toolbars
  { w: 1440, h: 900 },
  { w: 1280, h: 800 },
  { w: 1024, h: 768 },
  { w: 768, h: 1024 },
  { w: 390, h: 844, mobile: true },
];
const FULL_PAGE_WIDTHS = [1440, 390];

const slug = (p) => (p === "/" ? "home" : p.slice(1));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const problems = [];
const report = (where, msg) => problems.push(`${where}: ${msg}`);

// Runs in the page: header pieces must not intersect; hero must start below the header and fit.
function firstScreenChecks() {
  const out = [];
  const r = (el) => el?.getBoundingClientRect();
  const hit = (a, b) => a && b && a.width && b.width && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  const doc = document.documentElement;
  if (doc.scrollWidth > window.innerWidth + 1) out.push(`horizontal scroll (${doc.scrollWidth}px wide)`);

  const header = document.querySelector("header");
  const hb = r(header);
  const logo = r(header?.querySelector("a[href='/']"));
  const nav = header?.querySelector("nav[aria-label='Main']");
  const navR = nav && getComputedStyle(nav).display !== "none" ? r(nav) : null;
  const ctas = [...(header?.querySelectorAll("a[href='/contact'], button[aria-controls]") ?? [])]
    .filter((e) => e.offsetParent !== null && !nav?.contains(e))
    .map(r);
  if (hit(logo, navR)) out.push("logo overlaps nav");
  ctas.forEach((c) => {
    if (hit(c, navR)) out.push("header CTA/menu overlaps nav");
    if (hit(c, logo)) out.push("header CTA/menu overlaps logo");
  });

  const hero = document.querySelector("main section");
  const h1 = hero?.querySelector("h1");
  const eyebrow = h1?.previousElementSibling;
  const firstText = r(eyebrow) ?? r(h1);
  if (firstText && hb && firstText.top < hb.bottom - 1) out.push(`hero text starts under the header (${Math.round(firstText.top)} < ${Math.round(hb.bottom)})`);
  const lastCta = [...(hero?.querySelectorAll("a") ?? [])].pop();
  if (location.pathname === "/" && lastCta) {
    const b = r(lastCta);
    if (b.bottom > window.innerHeight + 1) out.push(`hero buttons cut off (bottom ${Math.round(b.bottom)} > ${window.innerHeight})`);
  }
  return out;
}

// Runs in the page: any visible text that is covered by something else (not its own ancestor/descendant).
function coveredText() {
  const out = [];
  // Top edge = bottom of the header or of any sticky bar currently stuck under it (content may scroll beneath those).
  const header = document.querySelector("header")?.getBoundingClientRect();
  let top = header ? header.bottom : 0;
  for (const s of document.querySelectorAll("main *")) {
    const pos = getComputedStyle(s).position;
    if (pos !== "sticky" && pos !== "fixed") continue;
    const sr = s.getBoundingClientRect();
    if (sr.height > 0 && sr.height < 200 && sr.top <= top + 1) top = Math.max(top, sr.bottom);
  }
  // Floating buttons may pass over text while scrolling; they must not cover anything at the end of the page.
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const els = document.querySelectorAll("main h1, main h2, main h3, main p, main blockquote, main li > a, main button, footer a, footer p");
  for (const el of els) {
    if (el.closest("[aria-hidden='true'], .sr-only, [role='dialog']")) continue;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    if (rect.top < top + 2 || rect.bottom > window.innerHeight - 2) continue; // only fully visible ones
    // skip things that are invisible (unrevealed / hover overlays)
    let node = el, hidden = false;
    while (node && node !== document.body) {
      const cs = getComputedStyle(node);
      if (cs.opacity === "0" || cs.visibility === "hidden") { hidden = true; break; }
      node = node.parentElement;
    }
    if (hidden) continue;
    const pts = [
      [rect.left + rect.width / 2, rect.top + rect.height / 2],
      [rect.left + 4, rect.top + rect.height / 2],
      [rect.right - 4, rect.top + rect.height / 2],
    ];
    for (const [x, y] of pts) {
      const at = document.elementFromPoint(x, y);
      if (!at || el.contains(at) || at.contains(el)) continue;
      // A card's own stretched click target (button::after) sits over the card on purpose.
      const card = el.closest("article");
      if (card && card.contains(at)) continue;
      if (at.closest("[data-floating]") && !atBottom) continue;
      // Clipped by an overflow-hidden ancestor (e.g. a hover overlay parked below an image) is not "covered".
      const clipped = (() => {
        let p = el.parentElement;
        while (p && p !== document.body) {
          if (getComputedStyle(p).overflow !== "visible") {
            const pr = p.getBoundingClientRect();
            if (y < pr.top || y > pr.bottom || x < pr.left || x > pr.right) return true;
          }
          p = p.parentElement;
        }
        return false;
      })();
      if (clipped) continue;
      const label = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50);
      const by = `${at.tagName.toLowerCase()}.${String(at.className).split(" ").slice(0, 3).join(".")}`.slice(0, 70);
      out.push(`"${label}" covered by <${by}>`);
      break;
    }
  }
  return out;
}

const browser = await chromium.launch({ channel: "chrome", headless: true });

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    isMobile: !!vp.mobile,
    hasTouch: !!vp.mobile,
    deviceScaleFactor: 1,
  });
  // Skip the once-per-session intro so every page can be checked straight away.
  await ctx.addInitScript(() => sessionStorage.setItem("sc-intro-seen", "1"));
  const page = await ctx.newPage();
  page.on("pageerror", (e) => report(`${vp.w}x${vp.h}`, `page error: ${e.message}`));

  for (const p of PAGES) {
    const where = `${vp.w}x${vp.h} ${p}`;
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    await sleep(2200); // hero reveal
    for (const m of await page.evaluate(firstScreenChecks)) report(where, m);
    await page.screenshot({ path: `${OUT}/${slug(p)}-${vp.w}x${vp.h}-top.jpg`, type: "jpeg", quality: 70 });

    // Scroll through the page: reveal everything and look for covered text at each step.
    const seen = new Set();
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const steps = [];
    for (let y = 0; y < height - vp.h; y += Math.round(vp.h * 0.6)) steps.push(y);
    steps.push(height); // last step: the very bottom (footer + floating button)
    for (const y of steps) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await sleep(450);
      for (const m of await page.evaluate(coveredText)) if (!seen.has(m)) { seen.add(m); report(where, m); }
    }

    if (FULL_PAGE_WIDTHS.includes(vp.w) && !(vp.w === 1920)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(800);
      await page.screenshot({ path: `${OUT}/${slug(p)}-${vp.w}-full.jpg`, type: "jpeg", quality: 70, fullPage: true });
    }
  }
  await ctx.close();
}
await browser.close();

if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log("  - " + p);
  process.exitCode = 1;
} else {
  console.log("\nNo layout problems found.");
}
console.log(`Screenshots: ./${OUT}`);
