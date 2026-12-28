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
await page.waitForTimeout(500);

const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const overflow = async () =>
  page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    win: window.innerWidth,
  }));

await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector('#view-arcade [data-arcade="tarot"]', { timeout: 10000 });
const arcadeCount = await page.locator("#view-arcade .arcade-grid button").count();
await page.screenshot({ path: `${OUT}/arcade_baru_ponsel.png` });
const ovArcade = await overflow();

await page.locator('#view-arcade [data-arcade="tarot"]').click();
await page.locator("#drawTarot").click();
await page.waitForSelector("[data-tarot]");
await page.locator("[data-tarot]").nth(0).click();
await page.locator("[data-tarot]").nth(1).click();
await page.locator("[data-tarot]").nth(2).click();
await page.waitForSelector("#dlTarot");
await page.screenshot({ path: `${OUT}/tarot_ponsel.png` });
const tarotCards = await page.locator("#view-arcade .card").count();
await page.locator("#view-arcade .card").first().click();
await page.waitForSelector("#synText", { timeout: 10000 });
const synLen = (await page.locator("#synText").innerText()).length;
const copyBtn = await page.locator("#copyLink").count();
await page.locator("#closeSheet").click();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="tier"]').click();
await page.waitForSelector("[data-tier-pick]");
await page.locator("[data-tier-pick]").first().click();
await page.locator("[data-tier-drop='S']").click();
await page.screenshot({ path: `${OUT}/tierlist_ponsel.png` });
const tierS = await page.locator(".tier-S span").innerText();
await page.locator("#arcadeBack").click();

await page.locator('#view-arcade [data-arcade="higher"]').click();
await page.waitForSelector("#hlMore");
await page.screenshot({ path: `${OUT}/higher_lower_ponsel.png` });
await page.locator("#hlMore").click();
await page.waitForTimeout(200);
const streakText = await page.locator("#view-arcade .muted").innerText();
await page.locator("#arcadeBack").click();

for (const mode of ["quiz", "mood", "time"]) {
  await page.locator(`#view-arcade [data-arcade="${mode}"]`).click();
  await page.waitForSelector("#arcadeBack");
  if (mode === "quiz") {
    for (let i = 0; i < 7; i++) await page.locator("[data-quiz]").first().click();
    await page.waitForSelector("#dlQuiz");
  }
  if (mode === "mood") await page.waitForSelector("#moodRefresh");
  if (mode === "time") await page.waitForSelector("#yearSel");
  const ov = await overflow();
  if (ov.doc > 390 || ov.body > 390) throw new Error("overflow " + mode);
  await page.locator("#arcadeBack").click();
}

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
await browser.close();

console.log({
  robots,
  robotsTxt,
  arcadeCount,
  ovArcade,
  tarotCards,
  synLen,
  copyBtn,
  tierS,
  streakText,
  errors,
  consoles,
  failed,
});

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (arcadeCount < 14) problems.push("arcade missing modes");
if (ovArcade.doc > 390 || ovArcade.body > 390) problems.push("overflow arcade");
if (tarotCards < 1) problems.push("tarot cards missing");
if (synLen < 200) problems.push("synopsis");
if (!copyBtn) problems.push("copy link missing");
if (!tierS || tierS === "Kosong") problems.push("tier assign failed");
if (errors.length || consoles.length || failed.length) problems.push("runtime errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
