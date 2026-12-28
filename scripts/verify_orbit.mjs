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
await page.waitForTimeout(400);

const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const overflow = () =>
  page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    win: window.innerWidth,
  }));

const berandaChip = await page.locator('.quick-modes [data-arcade="orbit"]').count();
await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector(".orbit-launch");
const launch = await page.locator(".orbit-launch").count();
const firstMode = await page.locator("#view-arcade .arcade-grid [data-arcade]").first().getAttribute("data-arcade");
const ovArcade = await overflow();

await page.locator(".orbit-launch").click();
await page.waitForSelector("#orbitStage .orbit-sat");
await page.waitForTimeout(300);
const sats = await page.locator("#orbitStage .orbit-sat").count();
const scores = await page.locator("#orbitStage .orbit-score").allInnerTexts();
const centerTitle = await page.locator(".orbit-center b").innerText();
const trailCount = await page.locator("[data-orbit-trail]").count();
await page.screenshot({ path: `${OUT}/orbit_kemiripan_ponsel.png`, fullPage: false });
const ovOrbit = await overflow();

const firstSatTitle = await page.locator(".orbit-sat").first().locator("b").innerText();
await page.locator(".orbit-sat").first().locator(".orbit-sat-main").click();
await page.waitForTimeout(250);
const afterJump = await page.locator(".orbit-center b").innerText();
const trailAfter = await page.locator("[data-orbit-trail]").count();
const xpText = await page.locator("#xpLabel").innerText();
const ovJump = await overflow();

await page.locator(".orbit-dock [data-open]").click();
await page.waitForSelector("#copyLink");
const sheetTitle = await page.locator("#sheetCard h2").innerText();
const copyBtn = await page.locator("#copyLink").count();
await page.locator("#closeSheet").click();

await page.locator(".orbit-dock .want").click();
await page.waitForTimeout(150);
const wantOn = await page.locator(".orbit-dock .want.on-want").count();

await page.locator("#orbitRand").click();
await page.waitForTimeout(250);
const afterRand = await page.locator(".orbit-center b").innerText();
const satsAfterRand = await page.locator("#orbitStage .orbit-sat").count();

await page.locator("#orbitQ").fill("Cahaya Senja");
await page.waitForTimeout(200);
const hitCount = await page.locator("[data-orbit-start]").count();
if (hitCount) await page.locator("[data-orbit-start]").first().click();
await page.waitForTimeout(200);
const afterSearch = await page.locator(".orbit-center b").innerText();
await page.locator(".orbit-sat").first().locator(".orbit-sat-main").click();
await page.waitForTimeout(200);
await page.locator("[data-orbit-trail]").first().click();
await page.waitForTimeout(150);
const afterTrail = await page.locator(".orbit-center b").innerText();

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

console.log({
  robots,
  robotsTxt,
  berandaChip,
  launch,
  firstMode,
  sats,
  scores,
  centerTitle,
  trailCount,
  firstSatTitle,
  afterJump,
  trailAfter,
  xpText,
  sheetTitle,
  copyBtn,
  afterRand,
  satsAfterRand,
  hitCount,
  afterSearch,
  afterTrail,
  wantOn,
  ovArcade,
  ovOrbit,
  ovJump,
  errors,
  consoles,
  failed,
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (berandaChip !== 1) problems.push("beranda shortcut");
if (launch !== 1) problems.push("arcade shortcut");
if (firstMode !== "orbit") problems.push("orbit not first");
if (sats !== 6) problems.push("need 6 satellites");
if (!scores.every((s) => /\d+% cocok/.test(s))) problems.push("match badges");
if (!centerTitle) problems.push("center missing");
if (afterJump === centerTitle) problems.push("jump did not change center");
if (trailAfter < 2) problems.push("trail missing");
if (!xpText.includes("XP") || xpText.startsWith("0 ")) problems.push("xp not awarded");
if (!sheetTitle) problems.push("synopsis sheet");
if (copyBtn !== 1) problems.push("copy link");
if (satsAfterRand !== 6) problems.push("acak pusat");
if (afterRand === afterJump) problems.push("acak pusat unchanged");
if (hitCount < 1) problems.push("search hits");
if (!afterSearch.includes("Cahaya Senja")) problems.push("search start");
if (afterTrail !== afterSearch) problems.push("trail jump back");
if (wantOn !== 1) problems.push("ingin dibaca");
for (const ov of [ovArcade, ovOrbit, ovJump]) {
  if (ov.doc > 390 || ov.body > 390) problems.push("overflow");
}
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
