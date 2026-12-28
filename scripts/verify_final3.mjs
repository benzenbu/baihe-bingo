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

await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector("[data-arcade-cat]");
await page.screenshot({ path: `${OUT}/arcade_kategori_ponsel.png` });
const cats = await page.locator("[data-arcade-cat]").count();
const ov1 = await overflow();

await page.locator('#view-arcade [data-arcade="dice"]').click();
await page.waitForSelector("#rollDice");
await page.screenshot({ path: `${OUT}/dadu_ponsel.png` });
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="kolase"]').click();
await page.locator("#kolasePop").click();
await page.waitForSelector(".kolase-cell");
const filled = await page.locator(".kolase-cell b").count();
const firstTitle = await page.locator(".kolase-cell").first().locator("b").innerText();
await page.screenshot({ path: `${OUT}/kolase_3x3_ponsel.png` });
const ovKolase = await overflow();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="thread"]').click();
await page.waitForSelector("[data-thread]");
const threadNovels = await page.locator("#view-arcade .card").count();
await page.locator("[data-thread]").first().click();
await page.waitForTimeout(200);
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="wrapped"]').click();
await page.waitForSelector("#dlWrapped");
const wrappedText = await page.locator("#view-arcade").innerText();
await page.screenshot({ path: `${OUT}/wrapped_ponsel.png` });
const ovWrap = await overflow();

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

console.log({
  robots,
  robotsTxt,
  cats,
  ov1,
  ovKolase,
  ovWrap,
  filled,
  firstTitle,
  threadNovels,
  wrappedHasGenre: wrappedText.includes("Top 3 genre"),
  sampleMode: wrappedText.includes("Mode contoh"),
  errors,
  consoles,
  failed,
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (cats !== 4) problems.push("category pills");
for (const ov of [ov1, ovKolase, ovWrap]) {
  if (ov.doc > 390 || ov.body > 390) problems.push("overflow");
}
if (filled !== 9 || firstTitle === "1") problems.push("kolase not filled");
if (threadNovels !== 4) problems.push("thread novels");
if (!wrappedText.includes("Top 3 genre")) problems.push("wrapped missing");
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
