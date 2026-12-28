import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://127.0.0.1:8080";
const OUT = "/opt/cursor/artifacts";
fs.mkdirSync(OUT, { recursive: true });

const errors = [];
const failed = [];
const consoles = [];
const problems = [];

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
page.setDefaultTimeout(45000);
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
  if (!(await page.locator('.nav button[data-go="arcade"]').isVisible())) {
    await page.locator("#gameHudBack").click();
  }
  await page.locator('.nav button[data-go="arcade"]').click();
  await page.waitForSelector("[data-arcade-cat]");
  await page.waitForTimeout(180);
};
const openMode = async (id) => {
  await openArcadeLobby();
  await page.locator(`[data-arcade-cat="semua"]`).click();
  await page.locator(`#view-arcade .arcade-grid [data-arcade="${id}"]`).click();
  await page.waitForFunction(() => document.body.classList.contains("play-mode"));
  await page.waitForTimeout(160);
};

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card", { timeout: 20000 });
const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const catalogCount = await page.locator("#brandSub").innerText();
if (!/10\.205/.test(catalogCount)) problems.push("catalog count " + catalogCount);
await check("beranda");
if (await playOn()) problems.push("beranda play-mode");
await page.screenshot({ path: `${OUT}/beranda_52shuku_ponsel.png`, timeout: 60000 });

await page.locator("#catalog .card").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#copyLink").click();
await page.locator("#closeSheet").click();

for (const tab of ["bingo", "gacha", "profil"]) {
  if (await playOn()) await exitPlay();
  await page.locator(`.nav button[data-go="${tab}"]`).click();
  await page.waitForTimeout(200);
  await check(tab);
}
if (await playOn()) await exitPlay();
await page.locator('.nav button[data-go="gacha"]').click();
await page.locator("#pullBtn").scrollIntoViewIfNeeded();
await page.locator("#pullBtn").click();
await page.waitForTimeout(600);
await check("gacha-pull");
if (await playOn()) problems.push("gacha should stay windowed");
if (!(await page.locator("#siteFooter").isVisible())) problems.push("gacha footer hidden");
await page.locator("#gachaFs").click();
if (!(await playOn()) || !(await chromeHidden())) problems.push("gacha fullscreen");
await check("gacha-fs");
await exitPlay();
if (await playOn()) problems.push("gacha exit");

await page.locator('.nav button[data-go="bingo"]').click();
if (await playOn()) problems.push("bingo should stay windowed");
if (!(await page.locator("#siteFooter").isVisible())) problems.push("bingo footer hidden");
await page.locator("#bingoFs").click();
if (!(await playOn()) || !(await chromeHidden())) problems.push("bingo fullscreen");
await check("bingo-fs");
await exitPlay();

await openArcadeLobby();
await page.screenshot({ path: `${OUT}/arcade_52shuku_ponsel.png`, timeout: 60000 });
await page.locator("#view-arcade [data-zona]").click();
await page.waitForSelector(".zona-hero");
if (!(await playOn()) || !(await chromeHidden())) problems.push("zona fullscreen");
await check("zona");
await page.screenshot({ path: `${OUT}/zona_penulis_52shuku_ponsel.png`, timeout: 60000 });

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

const canvasFill = async (label) => {
  const box = await page.locator("#threeCanvas").boundingBox();
  if (!box || box.width < 389 || box.height < 843) problems.push(label + " canvas not fullscreen");
  const webgl = await page.evaluate(() => {
    const c = document.getElementById("threeCanvas");
    const drawer = document.getElementById("rewardDrawer");
    const cards = [...document.querySelectorAll(".prize-card")].filter((el) => {
      const st = getComputedStyle(el);
      return st.display !== "none" && st.visibility !== "hidden" && el.getBoundingClientRect().height > 8;
    });
    return {
      on: !!(c && c.classList.contains("on") && window.ThreeStage && window.ThreeStage.ready),
      drawerHidden: !drawer || drawer.hidden || getComputedStyle(drawer).display === "none",
      visibleCards: cards.length,
    };
  });
  if (!webgl.on) problems.push(label + " webgl canvas off");
  if (!webgl.drawerHidden) problems.push(label + " reward drawer visible at start");
  if (webgl.visibleCards) problems.push(label + " prize card visible at start");
};

