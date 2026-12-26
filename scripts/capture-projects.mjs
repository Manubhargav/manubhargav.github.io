import { chromium } from "playwright-core";
import { stat, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = (name) => path.join(root, "public", "projects", name);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || "C:/Users/16194/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe",
  args: ["--no-sandbox"],
});
const context = await browser.newContext({
  viewport: { width: 1600, height: 1000 },
  deviceScaleFactor: 1,
  colorScheme: "dark",
});
const page = await context.newPage();
page.setDefaultTimeout(45000);

async function open(url, wait = 4000) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(wait);
}

async function capture(name) {
  const target = out(name);
  await page.screenshot({ path: target, animations: "disabled", fullPage: false });
  const bytes = await readFile(target);
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  const { size } = await stat(target);
  if (width !== 1600 || height !== 1000 || size < 20000) {
    throw new Error(`Suspicious capture ${name}: ${width}x${height}, ${size} bytes`);
  }
  console.log(`${name}: ${width}x${height}, ${size} bytes, ${page.url()}`);
}

try {
  await open("https://depthfield-two.vercel.app/", 6000);
  await capture("depthfield-hero.png");
  await open("https://depthfield-two.vercel.app/live/BTC-USD", 7000);
  await capture("depthfield-live.png");

  await open("https://mini-figma-teal.vercel.app/", 4000);
  await capture("mini-figma-hero.png");
  await page.getByRole("button", { name: "Try Live Demo", exact: true }).click();
  await page.waitForURL("**/dashboard");
  await page.waitForTimeout(3500);
  await page.getByText("App Wireframe", { exact: true }).first().click();
  await page.waitForURL("**/canvas/**");
  await page.waitForTimeout(5000);
  await capture("mini-figma-canvas.png");

  await open("https://boardly-henna.vercel.app/", 4000);
  await capture("boardly-hero.png");
  await page.getByRole("button", { name: "Try Demo", exact: true }).click();
  await page.waitForURL("**/dashboard");
  await page.waitForTimeout(3500);
  await page.getByText("Portfolio Redesign ✨", { exact: true }).first().click();
  await page.waitForURL("**/board/**");
  await page.waitForTimeout(5000);
  await capture("boardly-board.png");

  await open("https://manubhargav.github.io/NammaMetroMap/", 6000);
  await capture("namma-metro-map.png");
  await page.getByRole("button", { name: "Purple", exact: true }).click();
  await page.waitForTimeout(2000);
  await page.getByText("Indiranagar", { exact: true }).last().click();
  await page.waitForTimeout(3500);
  await capture("namma-metro.png");
} finally {
  await browser.close();
}
