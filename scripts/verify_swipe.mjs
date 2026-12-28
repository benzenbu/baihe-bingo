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
await page.waitForTimeout(600);

const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const berandaSwipe = await page.locator('#view-beranda [data-arcade="swipe"]').count();

await page.locator('#view-beranda [data-arcade="swipe"]').click();
await page.waitForSelector("#swipeDeck .swipe-card.top", { timeout: 15000 });
await page.screenshot({ path: `${OUT}/swipe_ponsel.png` });

const overflow = await page.evaluate(() => ({
  doc: document.documentElement.scrollWidth,
  body: document.body.scrollWidth,
  win: window.innerWidth,
}));

const firstTitle = await page.locator("#swipeDeck .swipe-card.top .ttl").innerText();
const xpBefore = await page.locator("#xpLabel").innerText();

const card = page.locator("#swipeDeck .swipe-card.top");
const box = await card.boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2 + 120, box.y + box.height / 2, { steps: 8 });
await page.mouse.up();
await page.waitForTimeout(400);

const xpAfter = await page.locator("#xpLabel").innerText();
const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("p52-v1") || "{}"));
const nextTitle = await page.locator("#swipeDeck .swipe-card.top .ttl").innerText();

await page.locator("#swipeUndo").click();
await page.waitForTimeout(200);
const undoTitle = await page.locator("#swipeDeck .swipe-card.top .ttl").innerText();
const xpUndo = await page.locator("#xpLabel").innerText();
const afterUndo = await page.evaluate(() => JSON.parse(localStorage.getItem("p52-v1") || "{}"));

await page.locator("#swipeSyn").click();
await page.waitForSelector("#synText", { timeout: 15000 });
const syn = await page.locator("#synText").innerText();
const link = await page.locator('#sheetCard a[href*="52shuku"]').count();
await page.locator("#closeSheet").click();

await page.locator("#swipeSkip").click();
await page.waitForTimeout(300);
const skipTitle = await page.locator("#swipeDeck .swipe-card.top .ttl").innerText();

await page.locator("#arcadeBack").click();
await page.waitForSelector("#view-arcade .arcade-grid button", { timeout: 8000 });
const arcadeFirst = await page.locator("#view-arcade .arcade-grid button").first().innerText();

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
const html = await page.content();
await browser.close();

console.log({
  robots,
  berandaSwipe,
  overflow,
  firstTitle,
  nextTitle,
  undoTitle,
  skipTitle,
  xpBefore,
  xpAfter,
  xpUndo,
  wantAfterSave: saved.want,
  wantAfterUndo: afterUndo.want,
  synLen: syn.length,
  synStart: syn.slice(0, 100),
  link,
  arcadeFirst,
  robotsTxt,
  errors,
  consoles,
  failed,
  noindex: html.includes("noindex, nofollow"),
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (berandaSwipe < 1) problems.push("beranda entry missing");
if (!arcadeFirst.includes("Swipe Buku")) problems.push("arcade entry missing");
if (overflow.doc > 390 || overflow.body > 390) problems.push("overflow");
if (!saved.want || saved.want.length < 1) problems.push("save did not add want");
if (xpAfter === xpBefore) problems.push("xp did not increase");
if (undoTitle !== firstTitle) problems.push("undo did not restore card");
if (afterUndo.want && afterUndo.want.length) problems.push("undo did not remove want");
if (xpUndo !== xpBefore) problems.push("undo did not restore xp");
if (syn.length < 200) problems.push("synopsis too short");
if (!link) problems.push("52shuku link missing");
if (skipTitle === undoTitle) problems.push("skip did not advance");
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
