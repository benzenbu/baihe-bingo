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
  const text = await page.locator("#app").innerText();
  if (/\bundefined\b|\bNaN\b/.test(text)) problems.push(label + " bad text");
  const ov = await overflow();
  if (ov.doc > 390 || ov.body > 390) problems.push(label + " overflow " + ov.doc);
};

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card", { timeout: 20000 });
const robots = await page.locator('meta[name="robots"]').getAttribute("content");
await check("beranda");
await page.screenshot({ path: `${OUT}/zona_penulis_entry_check.png` });

await page.locator(".view.on [data-zona]").click();
await page.waitForSelector(".zona-hero");
await page.screenshot({ path: `${OUT}/zona_penulis_ponsel.png` });
await check("zona");
const zonaCards = await page.locator(".zona-card").count();

await page.locator('.zona-card[data-zona-mode="hof"]').click();
await page.waitForSelector(".hof-podium");
await page.screenshot({ path: `${OUT}/penulis_hall_ponsel.png` });
await page.locator("[data-hof-sort='works']").click();
await page.locator("[data-hof-genre='Modern']").click();
await page.locator("[data-hof-author]").first().click();
await page.waitForSelector("#view-arcade .card");
await page.locator("#view-arcade .card").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await check("hof");

await page.locator('[data-zona-mode="radarp"]').click();
await page.waitForSelector("[data-radar-author]");
await page.locator("[data-radar-author]").first().click();
await page.waitForSelector(".author-sim");
await page.screenshot({ path: `${OUT}/radar_penulis_ponsel.png` });
const similar = await page.locator(".author-sim").count();
await check("radar");

await page.locator('[data-zona-mode="duelp"]').click();
await page.waitForSelector("[data-author-pick]");
for (let i = 0; i < 7; i++) {
  await page.locator("[data-author-pick]").first().click();
  await page.waitForTimeout(80);
}
await page.waitForSelector("#authorTourneyAgain");
await check("duel");

await page.locator('[data-zona-mode="timeline"]').click();
await page.locator("[data-time-author]").first().click();
await page.waitForSelector(".time-item");
await page.locator(".time-item").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#closeSheet").click();
await check("timeline");

await page.locator('[data-zona-mode="gachap"]').click();
await page.locator("#authorPull").click();
await page.waitForSelector(".author-card");
await check("gachap");

await page.locator('[data-zona-mode="wheelp"]').click();
await page.locator("#authorSpin").click();
await page.waitForSelector("#view-arcade .card", { timeout: 5000 });
await check("wheelp");

await page.locator('[data-zona-mode="authors"]').click();
await page.waitForSelector("[data-author]");
await page.locator("[data-author]").first().click();
await page.waitForSelector("#authorBack");
await check("koleksi");

await page.locator("#zonaBack").click();
await page.waitForSelector(".zona-hero");
await page.locator("#arcadeBack").click();

await page.locator('.nav button[data-go="arcade"]').click();
await page.locator('[data-arcade-cat="visual"]').click();
const visualCount = await page.locator("#view-arcade .arcade-grid [data-arcade]").count();
const leakedAuthors = await page.locator('#view-arcade .arcade-grid [data-arcade="hof"], #view-arcade .arcade-grid [data-arcade="authors"]').count();

const play = async (id, fn) => {
  await page.locator('.nav button[data-go="arcade"]').click();
  if (await page.locator("#arcadeBack").count()) await page.locator("#arcadeBack").click();
  await page.locator('[data-arcade-cat="semua"]').click();
  const btn = page.locator(`#view-arcade .arcade-grid [data-arcade="${id}"]`);
  if (await btn.count()) await btn.click();
  else {
    await page.locator("[data-zona]").click();
    await page.locator(`[data-zona-mode="${id}"]`).click();
  }
  await page.waitForTimeout(120);
  if (fn) await fn();
  await check(id);
};

