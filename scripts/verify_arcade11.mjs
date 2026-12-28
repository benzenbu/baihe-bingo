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
const cats = await page.locator("[data-arcade-cat]").count();
await page.screenshot({ path: `${OUT}/arcade_baru_ponsel.png` });
const ov1 = await overflow();

await page.locator('[data-arcade-cat="kuis"]').click();
const quizModes = await page.locator("#view-arcade [data-arcade]").count();
await page.locator('[data-arcade-cat="semua"]').click();

await page.locator('#view-arcade [data-arcade="dice"]').click();
await page.waitForSelector("#rollDice");
await page.locator("#rollDice").click();
await page.waitForTimeout(200);
await page.screenshot({ path: `${OUT}/dadu_ponsel.png` });
const ovDice = await overflow();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="thick"]').click();
await page.waitForSelector("[data-thick]");
const thickTitle = await page.locator("#view-arcade h3").innerText();
await page.locator("[data-thick]").first().click();
await page.waitForTimeout(150);
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="duel"]').click();
await page.waitForSelector("[data-duel]", { timeout: 15000 });
const hiddenTitle = await page.locator("[data-duel]").first().locator("b").innerText();
await page.screenshot({ path: `${OUT}/duel_ponsel.png` });
await page.locator("[data-duel]").first().click();
await page.waitForSelector("#duelAgain");
const revealed = await page.locator("[data-duel]").first().locator("b").innerText();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="chain"]').click();
await page.locator("#chainRand").click();
await page.waitForSelector("[data-chain], .muted");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="authors"]').click();
await page.waitForSelector("[data-author]");
await page.locator("[data-author]").first().click();
await page.waitForSelector("#authorBack");
await page.screenshot({ path: `${OUT}/penulis_ponsel.png` });
const authorCards = await page.locator("#view-arcade .card").count();
await page.locator("#view-arcade .card").first().click();
await page.waitForSelector("#synText", { timeout: 10000 });
const synLen = (await page.locator("#synText").innerText()).length;
await page.locator("#closeSheet").click();

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
const ovEnd = await overflow();
await browser.close();

console.log({
  robots,
  robotsTxt,
  cats,
  quizModes,
  ov1,
  ovDice,
  ovEnd,
  thickTitle,
  hiddenTitle,
  revealed,
  authorCards,
  synLen,
  errors,
  consoles,
  failed,
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (cats !== 4) problems.push("category pills");
if (quizModes < 5) problems.push("quiz category empty");
for (const ov of [ov1, ovDice, ovEnd]) {
  if (ov.doc > 390 || ov.body > 390) problems.push("overflow");
}
if (hiddenTitle !== "Sinopsis A") problems.push("duel titles not hidden");
if (revealed === "Sinopsis A") problems.push("duel did not reveal");
if (authorCards < 1) problems.push("author novels missing");
if (synLen < 200) problems.push("synopsis");
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
