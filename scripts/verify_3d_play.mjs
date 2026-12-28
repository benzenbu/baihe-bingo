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
const check = async (label) => {
  const text = await page.locator("body").innerText();
  if (/\bundefined\b|\bNaN\b/.test(text)) problems.push(label + " bad text");
  const ov = await overflow();
  if (ov.doc > 390 || ov.body > 390) problems.push(label + " overflow " + ov.doc + "/" + ov.body);
};
const playOn = () => page.evaluate(() => document.body.classList.contains("play-mode"));
const chromeHidden = () =>
  page.evaluate(() => {
    const top = getComputedStyle(document.querySelector(".topbar")).display;
    const nav = getComputedStyle(document.querySelector(".nav")).display;
    return top === "none" && nav === "none";
  });
const exitPlay = async () => {
  await page.locator("#gameHudBack").click();
  await page.waitForTimeout(120);
};
const openArcadeLobby = async () => {
  if (await playOn()) await exitPlay();
  if (await playOn()) await exitPlay();
  await page.locator('.nav button[data-go="arcade"]').click();
  await page.waitForSelector("[data-arcade-cat]");
};
const openMode = async (id) => {
  await openArcadeLobby();
  await page.locator(`[data-arcade-cat="semua"]`).click();
  await page.locator(`#view-arcade .arcade-grid [data-arcade="${id}"]`).click();
  await page.waitForTimeout(160);
};

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card", { timeout: 20000 });
const robots = await page.locator('meta[name="robots"]').getAttribute("content");
await check("beranda");
if (await playOn()) problems.push("beranda play-mode");
await page.screenshot({ path: `${OUT}/beranda_52shuku_ponsel.png` });

await page.locator("#catalog .card").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#copyLink").click();
await page.locator("#closeSheet").click();

for (const tab of ["bingo", "gacha", "profil"]) {
  await page.locator(`.nav button[data-go="${tab}"]`).click();
  await page.waitForTimeout(200);
  await check(tab);
}
await page.locator('.nav button[data-go="gacha"]').click();
await page.locator("#pullBtn").scrollIntoViewIfNeeded();
await page.locator("#pullBtn").click();
await page.waitForTimeout(600);
await check("gacha-pull");
await page.locator("#gachaFs").click();
if (!(await playOn()) || !(await chromeHidden())) problems.push("gacha fullscreen");
await check("gacha-fs");
await exitPlay();
if (await playOn()) problems.push("gacha exit");

await page.locator('.nav button[data-go="bingo"]').click();
await page.locator("#bingoFs").click();
if (!(await playOn()) || !(await chromeHidden())) problems.push("bingo fullscreen");
await check("bingo-fs");
await exitPlay();

await openArcadeLobby();
await page.screenshot({ path: `${OUT}/arcade_52shuku_ponsel.png` });
await page.locator("#view-arcade [data-zona]").click();
await page.waitForSelector(".zona-hero");
if (!(await playOn()) || !(await chromeHidden())) problems.push("zona fullscreen");
await check("zona");
await page.screenshot({ path: `${OUT}/zona_penulis_52shuku_ponsel.png` });

const modes = [
  "swipe", "vs", "wheel", "alchemy", "map", "guess", "gem", "fortune", "tarot", "tier",
  "quiz", "mood", "higher", "time", "dice", "thick", "duel", "chain", "kolase",
  "thread", "wrapped", "orbit", "claw", "scratch", "slot", "path", "memory", "plinko",
  "pinata", "balloon", "catch", "gasha", "cookie", "stack", "whack", "race", "pinball",
  "safe", "soup",
];
const zonaModes = ["hof", "radarp", "duelp", "authors", "timeline", "gachap", "wheelp"];

for (const id of modes) {
  await openMode(id);
  if (!(await playOn()) || !(await chromeHidden())) problems.push(id + " not fullscreen");
  if (!(await page.locator("#gameHud").isVisible())) problems.push(id + " hud missing");
  await check(id + "-open");
  await exitPlay();
  if (await playOn()) problems.push(id + " back stuck");
  await page.waitForSelector("[data-arcade-cat]");
}

for (const id of zonaModes) {
  await openArcadeLobby();
  await page.locator("#view-arcade [data-zona]").click();
  await page.waitForSelector(".zona-hero");
  await page.locator(`.zona-card[data-zona-mode="${id}"]`).click();
  await page.waitForTimeout(160);
  if (!(await playOn()) || !(await chromeHidden())) problems.push(id + " not fullscreen");
  await check(id + "-open");
  await exitPlay();
  if (!(await page.locator(".zona-hero").count())) problems.push(id + " back not zona");
}

await openMode("pinball");
await page.screenshot({ path: `${OUT}/pinball_3d_ponsel.png` });
const bumperCopy = await page.locator("#pinballPrize").innerText();
if (!/mint, biru kabut, dan pasir/.test(bumperCopy)) problems.push("pinball copy");
await page.locator("#pinballShoot").click();
await page.waitForSelector("#pinballPrize .prize-card", { timeout: 10000 });
await check("pinball-play");
await page.locator("#pinballPrize .prize-card [data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();

await openMode("pinata");
await page.screenshot({ path: `${OUT}/pinata_3d_ponsel.png` });
for (let i = 0; i < 5; i++) await page.locator("#pinataBtn").click();
await page.waitForSelector("#pinataAgain");
if ((await page.locator("#view-arcade .prize-card").count()) !== 5) problems.push("pinata cards");
await check("pinata-play");

await openMode("claw");
await page.screenshot({ path: `${OUT}/claw_atau_stack_3d_ponsel.png` });
await page.locator("#clawDrop").click();
await exitPlay();
await page.waitForTimeout(200);
await openMode("claw");
await page.locator("#clawDrop").click();
await page.waitForSelector("#clawPrize .prize-card", { timeout: 4000 });
await check("claw-play");

await openMode("stack");
await page.locator("#stackDrop").click();
await page.waitForSelector("#stackMoving");
await page.locator("#stackDrop").click();
await page.waitForTimeout(200);
if ((await page.locator("#stackHaul .prize-card").count()) < 1) problems.push("stack haul");
await exitPlay();
await openMode("stack");
await check("stack-leave");

await openMode("scratch");
await page.locator("#scratchAll").click();
await page.waitForSelector("#view-arcade .prize-card");
await check("scratch-play");

await openMode("slot");
await page.locator("#slotSpin").click();
await exitPlay();
await openMode("slot");
if (await page.locator("#slotSpin").isDisabled()) problems.push("slot stuck");
await page.locator("#slotSpin").click();
await page.waitForSelector("#slotHits .prize-card", { timeout: 5000 });
await check("slot-play");

await openMode("plinko");
await page.locator("#plinkoDrop").click();
await exitPlay();
await openMode("plinko");
await page.locator("#plinkoDrop").click();
await page.waitForSelector("#plinkoPrize .prize-card", { timeout: 8000 });
await check("plinko-play");

await openMode("cookie");
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.waitForSelector(".fortune-slip");
await check("cookie-play");

await openMode("soup");
await page.locator("[data-soup]").nth(0).click();
await page.locator("[data-soup]").nth(1).click();
await page.locator("[data-soup]").nth(2).click();
await page.locator("#soupCook").click();
await page.waitForSelector("#soupMenu .prize-card", { timeout: 4000 });
await check("soup-play");

await openMode("wheel");
await page.locator("#spinBtn").click();
await exitPlay();
await page.waitForSelector("[data-arcade-cat]");
await check("wheel-leave");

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
