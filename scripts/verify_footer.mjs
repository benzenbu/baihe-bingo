import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://127.0.0.1:8080";
const OUT = "/opt/cursor/artifacts";
fs.mkdirSync(OUT, { recursive: true });

const errors = [];
const failed = [];
const problems = [];

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
page.setDefaultTimeout(20000);
page.on("pageerror", (err) => errors.push(String(err)));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("response", (res) => {
  if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
});

const overflow = async (label) => {
  const ov = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  if (ov.doc > 390 || ov.body > 390) problems.push(label + " overflow " + ov.doc + "/" + ov.body);
};
const footerState = () =>
  page.evaluate(() => {
    const footer = document.getElementById("siteFooter");
    const nav = document.querySelector(".nav");
    const box = footer.getBoundingClientRect();
    const navBox = nav.getBoundingClientRect();
    return {
      display: getComputedStyle(footer).display,
      hiddenByPlay: document.body.classList.contains("play-mode"),
      text: footer.innerText,
      bottom: Math.round(box.bottom),
      navTop: Math.round(navBox.top),
      cols: footer.querySelectorAll(".footer-col").length,
    };
  });

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForSelector("#catalog .card");
const robots = await page.locator('meta[name="robots"]').getAttribute("content");
const catalogCount = await page.locator("#brandSub").innerText();
if (robots !== "noindex, nofollow") problems.push("robots meta");
if (!/10\.205/.test(catalogCount)) problems.push("catalog count " + catalogCount);

await page.locator("#siteFooter").evaluate((el) => el.scrollIntoView({ block: "start" }));
await page.waitForTimeout(200);
const beranda = await footerState();
if (beranda.display === "none" || beranda.cols !== 2) problems.push("beranda footer missing");
if (!/Tentang Pustaka/.test(beranda.text) || !/Situs Kita/.test(beranda.text)) problems.push("footer columns");
if (/Daftar Pustaka|Mode & Fitur|1–100 Halaman|Zona Penulis/.test(beranda.text)) problems.push("footer still has removed columns");
if (!/10\.205 novel GL/.test(beranda.text)) problems.push("footer about copy");
if ((beranda.text.match(/Bahasa Indonesia/g) || []).length !== 1) problems.push("language pill count");
if (!/noindex, nofollow/.test(beranda.text)) problems.push("footer privacy note");
if (!/Pustaka Baihe/.test(beranda.text) || !/52shuku\.net \(GL\)/.test(beranda.text)) problems.push("site links");
if (beranda.bottom > 844) problems.push("footer cut off " + beranda.bottom);
await overflow("beranda");
await page.screenshot({ path: `${OUT}/footer_52shuku_sederhana.png`, timeout: 60000 });

for (const tab of ["bingo", "gacha", "arcade", "profil"]) {
  await page.locator(`.nav button[data-go="${tab}"]`).click();
  await page.waitForTimeout(200);
  if (await page.evaluate(() => document.body.classList.contains("play-mode"))) problems.push(tab + " unexpectedly fullscreen");
  await page.locator("#siteFooter").scrollIntoViewIfNeeded();
  const state = await footerState();
  if (state.display === "none") problems.push(tab + " footer hidden");
  await overflow(tab);
}

await page.locator('.nav button[data-go="arcade"]').click();
await page.waitForSelector("[data-arcade-cat]");
await page.locator('[data-arcade-cat="semua"]').click();
await page.locator('#view-arcade .arcade-grid [data-arcade="pinball"]').click();
await page.waitForTimeout(400);
const play = await page.evaluate(() => ({
  play: document.body.classList.contains("play-mode"),
  footer: getComputedStyle(document.getElementById("siteFooter")).display,
  cards: [...document.querySelectorAll(".prize-card")].filter((el) => getComputedStyle(el).display !== "none" && el.getBoundingClientRect().height > 8).length,
  canvas: document.getElementById("threeCanvas").getBoundingClientRect(),
}));
if (!play.play) problems.push("pinball not fullscreen");
if (play.footer !== "none") problems.push("footer visible in 3D game");
if (play.cards) problems.push("prize card visible at pinball start");
if (play.canvas.width < 389 || play.canvas.height < 843) problems.push("pinball canvas not fullscreen");
await overflow("pinball");
await page.locator("#gameHudBack").click();
await page.waitForSelector("#siteFooter");
await page.locator('.nav button[data-go="beranda"]').click();
await page.waitForSelector("#catalog .card");

await page.locator("#catalog .card").first().scrollIntoViewIfNeeded();
await page.locator("#catalog .card").first().click();
await page.waitForSelector("#copyLink");
const copy = await page.locator("#copyLink").innerText();
if (copy !== "Salin Tautan") problems.push("copy link");
await page.locator("#closeSheet").click();

const robotsTxt = await (await page.request.get(BASE + "/robots.txt")).text();
if (!robotsTxt.includes("Disallow: /")) problems.push("robots.txt");
if (errors.length) problems.push("errors " + errors.join(" | "));
if (failed.length) problems.push("404 " + failed.join(" | "));

await browser.close();
console.log(JSON.stringify({ robots, robotsTxt, problems, errors, failed }, null, 2));
if (problems.length) process.exit(1);
console.log("FOOTER AUDIT OK");
