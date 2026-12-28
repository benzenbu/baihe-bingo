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
  permissions: ["clipboard-read", "clipboard-write"],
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
await page.waitForTimeout(700);

const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const overflow = await page.evaluate(() => ({
  doc: document.documentElement.scrollWidth,
  body: document.body.scrollWidth,
  win: window.innerWidth,
}));
const headerBg = await page.locator(".topbar").evaluate((el) => getComputedStyle(el).backgroundImage);
const filterHidden = await page.locator("#filterPanel").evaluate((el) => getComputedStyle(el).display);
const menuIcons = await page.locator(".menu .menu-ico svg").count();
await page.screenshot({ path: `${OUT}/beranda_ponsel.png` });

await page.locator("#filterToggle").click();
await page.waitForSelector("#filterPanel.on");
const filterVisible = await page.locator("#exclude").isVisible();
await page.locator("#filterToggle").click();

await page.locator("#catalog").scrollIntoViewIfNeeded();
await page.waitForTimeout(200);
const cardTags = await page.locator("#catalog .card").first().locator(".tag").count();
const cardStats = await page.locator("#catalog .card").first().locator(".mini-stat").count();
await page.screenshot({ path: `${OUT}/daftar_pustaka_ponsel.png` });

await page.locator("#catalog .card").first().click();
await page.waitForSelector("#synText p", { timeout: 15000 });
const paras = await page.locator("#synText p").count();
const synText = await page.locator("#synText").innerText();
const copyBtn = await page.locator("#copyLink").innerText();
await page.screenshot({ path: `${OUT}/novel_sinopsis_ponsel.png` });
await page.locator("#copyLink").click();
await page.waitForTimeout(200);
const copiedLabel = await page.locator("#copyLink").innerText();
const toast = await page.locator("#toast").innerText();
const clip = await page.evaluate(() => navigator.clipboard.readText());
await page.locator("#closeSheet").click();

await page.locator('#view-beranda [data-arcade="swipe"]').click();
await page.waitForSelector("#swipeDeck .swipe-card.top", { timeout: 10000 });
await page.screenshot({ path: `${OUT}/swipe_ponsel.png` });

const card = page.locator("#swipeDeck .swipe-card.top");
const box = await card.boundingBox();
const xpBefore = await page.locator("#xpLabel").innerText();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2 + 120, box.y + box.height / 2, { steps: 8 });
await page.mouse.up();
await page.waitForTimeout(400);
const xpAfter = await page.locator("#xpLabel").innerText();
const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("p52-v1") || "{}"));
await page.locator("#swipeUndo").click();
await page.waitForTimeout(200);
const xpUndo = await page.locator("#xpLabel").innerText();

const source = await page.evaluate(async () => {
  const chunk = await (await fetch("assets/data/syn/chunk-00.json")).json();
  return chunk["0"];
});
const compact = (s) => s.replace(/\s+/g, "");
const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

console.log({
  robots,
  overflow,
  headerBg: headerBg.slice(0, 80),
  filterHidden,
  filterVisible,
  menuIcons,
  cardTags,
  cardStats,
  paras,
  synLen: synText.length,
  copyBtn,
  copiedLabel,
  toast,
  clip,
  xpBefore,
  xpAfter,
  xpUndo,
  want: saved.want,
  preserved: compact(synText) === compact(source),
  errors,
  consoles,
  failed,
  robotsTxt,
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (overflow.doc > 390 || overflow.body > 390) problems.push("overflow");
if (!headerBg.includes("gradient")) problems.push("header not gradient");
if (filterHidden !== "none") problems.push("filter should start collapsed");
if (!filterVisible) problems.push("filter did not expand");
if (menuIcons < 7) problems.push("menu icons missing");
if (cardTags < 4) problems.push("card tags too few");
if (cardStats < 3) problems.push("card stats missing");
if (paras < 2) problems.push("synopsis not paragraphed");
if (copiedLabel !== "✓ Tersalin") problems.push("copy label");
if (toast !== "Tautan disalin!") problems.push("copy toast");
if (!clip.includes("52shuku.net")) problems.push("clipboard url");
if (!saved.want || !saved.want.length) problems.push("swipe save");
if (xpAfter === xpBefore) problems.push("swipe xp");
if (xpUndo !== xpBefore) problems.push("undo xp");
if (compact(synText) !== compact(source)) problems.push("synopsis text changed");
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