await openMode("pinball");
await page.waitForTimeout(400);
await canvasFill("pinball");
await page.screenshot({ path: `${OUT}/pinball_3d_framed_ponsel.png`, timeout: 60000 });
const bumperCopy = await page.locator("#pinballPrize").textContent();
if (!/mint, biru kabut, dan pasir/.test(bumperCopy || "")) problems.push("pinball copy");
await page.locator("#pinballShoot").click();
await page.waitForSelector("#rewardDrawer .prize-card", { timeout: 40000 });
await page.screenshot({ path: `${OUT}/pinball_reward_sheet_framed_ponsel.png`, timeout: 60000 });
const sheetOpen = await page.evaluate(() => {
  const drawer = document.getElementById("rewardDrawer");
  return !!(drawer && !drawer.hidden && getComputedStyle(drawer).display !== "none");
});
if (!sheetOpen) problems.push("pinball reward sheet missing after win");
await page.locator("#rewardDrawer .prize-card button[data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await page.locator("#rewardClose").click();
const sheetClosed = await page.evaluate(() => document.getElementById("rewardDrawer").hidden);
if (!sheetClosed) problems.push("pinball reward sheet did not close");
await check("pinball-play");

await openMode("pinata");
await page.waitForTimeout(400);
await canvasFill("pinata");
await page.screenshot({ path: `${OUT}/pinata_3d_framed_ponsel.png`, timeout: 60000 });
for (let i = 0; i < 5; i++) await page.locator("#pinataBtn").click();
await page.waitForSelector("#pinataAgain");
if ((await page.locator("#rewardDrawer .prize-card").count()) !== 5) problems.push("pinata cards");
await check("pinata-play");

await openMode("claw");
await page.waitForTimeout(400);
await canvasFill("claw");
await page.screenshot({ path: `${OUT}/claw_3d_framed_ponsel.png`, timeout: 60000 });
await page.locator("#clawDrop").click();
await exitPlay();
await page.waitForTimeout(200);
await openMode("claw");
await page.locator("#clawDrop").click();
await page.waitForSelector("#rewardDrawer .prize-card", { timeout: 4000 });
await check("claw-play");

await openMode("race");
await page.waitForTimeout(400);
await canvasFill("race");
await page.screenshot({ path: `${OUT}/race_3d_framed_ponsel.png`, timeout: 60000 });
await exitPlay();

await openMode("catch");
await page.waitForTimeout(400);
await canvasFill("catch");
await page.screenshot({ path: `${OUT}/catch_3d_framed_ponsel.png`, timeout: 60000 });
await exitPlay();

await openMode("stack");
await page.waitForTimeout(400);
await canvasFill("stack");
await page.screenshot({ path: `${OUT}/book_stack_3d_framed_ponsel.png`, timeout: 60000 });
await page.locator("#stackDrop").click();
await page.waitForSelector("#stackMoving", { state: "attached" });
await page.locator("#stackDrop").click();
await page.waitForTimeout(200);
if ((await page.locator("#rewardDrawer .prize-card").count()) < 1) problems.push("stack haul");
await exitPlay();
await openMode("stack");
await check("stack-leave");

await openMode("scratch");
await page.locator("#scratchAll").click();
await page.waitForSelector("#rewardDrawer .prize-card");
await check("scratch-play");

await openMode("slot");
await page.locator("#slotSpin").click();
await exitPlay();
await openMode("slot");
if (await page.locator("#slotSpin").isDisabled()) problems.push("slot stuck");
await page.locator("#slotSpin").click();
await page.waitForSelector("#rewardDrawer .prize-card", { timeout: 15000 });
await check("slot-play");

await openMode("plinko");
await page.locator("#plinkoDrop").click();
await exitPlay();
await openMode("plinko");
await page.locator("#plinkoDrop").click();
await page.waitForSelector("#rewardDrawer .prize-card", { timeout: 25000 });
await check("plinko-play");

await openMode("cookie");
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.locator("#cookieTapBtn").click();
await page.waitForSelector("#rewardDrawer .prize-card");
await check("cookie-play");

await openMode("soup");
await page.locator("[data-soup]").nth(0).click();
await page.locator("[data-soup]").nth(1).click();
await page.locator("[data-soup]").nth(2).click();
await page.locator("#soupCook").click();
await page.waitForSelector("#rewardDrawer .prize-card", { timeout: 4000 });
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
