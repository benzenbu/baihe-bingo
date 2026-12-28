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
  if (ov.doc > 390 || ov.body > 390) problems.push(label + " overflow " + ov.doc);
};
const backArcade = async () => {
  if (await page.locator("#zonaBack").count()) await page.locator("#zonaBack").click();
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
await page.screenshot({ path: `${OUT}/beranda_52shuku_ponsel.png` });

const palette = await page.evaluate(() => {
  const css = getComputedStyle(document.documentElement);
  const body = getComputedStyle(document.body);
  const top = getComputedStyle(document.querySelector(".topbar"));
  return {
    bg: css.getPropertyValue("--bg").trim(),
    ink: css.getPropertyValue("--ink").trim(),
    bodyBg: body.backgroundColor,
    header: top.backgroundImage,
  };
});
if (palette.bg.toUpperCase() !== "#E6EEF1") problems.push("bg token " + palette.bg);
if (palette.ink.toUpperCase() !== "#242B2D") problems.push("ink token " + palette.ink);
if (!/73,\s*163,\s*127/.test(palette.header) && !/#49A37F/i.test(palette.header)) {
  problems.push("header gradient " + palette.header);
}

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

await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector("[data-arcade-cat]");
await page.screenshot({ path: `${OUT}/arcade_52shuku_ponsel.png` });
await page.locator("[data-zona]").first().click();
await page.waitForSelector(".zona-hero");
await badText("zona");
await page.screenshot({ path: `${OUT}/zona_penulis_52shuku_ponsel.png` });

const modes = [
  "swipe", "vs", "wheel", "alchemy", "map", "guess", "gem", "fortune", "tarot", "tier",
  "quiz", "mood", "higher", "time", "dice", "thick", "duel", "chain", "authors", "kolase",
  "thread", "wrapped", "orbit", "claw", "scratch", "slot", "path", "memory", "plinko",
  "pinata", "balloon", "catch", "gasha", "cookie", "stack", "whack", "race", "pinball",
  "safe", "soup", "hof", "radarp", "duelp", "timeline", "gachap", "wheelp",
];

for (const id of modes) {
  if (["hof", "radarp", "duelp", "timeline", "gachap", "wheelp", "authors"].includes(id)) {
    await page.locator('.nav button[data-go="arcade"]').click();
    if (await page.locator("#arcadeBack").count()) await backArcade();
    if (!(await page.locator(".zona-hero").count()) && !(await page.locator("[data-zona-mode]").count())) {
      await page.locator("[data-zona]").first().click();
    }
    await page.locator(`[data-zona-mode="${id}"]`).click();
    await page.waitForTimeout(150);
  } else {
    await openMode(id);
  }
  await badText(id + "-open");
}

await openMode("pinata");
await page.screenshot({ path: `${OUT}/minigame_52shuku_ponsel.png` });
for (let i = 0; i < 5; i++) await page.locator("#pinataBtn").click();
await page.waitForSelector("#pinataAgain");
if ((await page.locator("#view-arcade .prize-card").count()) !== 5) problems.push("pinata cards");
await page.locator("#view-arcade .prize-card [data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await badText("pinata-play");

await openMode("pinball");
const bumperCopy = await page.locator("#pinballPrize").innerText();
if (!/mint, biru kabut, dan pasir/.test(bumperCopy)) problems.push("pinball copy");
await page.locator("#pinballShoot").click();
await page.waitForSelector("#pinballPrize .prize-card", { timeout: 10000 });
await badText("pinball-play");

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
await page.locator("#scratchAll").click();
await page.waitForSelector("#view-arcade .prize-card");
await badText("scratch-play");

await openMode("slot");
await page.locator("#slotSpin").click();
await page.waitForSelector("#slotHits .prize-card", { timeout: 5000 });
await badText("slot-play");

await openMode("plinko");
await page.locator("#plinkoDrop").click();
await page.waitForSelector("#plinkoPrize .prize-card", { timeout: 8000 });
await badText("plinko-play");

await openMode("cookie");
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
await badText("stack-play");

await openMode("soup");
await page.locator("[data-soup]").nth(0).click();
await page.locator("[data-soup]").nth(1).click();
await page.locator("[data-soup]").nth(2).click();
await page.locator("#soupCook").click();
await page.waitForSelector("#soupMenu .prize-card", { timeout: 4000 });
await badText("soup-play");

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (errors.length) problems.push("page errors: " + errors.join(" | "));
if (consoles.length) problems.push("console: " + consoles.join(" | "));
if (failed.length) problems.push("404: " + failed.join(" | "));

console.log({ robots, robotsTxt, palette, problems, errors, consoles, failed });
if (problems.length) {
  console.error("AUDIT FAIL");
  process.exit(1);
}
console.log("AUDIT OK");
