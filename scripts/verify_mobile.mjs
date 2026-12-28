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
  if (msg.type() === "error" || msg.type() === "warning") consoles.push(`${msg.type()}: ${msg.text()}`);
});
page.on("response", (res) => {
  if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
});

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card", { timeout: 20000 });
await page.waitForTimeout(800);

const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const overflow = await page.evaluate(() => ({
  doc: document.documentElement.scrollWidth,
  body: document.body.scrollWidth,
  win: window.innerWidth,
}));
const catalogCount = await page.locator("#catalog .card").count();
await page.screenshot({ path: `${OUT}/beranda_ponsel.png` });

await page.locator("#catalog .card").first().click();
await page.waitForSelector("#synText", { timeout: 15000 });
const syn = await page.locator("#synText").innerText();
await page.screenshot({ path: `${OUT}/novel_sinopsis_ponsel.png` });
await page.locator("#closeSheet").click();

await page.fill("#q", "kultivasi");
await page.waitForTimeout(400);
const searchCount = await page.locator(".list-head span").innerText();

await page.locator('.nav button[data-go="bingo"]').click();
await page.waitForSelector(".bingo button", { timeout: 10000 });
const bingoCells = await page.locator(".bingo button").count();
await page.screenshot({ path: `${OUT}/bingo_ponsel.png` });
await page.locator(".bingo button").first().click();
await page.waitForSelector("#sheet.on", { timeout: 8000 });
const bingoList = await page.locator("#sheetCard .card").count();
await page.locator("#closeSheet").click();

await page.locator('.nav button[data-go="gacha"]').click();
await page.waitForSelector("#pullBtn", { timeout: 8000 });
await page.locator("#pullBtn").click();
await page.waitForSelector(".gcard", { timeout: 8000 });
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/gacha_ponsel.png` });

await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector(".arcade-grid button", { timeout: 8000 });
const arcadeN = await page.locator(".arcade-grid button").count();
await page.screenshot({ path: `${OUT}/arcade_ponsel.png` });

for (const [mode, sel] of [
  ["vs", "#vsStart"],
  ["wheel", "#spinBtn"],
  ["alchemy", "#brewBtn"],
  ["map", "[data-stage]"],
  ["guess", "[data-guess]"],
  ["gem", "#openChest"],
  ["fortune", "#crackMore"],
]) {
  await page.locator(`#view-arcade [data-arcade="${mode}"]`).click();
  await page.waitForSelector(sel, { timeout: 10000 });
  if (mode === "vs") {
    await page.locator("#vsStart").click();
    await page.waitForSelector("#pickA", { timeout: 8000 });
    await page.locator("#pickA").click();
  } else if (mode === "alchemy") {
    const chips = page.locator("[data-ing]");
    await chips.nth(0).click();
    await chips.nth(1).click();
    await page.locator("#brewBtn").click();
    await page.waitForTimeout(300);
  } else if (mode === "guess") {
    await page.locator("[data-guess]").first().click();
    await page.waitForTimeout(400);
  } else if (mode === "gem") {
    await page.locator("#openChest").click();
    await page.waitForSelector("#gemOut .card", { timeout: 10000 });
  } else if (mode === "map") {
    await page.locator("[data-stage]").first().click();
    await page.waitForSelector("#sheet.on");
    await page.locator("#closeSheet").click();
  }
  await page.locator("#arcadeBack").click();
  await page.waitForSelector(".arcade-grid button", { timeout: 8000 });
}

await page.locator('.nav button[data-go="profil"]').click();
await page.waitForSelector("#dlProfil", { timeout: 8000 });
await page.screenshot({ path: `${OUT}/profil_ponsel.png` });

const overflow2 = await page.evaluate(() => ({
  doc: document.documentElement.scrollWidth,
  body: document.body.scrollWidth,
  win: window.innerWidth,
}));
const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
const html = await page.content();
await browser.close();

console.log("robots meta:", robots);
console.log("robots.txt:", JSON.stringify(robotsTxt));
console.log("overflow beranda:", overflow);
console.log("overflow profil:", overflow2);
console.log("catalog cards:", catalogCount);
console.log("synopsis chars:", syn.length);
console.log("synopsis start:", syn.slice(0, 140).replace(/\n/g, " "));
console.log("search label:", searchCount);
console.log("bingo cells:", bingoCells, "bingo list:", bingoList);
console.log("arcade modes:", arcadeN);
console.log("console:", consoles);
console.log("page errors:", errors);
console.log("http >=400:", failed);
console.log("noindex in html:", html.includes("noindex, nofollow"));

const problems = [];
if (robots !== "noindex, nofollow") problems.push("robots meta missing");
if (!robotsTxt.includes("User-agent: *") || !robotsTxt.includes("Disallow: /")) problems.push("robots.txt mismatch");
if (overflow.doc > 390 || overflow.body > 390) problems.push("horizontal overflow " + JSON.stringify(overflow));
if (overflow2.doc > 390 || overflow2.body > 390) problems.push("horizontal overflow profil " + JSON.stringify(overflow2));
if (syn.length < 200) problems.push("synopsis too short");
if (bingoCells !== 25) problems.push("bingo not 5x5");
if (arcadeN < 7) problems.push("arcade modes missing");
if (errors.length) problems.push("js errors");
if (failed.length) problems.push("404s");
if (consoles.some((c) => c.startsWith("error:"))) problems.push("console errors");
if (problems.length) {
  console.error("VERIFY FAIL:", problems.join("; "));
  process.exit(1);
}
console.log("VERIFY OK");
