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
page.on("pageerror", (err) => errors.push(String(err && err.stack ? err.stack : err)));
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
    const foot = getComputedStyle(document.querySelector(".site-footer")).display;
    return top === "none" && nav === "none" && foot === "none";
  });
const probe = () => page.evaluate(() => (window.ThreeStage && window.ThreeStage.probe && window.ThreeStage.probe()) || null);
const moved = (a, b) => {
  if (!a || !b) return false;
  const pa = [...(a.pts || []), ...((a.play && a.play.pts) || [])];
  const pb = [...(b.pts || []), ...((b.play && b.play.pts) || [])];
  const n = Math.min(pa.length, pb.length);
  for (let i = 0; i < n; i++) if (Math.abs(pa[i] - pb[i]) > 0.01) return true;
  return a.t !== b.t && n > 0;
};

const NEW_GAMES = [
  ["lorong", "lari_lorong_3d_bersih.png"],
  ["tebas", "tebas_buku_3d_bersih.png"],
  ["basket", "basket_cerita_3d_bersih.png"],
  ["bowling", "bowling_buku_3d_bersih.png"],
  ["golf", "golf_mini_3d_bersih.png"],
  ["ketapel", "ketapel_buku_3d_bersih.png"],
  ["biliar", "biliar_meja_3d_bersih.png"],
  ["lompat", "lompat_batu_3d_bersih.png"],
  ["plinko3d", "plinko_koin_3d_bersih.png"],
];
const OLD_3D = ["pinball", "pinata", "claw", "stack", "cookie", "plinko", "slot", "gasha", "race", "whack", "safe", "soup", "balloon", "catch", "scratch"];

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card", { timeout: 20000 });
const robots = await page.locator('meta[name="robots"]').getAttribute("content");
if (robots !== "noindex, nofollow") problems.push("robots meta");
const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
await check("beranda");

await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector("[data-arcade-cat]");
await page.locator('[data-arcade-cat="arcade3d"]').click();
await page.waitForTimeout(160);
for (const [id] of NEW_GAMES) {
  if (!(await page.locator(`#view-arcade .arcade-grid [data-arcade="${id}"]`).count())) problems.push(id + " missing from Arcade 3D menu");
}
await page.screenshot({ path: `${OUT}/arcade_3d_menu_ponsel.png`, timeout: 60000 });

async function openGame(id) {
  if (await playOn()) {
    await page.locator("#gameHudBack").click();
    await page.waitForTimeout(140);
  }
  await page.locator('.nav button[data-go="arcade"]').click();
  await page.waitForSelector("[data-arcade-cat]");
  await page.locator('[data-arcade-cat="semua"]').click();
  await page.locator(`#view-arcade .arcade-grid [data-arcade="${id}"]`).click();
  await page.waitForFunction(() => document.body.classList.contains("play-mode"));
  await page.waitForFunction(() => window.ThreeStage && window.ThreeStage.ready);
  await page.waitForTimeout(280);
}