await play("cookie", async () => {
  await page.screenshot({ path: `${OUT}/fortune_cookie_ponsel.png` });
  await page.locator("#cookieTapBtn").click();
  await page.locator("#cookieTapBtn").click();
  await page.locator("#cookieTapBtn").click();
  await page.waitForSelector(".fortune-slip");
});
await play("pinata", async () => {
  await page.screenshot({ path: `${OUT}/pinata_ponsel.png` });
  for (let i = 0; i < 5; i++) await page.locator("#pinataBtn").click();
  await page.waitForSelector("#pinataAgain");
});
await play("pinball", async () => {
  await page.screenshot({ path: `${OUT}/pinball_ponsel.png` });
  await page.locator("#pinballShoot").click();
  await page.waitForSelector("#pinballPrize .prize-card", { timeout: 10000 });
});
await play("race", async () => {
  await page.screenshot({ path: `${OUT}/genre_race_ponsel.png` });
  await page.locator("[data-race]").first().click();
  await page.locator("#raceStart").click();
  await page.waitForSelector("#raceOut .prize-card", { timeout: 12000 });
});
await play("soup", async () => {
  await page.locator("[data-soup]").nth(0).click();
  await page.locator("[data-soup]").nth(1).click();
  await page.locator("[data-soup]").nth(2).click();
  await page.locator("#soupCook").click();
  await page.waitForSelector("#soupMenu .prize-card", { timeout: 4000 });
});
await play("safe", async () => {
  for (let n = 1; n <= 50; n++) {
    await page.locator("#safeInput").fill(String(n));
    await page.locator("#safeGuess").click();
    if (await page.locator("#safePrize .prize-card").count()) break;
  }
});
await play("stack", async () => {
  await page.locator("#stackDrop").click();
  await page.locator("#stackDrop").click();
  await page.waitForTimeout(150);
});
await play("whack", async () => {
  await page.locator("#whackStart").click();
  await page.waitForTimeout(800);
  await page.locator("#arcadeBack").click();
});
await play("claw", async () => {
  await page.locator("#clawDrop").click();
  await page.waitForSelector("#clawPrize .prize-card", { timeout: 4000 });
});
await play("scratch", async () => {
  const touch = await page.locator("#scratchCanvas").evaluate((el) => getComputedStyle(el).touchAction);
  if (touch !== "none") problems.push("scratch touch-action");
  await page.locator("#scratchAll").click();
});
await play("slot", async () => {
  await page.locator("#slotSpin").click();
  await page.waitForSelector("#slotHits .prize-card", { timeout: 5000 });
});
await play("gasha", async () => {
  await page.locator("#gashaKnob").click();
  await page.waitForSelector("#gashaPrize .prize-card", { timeout: 4000 });
});
await play("plinko", async () => {
  await page.locator("#plinkoDrop").click();
  await page.waitForSelector("#plinkoPrize .prize-card", { timeout: 8000 });
});
await play("balloon", async () => {
  await page.locator("[data-balloon]").first().click({ force: true });
  await page.waitForSelector("#balloonPrize .prize-card");
});
await play("memory", async () => {
  await page.locator(".mem-card").nth(0).click();
  await page.locator(".mem-card").nth(1).click();
});
await play("catch", async () => {
  await page.locator("#catchStart").click();
  await page.waitForTimeout(300);
  await page.locator('.nav button[data-go="profil"]').click();
});
await play("wheel", async () => {
  await page.locator("#spinBtn").click();
  await page.locator('.nav button[data-go="bingo"]').click();
  await page.waitForTimeout(200);
});

for (const id of ["swipe", "vs", "alchemy", "map", "guess", "gem", "fortune", "tarot", "tier", "quiz", "mood", "higher", "time", "dice", "thick", "duel", "chain", "kolase", "thread", "wrapped", "orbit", "path"]) {
  await play(id);
}

await page.locator('.nav button[data-go="gacha"]').click();
await page.waitForTimeout(200);
if (await page.locator("#pullBtn").isVisible()) await page.locator("#pullBtn").click();
await page.waitForTimeout(500);
await check("gacha");
await page.locator('.nav button[data-go="bingo"]').click();
await check("bingo");
await page.locator('.nav button[data-go="profil"]').click();
await check("profil");

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (zonaCards !== 7) problems.push("zona cards");
if (similar !== 5) problems.push("radar similar");
if (visualCount !== 17) problems.push("visual count " + visualCount);
if (leakedAuthors !== 0) problems.push("author modes still in arcade grid");
if (errors.length) problems.push("errors " + errors.join(" | "));
if (consoles.length) problems.push("console " + consoles.join(" | "));
if (failed.length) problems.push("http " + failed.join(" | "));

console.log({ robots, robotsTxt, zonaCards, similar, visualCount, leakedAuthors, problems, errors, consoles, failed });
if (problems.length) {
  console.error("VERIFY FAIL");
  process.exit(1);
}
console.log("VERIFY OK");
