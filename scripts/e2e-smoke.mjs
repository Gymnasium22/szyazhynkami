import { chromium } from "playwright";

const base = "http://localhost:3000/";
const errors = [];
const log = (m) => console.log(m);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("console", (msg) => {
  if (msg.type() === "error") {
    const t = msg.text();
    // ignore benign noise
    if (t.includes("Download the React DevTools")) return;
    if (t.includes("favicon")) return;
    errors.push(`console: ${t}`);
  }
});

await page.goto(base, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1500);

const hint = page.getByRole("button", { name: /Понятно|Зразумела/i });
if (await hint.count()) await hint.click();

const title = await page.locator("h1").first().textContent();
log(`H1: ${title}`);
if (!title?.includes("Таямніцы")) errors.push("Hero title missing");

await page.locator("#map").scrollIntoViewIfNeeded();
await page.waitForSelector(".leaflet-container", { timeout: 15000 });
await page.waitForTimeout(2000);
const markers = await page.locator(".leaflet-marker-icon").count();
log(`Markers: ${markers}`);
if (markers !== 12) errors.push(`Expected 12 markers, got ${markers}`);

// open place from sidebar list
const listBtn = page.locator("aside button").first();
await listBtn.click();
await page.waitForTimeout(600);
const dialog = page.getByRole("dialog");
if (!(await dialog.count())) errors.push("Modal did not open from list");
else {
  log("Modal opened");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
}

// language — exact match only
await page.locator("header button").filter({ hasText: /^БЕЛ$/ }).click();
await page.waitForTimeout(500);
const bodyBe = await page.locator("body").innerText();
if (!bodyBe.includes("Перайсці") && !bodyBe.includes("Квіз")) {
  errors.push("Belarusian UI not applied");
} else log("BE lang OK");
await page.locator("header button").filter({ hasText: /^РУС$/ }).click();
await page.waitForTimeout(300);

// routes
await page.locator("button").filter({ hasText: "Дикий юг" }).first().click();
await page.waitForTimeout(900);
const mPolesie = await page.locator(".leaflet-marker-icon").count();
log(`Markers Polesie: ${mPolesie}`);
if (mPolesie !== 5) errors.push(`Polesie should be 5, got ${mPolesie}`);

await page.locator("button").filter({ hasText: "Все места" }).first().click();
await page.waitForTimeout(700);
const mAll = await page.locator(".leaflet-marker-icon").count();
log(`Markers all: ${mAll}`);
if (mAll !== 12) errors.push(`All should be 12, got ${mAll}`);

// tour
await page
  .locator("button")
  .filter({ hasText: "Начать виртуальную экскурсию" })
  .first()
  .click();
await page.waitForTimeout(1000);
if (!(await page.getByRole("dialog").count())) {
  errors.push("Tour modal missing");
} else {
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(700);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await page.keyboard.press("Escape");
  log("Tour smoke ok");
}

// quiz smoke
await page.locator("#quiz").scrollIntoViewIfNeeded();
if (!(await page.locator("#quiz h2").count())) errors.push("Quiz missing");
else log("Quiz section ok");

for (let i = 0; i < 6; i++) {
  const answers = page.locator("#quiz .grid button");
  if ((await answers.count()) > 0) await answers.first().click();
  const action = page
    .locator("#quiz button")
    .filter({ hasText: /Далее|Узнать результат/ })
    .last();
  if (await action.count()) await action.click();
  await page.waitForTimeout(200);
}

// diploma
await page.locator("header button").filter({ hasText: "Диплом" }).click();
await page.waitForTimeout(400);
if (!(await page.getByText("Диплом знатока").count())) {
  errors.push("Diploma modal missing");
} else log("Diploma UI ok");
await page.keyboard.press("Escape");

await browser.close();

if (errors.length) {
  console.error("\nFAILURES:");
  errors.forEach((e) => console.error(" -", e));
  process.exit(1);
}
console.log("\nSMOKE OK");
