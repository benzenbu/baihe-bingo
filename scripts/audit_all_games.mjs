import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://127.0.0.1:8080";
const OUT = "/opt/cursor/artifacts";
fs.mkdirSync(OUT, { recursive: true });

const errors = [];
const failed = [];
const consoles = [];
const problems = [];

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
  if (msg.type() === "error") consoles.push(msg.text());
});
page.on("response", (res) => {
  if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
});

const overflow = () =>
  page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
const badText = async (label) => {
  const text = await page.locator("body").innerText();
  if (/\bundefined\b|\bNaN\b/.test(text)) problems.push(label + " bad text");
  const ov = await overflow();
  if (ov.doc > 390 || ov.body > 390) problems.push(label + " overflow");
};
const backArcade = async () => {
  if (await page.locator("#arcadeBack").count()) await page.locator("#arcadeBack").click();
  await page.waitForSelector("[data-arcade-cat]");
};
const openMode = async (id) => {
  await page.locator('.nav button[data-go="arcade"]').click();
  if (await page.locator("#arcadeBack").count()) await backArcade();
  await page.locator(`[data-arcade-cat="semua"]`).click();
  await page.locator(`#view-arcade [data-arcade="${id}"]`).click();
  await page.waitForTimeout(150);
};

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card", { timeout: 20000 });
const robots = await page.locator('meta[name="robots"]').getAttribute("content");
await badText("beranda");

await page.locator("#catalog .card").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#copyLink").click();
await page.locator("#closeSheet").click();

for (const tab of ["bingo", "gacha", "profil"]) {
  await page.locator(`.nav button[data-go="${tab}"]`).click();
  await page.waitForTimeout(200);
  await badText(tab);
}
await page.locator("#pullBtn").click();
await page.waitForTimeout(600);
await badText("gacha-pull");

const modes = [
  "swipe", "vs", "wheel", "alchemy", "map", "guess", "gem", "fortune", "tarot", "tier",
  "quiz", "mood", "higher", "time", "dice", "thick", "duel", "chain", "authors", "kolase",
  "thread", "wrapped", "orbit", "claw", "scratch", "slot", "path", "memory", "plinko",
  "pinata", "balloon", "catch", "gasha", "cookie", "stack", "whack", "race", "pinball",
  "safe", "soup",
];

for (const id of modes) {
  await openMode(id);
  await badText(id + "-open");
}

await openMode("swipe");
await page.locator("#swipeSave").click();
await page.waitForTimeout(250);
await badText("swipe-save");

await openMode("wheel");
await page.locator("#spinBtn").click();
await page.locator('.nav button[data-go="bingo"]').click();
await page.waitForTimeout(200);
await badText("wheel-leave");

await openMode("claw");
await page.locator("#clawDrop").click();
await page.locator("#arcadeBack").click();
await page.waitForTimeout(200);
await openMode("claw");
await page.locator("#clawDrop").click();
await page.waitForSelector("#clawPrize .prize-card", { timeout: 4000 });
await badText("claw-play");

await openMode("scratch");
const scratchTouch = await page.locator("#scratchCanvas").evaluate((el) => getComputedStyle(el).touchAction);
if (scratchTouch !== "none") problems.push("scratch touch-action");
await page.locator("#scratchAll").click();
await page.waitForSelector("#view-arcade .prize-card");
await badText("scratch-play");

await openMode("slot");
await page.locator("#slotSpin").click();
await page.locator("#arcadeBack").click();
await openMode("slot");
if (await page.locator("#slotSpin").isDisabled()) problems.push("slot stuck");
await page.locator("#slotSpin").click();
await page.waitForSelector("#slotHits .prize-card", { timeout: 5000 });
await badText("slot-play");

await openMode("memory");
await page.locator(".mem-card").nth(0).click();
await page.locator(".mem-card").nth(1).click();
await page.locator("#arcadeBack").click();
await openMode("memory");
await page.locator(".mem-card").nth(0).click();
await badText("memory-play");

await openMode("plinko");
await page.locator("#plinkoDrop").click();
await page.locator('.nav button[data-go="profil"]').click();
await page.waitForTimeout(200);
await openMode("plinko");
await page.locator("#plinkoDrop").click();
await page.waitForSelector("#plinkoPrize .prize-card", { timeout: 8000 });
await badText("plinko-play");

