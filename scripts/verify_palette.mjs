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
const overflow = async () =>
  page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    win: window.innerWidth,
  }));

await page.screenshot({ path: `${OUT}/beranda_ponsel.png` });
const ov1 = await overflow();

await page.locator("#catalog").scrollIntoViewIfNeeded();
await page.waitForTimeout(200);
const tagColors = await page.locator("#catalog .card").first().locator(".tag").evaluateAll((els) =>
  els.map((el) => getComputedStyle(el).backgroundColor)
);
await page.screenshot({ path: `${OUT}/daftar_pustaka_ponsel.png` });

await page.locator('.nav button[data-go="bingo"]').click();
await page.waitForSelector(".bingo button", { timeout: 10000 });
await page.screenshot({ path: `${OUT}/bingo_ponsel.png` });
const ov2 = await overflow();

await page.locator('.nav button[data-go="gacha"]').click();
await page.waitForSelector(".mystery-card", { timeout: 8000 });
await page.screenshot({ path: `${OUT}/gacha_ponsel.png` });
const ov3 = await overflow();

await page.locator('.nav button[data-go="profil"]').click();
await page.waitForSelector("#dlProfil", { timeout: 8000 });
await page.screenshot({ path: `${OUT}/profil_ponsel.png` });
const ov4 = await overflow();

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
const html = await page.content();
await browser.close();

const uniqueTagBg = [...new Set(tagColors)];
console.log({
  robots,
  robotsTxt,
  ov1,
  ov2,
  ov3,
  ov4,
  tagCount: tagColors.length,
  uniqueTagBg,
  errors,
  consoles,
  failed,
  noindex: html.includes("noindex, nofollow"),
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
for (const ov of [ov1, ov2, ov3, ov4]) {
  if (ov.doc > 390 || ov.body > 390) problems.push("overflow " + JSON.stringify(ov));
}
if (tagColors.length < 6) problems.push("too few tags");
if (uniqueTagBg.length > 2) problems.push("tags still rainbow: " + uniqueTagBg.join(", "));
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
