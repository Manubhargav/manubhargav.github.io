import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const base = process.env.BASE_URL || "http://127.0.0.1:3006";
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || "C:/Users/16194/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe",
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
const browserMessages = [];
page.on("pageerror", (error) => browserMessages.push(String(error)));
page.on("console", (message) => {
  if (["error", "warning"].includes(message.type())) browserMessages.push(message.text());
});

const results = [];
const record = (name, detail = "PASS") => {
  results.push({ name, detail });
  console.log(`${name}: ${typeof detail === "string" ? detail : JSON.stringify(detail)}`);
};

try {
  for (const width of [320, 390, 768, 1024, 1280, 1536, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(450);
    const audit = await page.evaluate(() => {
      const heading = document.querySelector("#intro h1").getBoundingClientRect();
      const cta = document.querySelector('#intro a[href="/assets/resume.pdf"]');
      const roll = cta.querySelector("span").getBoundingClientRect();
      const icon = cta.querySelector("svg").getBoundingClientRect();
      const articles = [...document.querySelectorAll("#work article")];
      const overlaps = articles.slice(0, -1).map((article, index) => {
        const cards = [...article.querySelectorAll('a[aria-label$="View live site"]')].filter((card) => getComputedStyle(card).display !== "none");
        const last = cards.at(-1).getBoundingClientRect();
        const nextTitle = articles[index + 1].querySelector("h3").getBoundingClientRect();
        return last.bottom - nextTitle.top;
      });
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        headingRight: heading.right,
        ctaHeight: cta.getBoundingClientRect().height,
        ctaOneLine: Math.abs(roll.top - icon.top) < 15,
        visibleCards: [...document.querySelectorAll('#work a[aria-label$="View live site"]')].filter((card) => getComputedStyle(card).display !== "none").length,
        overlaps,
        pills: document.querySelectorAll("#work article > div.group > span").length,
        rail: getComputedStyle(document.querySelector('nav[aria-label="Section navigation"]')).display,
        mobileNav: getComputedStyle(document.querySelector('nav[aria-label="Mobile navigation"]')).display,
      };
    });
    assert.equal(audit.overflow, false, `Horizontal overflow at ${width}`);
    assert.ok(audit.headingRight <= width - 12, `Hero clipping at ${width}: ${audit.headingRight}`);
    assert.ok(audit.ctaHeight <= 52 && audit.ctaOneLine, `CTA wrapping at ${width}`);
    assert.equal(audit.visibleCards, width >= 1280 ? 8 : 4, `Wrong card count at ${width}`);
    assert.ok(audit.overlaps.every((gap) => gap <= 0), `Project overlap at ${width}: ${audit.overlaps}`);
    assert.equal(audit.pills, 4, "Expected one hover pill per project");
    assert.equal(audit.rail === "flex", width >= 1536);
    assert.equal(audit.mobileNav === "flex", width < 1536);
    record(`responsive ${width}px`, "PASS");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.waitForTimeout(400);
  const visibleName = () => page.evaluate(() => [...document.querySelectorAll("#intro h1 span")]
    .filter((span) => Number.parseFloat(getComputedStyle(span).opacity) > 0.5)
    .map((span) => span.textContent).join(""));
  assert.equal(await visibleName(), "Manu Srirangarajan");
  await page.evaluate(() => window.scrollTo(0, 80));
  await page.waitForTimeout(650);
  assert.equal(await visibleName(), "MS");
  record("mobile hero two-state fold");

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('nav[aria-label="Mobile navigation"] a[href="#work"]').click();
  await page.waitForTimeout(700);
  assert.ok((await page.evaluate(() => window.scrollY)) > 500);
  assert.equal(await page.evaluate(() => location.hash), "#work");
  record("floating mobile navigation");

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  const firstProject = page.locator("#work article").first();
  await firstProject.scrollIntoViewIfNeeded();
  await firstProject.locator('a[aria-label$="View live site"]').first().hover();
  await page.waitForTimeout(350);
  assert.equal(await firstProject.locator("div.group > span").count(), 1);
  assert.equal(await firstProject.locator("div.group > span").evaluate((el) => getComputedStyle(el).opacity), "1");
  assert.equal(await firstProject.locator('a[aria-label$="View live site"]').first().evaluate((el) => getComputedStyle(el).cursor), "pointer");
  record("single persistent project hover pill");

  for (const image of await page.locator("#work img").all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img) => img.decode());
  }
  const dimensions = await page.locator("#work img").evaluateAll((images) => images.map((img) => [img.naturalWidth, img.naturalHeight]));
  assert.equal(dimensions.length, 8);
  assert.ok(dimensions.every(([width, height]) => width === 1600 && height === 1000));
  record("all eight fresh screenshots loaded", "1600x1000 each");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.locator("#gallery").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const gallery = await page.locator("#gallery figure").evaluateAll((figures) => figures.map((figure) => {
    const frame = figure.querySelector("div").getBoundingClientRect();
    const image = figure.querySelector("img");
    return { ratio: frame.width / frame.height, position: getComputedStyle(image).objectPosition };
  }));
  assert.ok(gallery.every((item) => Math.abs(item.ratio - 1.6) < 0.02 && item.position === "50% 50%"));
  record("mobile gallery full-frame image ratio");

  await page.getByRole("button", { name: "Switch to light mode" }).click();
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("dark")), false);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("dark")), true);
  record("light and dark theme switching");

  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`${base}/experience`);
    await page.waitForTimeout(450);
    assert.equal(await page.locator(".career-track article").count(), 9);
    await page.getByRole("button", { name: "2024", exact: true }).click();
    await page.waitForTimeout(1200);
    const finalCard = await page.locator(".career-track article").last().boundingBox();
    assert.ok(finalCard.x >= 0 && finalCard.x + finalCard.width <= width);
    assert.equal(await page.locator('header button[aria-pressed="true"]').textContent(), "2024");
    record(`career timeline ${width}px`);
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${base}/experience`);
  await page.waitForTimeout(350);
  assert.equal(await page.locator(".career-timeline").evaluate((el) => el.style.height), "auto");
  assert.equal(await page.locator(".career-track").evaluate((el) => el.style.transform), "none");
  record("career timeline reduced motion");

  assert.deepEqual(browserMessages, [], `Browser messages: ${browserMessages.join("\n")}`);
  record("browser console", "0 errors, 0 warnings");
  console.log(`\n${results.length} verification groups passed.`);
} finally {
  await browser.close();
}