for (const [id, shot] of NEW_GAMES) {
  await openGame(id);
  if (!(await playOn()) || !(await chromeHidden())) problems.push(id + " not fullscreen");
  if (!(await page.locator("#gameHud").isVisible())) problems.push(id + " hud missing");
  if (!(await page.locator("#gameHudMute").isVisible())) problems.push(id + " mute missing");
  const fill = await page.evaluate(() => {
    const c = document.getElementById("threeCanvas");
    const box = c.getBoundingClientRect();
    const cards = [...document.querySelectorAll(".prize-card")].filter((el) => {
      const st = getComputedStyle(el);
      return st.display !== "none" && st.visibility !== "hidden" && el.getBoundingClientRect().height > 8;
    });
    return {
      on: c.classList.contains("on") && window.ThreeStage.ready,
      w: box.width,
      h: box.height,
      cards: cards.length,
      drawerHidden: document.getElementById("rewardDrawer").hidden,
    };
  });
  if (!fill.on) problems.push(id + " webgl off");
  if (fill.w < 389 || fill.h < 843) problems.push(id + " canvas not fullscreen");
  if (fill.cards) problems.push(id + " prize card covering play");
  if (!fill.drawerHidden) problems.push(id + " reward drawer at start");
  const p0 = await probe();
  if (!p0 || p0.motes) problems.push(id + " ambient motes still present");
  await page.waitForTimeout(700);
  const p1 = await probe();
  if (!moved(p0, p1)) problems.push(id + " scene static");
  await page.screenshot({ path: `${OUT}/${shot}`, timeout: 60000 });
  const before = await probe();
  await page.touchscreen.tap(195, 430);
  await page.mouse.move(120, 520);
  await page.mouse.down();
  await page.mouse.move(250, 300, { steps: 8 });
  await page.mouse.up();
  await page.locator("#gameDock button").first().click({ timeout: 2000 }).catch(() => {});
  await page.waitForTimeout(350);
  const after = await probe();
  if (!moved(before, after) && !(after && after.play && after.play.score !== (before.play && before.play.score))) {
    problems.push(id + " no pointer reaction");
  }
  await check(id);
}

await openGame("lorong");
await page.evaluate(() => window.P52.playWin("Uji hadiah lorong"));
await page.waitForSelector("#rewardDrawer .prize-card", { timeout: 4000 });
const sheet = await page.evaluate(() => {
  const drawer = document.getElementById("rewardDrawer");
  return {
    open: drawer && !drawer.hidden,
    tutup: !!document.getElementById("rewardClose"),
    lagi: !!document.getElementById("rewardAgain"),
    title: (drawer.querySelector(".prize-card h3") || {}).textContent || "",
  };
});
if (!sheet.open || !sheet.tutup || !sheet.lagi || !sheet.title) problems.push("reward sheet incomplete");
await page.locator("#rewardDrawer .prize-card button[data-open]").first().click();
await page.waitForSelector("#copyLink");
await page.locator("#copyLink").click();
await page.locator("#closeSheet").click();
await page.screenshot({ path: `${OUT}/arcade_3d_reward_sheet.png`, timeout: 60000 });
await page.locator("#rewardClose").click();
if (!(await page.evaluate(() => document.getElementById("rewardDrawer").hidden))) problems.push("Tutup did not close sheet");
await page.locator("#playAgain").click();
await page.waitForTimeout(280);
await page.evaluate(() => window.P52.playWin("Uji main lagi"));
await page.waitForSelector("#rewardDrawer .prize-card", { timeout: 4000 });
await page.locator("#rewardAgain").click();
await page.waitForTimeout(280);
if (await page.evaluate(() => !document.getElementById("rewardDrawer").hidden && document.querySelector("#rewardDrawer .prize-card"))) {
  problems.push("Main Lagi left prize visible");
}

for (const id of OLD_3D) {
  await openGame(id);
  if (!(await playOn()) || !(await chromeHidden())) problems.push(id + " existing not fullscreen");
  const p0 = await probe();
  if (!p0 || p0.motes) problems.push(id + " ambient motes still present");
  await page.waitForTimeout(650);
  const p1 = await probe();
  if (!moved(p0, p1)) problems.push(id + " existing scene static");
  await page.touchscreen.tap(195, 400);
  await page.waitForTimeout(180);
  if (id === "pinball" || id === "pinata" || id === "claw") {
    await page.screenshot({ path: `${OUT}/${id}_3d_bersih.png`, timeout: 60000 });
  }
  await check(id + "-live");
}

await page.locator("#gameHudMute").click();
await check("mute");

await browser.close();

if (errors.length) problems.push("page errors: " + errors.join(" | "));
if (consoles.length) problems.push("console: " + consoles.join(" | "));
if (failed.length) problems.push("404: " + failed.join(" | "));

console.log({ problems, errors, consoles, failed });
if (problems.length) {
  console.error("AUDIT FAIL");
  process.exit(1);
}
console.log("AUDIT OK");
