import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://127.0.0.1:8080";
const OUT = "/opt/cursor/artifacts";
fs.mkdirSync(OUT, { recursive: true });

const errors = [];
const failed = [];
const consoles = [];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
page.on("pageerror", (err) => errors.push(String(err)));
page.on("console", (msg) => {
  if (msg.type() === "error") consoles.push(`${msg.type()}: ${msg.text()}`);
});
page.on("response", (res) => {
  if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
});

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card", { timeout: 20000 });
await page.waitForTimeout(500);

await page.locator("#catalog .card").first().click();
await page.waitForSelector("#synText p", { timeout: 15000 });

const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const paras = await page.locator("#synText p").count();
const synText = await page.locator("#synText").innerText();
const header = await page.locator(".sheet-head h2").innerText();
const close = await page.locator("#closeSheet").innerText();
const pills = await page.locator(".stat-pill").count();
const tags = await page.locator(".sheet-body .tag").count();
const label = await page.locator(".syn-card h3").innerText();
const actions = await page.locator(".sheet-foot button, .sheet-foot a").allInnerTexts();

const layout = await page.evaluate(() => {
  const head = document.querySelector(".sheet-head").getBoundingClientRect();
  const body = document.querySelector(".sheet-body");
  const first = document.querySelector(".sheet-body").getBoundingClientRect();
  const foot = document.querySelector(".sheet-foot").getBoundingClientRect();
  body.scrollTop = 180;
  const after = document.querySelector(".syn-card").getBoundingClientRect();
  return {
    headBottom: head.bottom,
    bodyTop: first.top,
    footTop: foot.top,
    scrolledCardTop: after.top,
    bodyScroll: body.scrollTop,
    overflowX: document.documentElement.scrollWidth,
    win: window.innerWidth,
  };
});

await page.screenshot({ path: `${OUT}/novel_sinopsis_ponsel.png` });

const source = await page.evaluate(async () => {
  const chunk = await (await fetch("assets/data/syn/chunk-00.json")).json();
  return chunk["0"];
});
const compact = (s) => s.replace(/\s+/g, "");
const preserved = compact(synText) === compact(source);

await page.locator("#closeSheet").click();
await page.locator('#view-beranda [data-arcade="swipe"]').click();
await page.waitForSelector("#swipeDeck .swipe-card.top", { timeout: 10000 });
await page.screenshot({ path: `${OUT}/swipe_ponsel.png` });

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

console.log({
  robots,
  header,
  close,
  pills,
  tags,
  label,
  paras,
  synLen: synText.length,
  actions,
  layout,
  preserved,
  sourceLen: source.length,
  errors,
  consoles,
  failed,
  robotsTxt,
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (paras < 2) problems.push("synopsis not paragraphed");
if (pills < 4) problems.push("stat pills missing");
if (tags < 1) problems.push("tags missing");
if (label !== "Sinopsis Lengkap") problems.push("label missing");
if (!close.includes("✕")) problems.push("close button");
if (!actions.some((t) => t.includes("Ingin Dibaca"))) problems.push("want button");
if (!actions.some((t) => t.includes("Sudah Dibaca"))) problems.push("read button");
if (!actions.some((t) => t.includes("Baca di 52shuku"))) problems.push("read link");
if (layout.bodyTop < layout.headBottom - 1) problems.push("body clips into header");
if (layout.overflowX > 390) problems.push("overflow");
if (!preserved) problems.push("synopsis text changed");
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
