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
const overs = [];
const mark = async (name) => {
  const ov = await overflow();
  overs.push({ name, ...ov });
  return ov;
};

await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector("[data-arcade-cat]");
const cats = await page.locator("[data-arcade-cat]").count();
await page.locator('[data-arcade-cat="visual"]').click();
await page.waitForSelector('#view-arcade [data-arcade="claw"]');
const visualCount = await page.locator("#view-arcade .arcade-grid [data-arcade]").count();
await mark("arcade");

await page.locator('#view-arcade [data-arcade="claw"]').click();
await page.waitForSelector("#clawDrop");
await page.screenshot({ path: `${OUT}/claw_ponsel.png` });
await mark("claw");
await page.locator("#clawRight").click();
await page.locator("#clawDrop").click();
await page.waitForSelector("#clawPrize .prize-card", { timeout: 4000 });
const clawTitle = await page.locator("#clawPrize .prize-card h3").innerText();
await page.locator("#clawPrize [data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="scratch"]').click();
await page.waitForSelector("#scratchCanvas");
await page.screenshot({ path: `${OUT}/scratch_ponsel.png` });
await mark("scratch");
await page.locator("#scratchAll").click();
await page.waitForSelector("#view-arcade .prize-card");
const scratchTitle = await page.locator("#view-arcade .prize-card h3").innerText();
await page.locator("#scratchNew").click();
await page.waitForSelector("#scratchCanvas");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="slot"]').click();
await page.locator("#slotSpin").click();
await page.waitForSelector("#slotHits .prize-card", { timeout: 5000 });
const slotHits = await page.locator("#slotHits .prize-card").count();
await mark("slot");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="path"]').click();
for (let i = 0; i < 4; i++) {
  await page.locator("[data-path]").first().click();
}
await page.waitForSelector("#pathAgain");
const pathHits = await page.locator("#view-arcade .prize-card").count();
await mark("path");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="memory"]').click();
await page.waitForSelector(".mem-card");
const memCards = await page.locator(".mem-card").count();
await page.locator(".mem-card").nth(0).click();
await page.locator(".mem-card").nth(1).click();
await mark("memory");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="plinko"]').click();
await page.waitForSelector("#plinkoCanvas");
await page.screenshot({ path: `${OUT}/plinko_ponsel.png` });
await mark("plinko");
await page.locator("#plinkoDrop").click();
await page.waitForSelector("#plinkoPrize .prize-card", { timeout: 8000 });
const plinkoTitle = await page.locator("#plinkoPrize .prize-card h3").innerText();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="fish"]').click();
await page.waitForSelector("#fishCast");
await page.screenshot({ path: `${OUT}/mancing_ponsel.png` });
await mark("fish");
await page.locator("#fishCast").click();
await page.waitForSelector("#fishPull", { timeout: 5000 });
await page.locator("#fishPull").click();
await page.waitForSelector("#fishPrize .prize-card");
const fishTitle = await page.locator("#fishPrize .prize-card h3").innerText();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="balloon"]').click();
await page.waitForSelector("[data-balloon]");
await page.locator("[data-balloon]").first().click({ force: true });
await page.waitForSelector("#balloonPrize .prize-card");
const balloonTitle = await page.locator("#balloonPrize .prize-card h3").innerText();
await mark("balloon");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="catch"]').click();
await page.locator("#catchStart").click();
await page.waitForTimeout(1200);
await page.locator("#catchRight").click();
await mark("catch");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="gasha"]').click();
await page.locator("#gashaKnob").click();
await page.waitForSelector("#gashaPrize .prize-card", { timeout: 4000 });
const gashaTitle = await page.locator("#gashaPrize .prize-card h3").innerText();
await mark("gasha");

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

const result = {
  robots,
  robotsTxt,
  cats,
  visualCount,
  clawTitle,
  scratchTitle,
  slotHits,
  pathHits,
  memCards,
  plinkoTitle,
  fishTitle,
  balloonTitle,
  gashaTitle,
  overs,
  errors,
  consoles,
  failed,
};
console.log(result);

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (cats !== 5) problems.push("category pills");
if (visualCount !== 10) problems.push("visual modes");
if (!clawTitle) problems.push("claw");
if (!scratchTitle) problems.push("scratch");
if (slotHits < 1) problems.push("slot empty");
if (pathHits !== 3) problems.push("path hits");
if (memCards !== 12) problems.push("memory grid");
if (!plinkoTitle) problems.push("plinko");
if (!fishTitle) problems.push("fish");
if (!balloonTitle) problems.push("balloon");
if (!gashaTitle) problems.push("gasha");
for (const ov of overs) {
  if (ov.doc > 390 || ov.body > 390) problems.push("overflow " + ov.name);
}
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
