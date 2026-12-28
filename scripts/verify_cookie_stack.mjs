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
await page.locator('[data-arcade-cat="visual"]').click();
await page.waitForSelector('#view-arcade [data-arcade="cookie"]');
const visualCount = await page.locator("#view-arcade .arcade-grid [data-arcade]").count();
const ovArcade = await overflow();

await page.locator('#view-arcade [data-arcade="cookie"]').click();
await page.waitForSelector("#cookieTap");
await page.screenshot({ path: `${OUT}/fortune_cookie_ponsel.png` });
const ovCookie = await overflow();
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.waitForSelector(".fortune-slip");
const cookieTitle = await page.locator("#view-arcade .prize-card h3").innerText();
const slip = await page.locator(".fortune-slip p").innerText();
await page.locator("#view-arcade .prize-card [data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await page.locator("#cookieAgain").click();
await page.waitForSelector("#cookieTapBtn");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="pinata"]').click();
await page.waitForSelector("#pinataTap");
await page.screenshot({ path: `${OUT}/pinata_ponsel.png` });
const ovPinata = await overflow();
for (let i = 0; i < 5; i++) await page.locator("#pinataBtn").click();
await page.waitForSelector("#pinataAgain");
const pinataCards = await page.locator("#view-arcade .prize-card").count();
await page.locator("#view-arcade .prize-card [data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await page.locator("#pinataAgain").click();
await page.waitForSelector("#pinataBtn");
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="stack"]').click();
await page.waitForSelector("#stackDrop");
await page.locator("#stackDrop").click();
await page.waitForSelector("#stackMoving");
await page.waitForTimeout(250);
await page.screenshot({ path: `${OUT}/book_stack_ponsel.png` });
const ovStack = await overflow();
await page.locator("#stackDrop").click();
await page.waitForTimeout(200);
const heightText = await page.locator("#stackHud").innerText();
const earlyHaul = await page.locator("#stackHaul .prize-card").count();
let stackDone = false;
for (let i = 0; i < 30; i++) {
  const label = await page.locator("#stackDrop").innerText();
  if (label.includes("Main Lagi")) {
    stackDone = true;
    break;
  }
  await page.locator("#stackDrop").click();
  await page.waitForTimeout(70);
}
const haulCards = await page.locator("#stackHaul .prize-card").count();
const best = await page.evaluate(() => JSON.parse(localStorage.getItem("p52-v1") || "{}").stackBest || 0);
const ovDone = await overflow();

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

console.log({
  robots,
  robotsTxt,
  visualCount,
  cookieTitle,
  slip,
  pinataCards,
  heightText,
  earlyHaul,
  stackDone,
  haulCards,
  best,
  ovArcade,
  ovCookie,
  ovPinata,
  ovStack,
  ovDone,
  errors,
  consoles,
  failed,
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (visualCount !== 17) problems.push("visual modes");
if (!cookieTitle) problems.push("cookie novel");
if (!slip) problems.push("fortune slip");
if (pinataCards !== 5) problems.push("pinata cards");
if (!stackDone || haulCards < 1 || best < 1) problems.push("stack round");
if (earlyHaul < 1) problems.push("stack haul not immediate");
for (const ov of [ovArcade, ovCookie, ovPinata, ovStack, ovDone]) {
  if (ov.doc > 390 || ov.body > 390) problems.push("overflow");
}
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