await openMode("pinata");
await page.screenshot({ path: `${OUT}/pinata_ponsel.png` });
for (let i = 0; i < 5; i++) await page.locator("#pinataBtn").click();
await page.waitForSelector("#pinataAgain");
if ((await page.locator("#view-arcade .prize-card").count()) !== 5) problems.push("pinata cards");
await page.locator("#view-arcade .prize-card [data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await badText("pinata-play");

await openMode("balloon");
await page.locator("[data-balloon]").first().click({ force: true });
await page.waitForSelector("#balloonPrize .prize-card");
await badText("balloon-play");

await openMode("catch");
await page.locator("#catchStart").click();
await page.waitForTimeout(400);
await page.locator("#arcadeBack").click();
await openMode("catch");
if ((await page.locator("#catchStart").innerText()).includes("Sedang")) problems.push("catch stuck");
await badText("catch-leave");

await openMode("gasha");
await page.locator("#gashaKnob").click();
await page.locator("#arcadeBack").click();
await openMode("gasha");
if (await page.locator("#gashaKnob").isDisabled()) problems.push("gasha stuck");
await page.locator("#gashaKnob").click();
await page.waitForSelector("#gashaPrize .prize-card", { timeout: 4000 });
await badText("gasha-play");

await openMode("cookie");
await page.screenshot({ path: `${OUT}/fortune_cookie_ponsel.png` });
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.waitForSelector(".fortune-slip");
await badText("cookie-play");

await openMode("stack");
await page.locator("#stackDrop").click();
await page.waitForSelector("#stackMoving");
await page.locator("#stackDrop").click();
await page.waitForTimeout(200);
if ((await page.locator("#stackHaul .prize-card").count()) < 1) problems.push("stack haul");
await page.locator("#arcadeBack").click();
await badText("stack-play");

await openMode("whack");
await page.locator("#whackStart").click();
await page.waitForTimeout(900);
const hole = page.locator(".whack-hole.teal, .whack-hole.gold").first();
if (await hole.count()) await hole.click();
await page.locator("#arcadeBack").click();
await openMode("whack");
await badText("whack-play");

await openMode("race");
await page.screenshot({ path: `${OUT}/genre_race_ponsel.png` });
await page.locator("[data-race]").first().click();
await page.locator("#raceStart").click();
await page.waitForSelector("#raceOut .prize-card", { timeout: 12000 });
if ((await page.locator("#raceOut .prize-card").count()) !== 3) problems.push("race prizes");
await badText("race-play");

await openMode("pinball");
await page.screenshot({ path: `${OUT}/pinball_ponsel.png` });
await page.locator("#pinballShoot").click();
await page.waitForSelector("#pinballPrize .prize-card", { timeout: 10000 });
await badText("pinball-play");

await openMode("safe");
for (let n = 1; n <= 50; n++) {
  await page.locator("#safeInput").fill(String(n));
  await page.locator("#safeGuess").click();
  if (await page.locator("#safePrize .prize-card").count()) break;
}
if (!(await page.locator("#safePrize .prize-card").count())) problems.push("safe prize");
await badText("safe-play");

await openMode("soup");
await page.screenshot({ path: `${OUT}/dapur_ramuan_ponsel.png` });
await page.locator("[data-soup]").nth(0).click();
await page.locator("[data-soup]").nth(1).click();
await page.locator("[data-soup]").nth(2).click();
await page.locator("#soupCook").click();
await page.waitForSelector("#soupMenu .prize-card", { timeout: 4000 });
if ((await page.locator("#soupMenu .prize-card").count()) !== 3) problems.push("soup menu");
await page.locator("#soupMenu .prize-card [data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await badText("soup-play");

await openMode("guess");
await page.waitForSelector("[data-guess]", { timeout: 8000 });
await page.locator("[data-guess]").first().click();
await badText("guess-play");

await openMode("path");
for (let i = 0; i < 4; i++) await page.locator("[data-path]").first().click();
await page.waitForSelector("#pathAgain");
await badText("path-play");

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (errors.length) problems.push("page errors: " + errors.join(" | "));
if (consoles.length) problems.push("console: " + consoles.join(" | "));
if (failed.length) problems.push("404: " + failed.join(" | "));

console.log({ robots, robotsTxt, problems, errors, consoles, failed });
if (problems.length) {
  console.error("AUDIT FAIL");
  process.exit(1);
}
console.log("AUDIT OK");
