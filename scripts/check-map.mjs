import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/", {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.locator("#map").scrollIntoViewIfNeeded();
await page.waitForSelector(".leaflet-container");
await page.waitForTimeout(4000);

const info = await page.evaluate(() => {
  const mapEl = document.querySelector(".leaflet-container");
  const w = mapEl.clientWidth;
  const h = mapEl.clientHeight;

  const markers = [...document.querySelectorAll(".leaflet-marker-icon")]
    .map((el) => {
      const t = el.style.transform || "";
      const m = t.match(/translate3d\(([-.\d]+)px,\s*([-.\d]+)px/);
      return m ? { x: Number(m[1]), y: Number(m[2]) } : null;
    })
    .filter(Boolean);

  const inView = markers.filter(
    (m) => m.x > -40 && m.x < w + 40 && m.y > -40 && m.y < h + 40
  );

  // Check map labels for country corners visible
  const text = document.body.innerText;
  return {
    mapSize: { w, h },
    markerCount: markers.length,
    markersInView: inView.length,
    hasBelarusLabel: text.includes("BELARUS") || text.includes("Belarus"),
    // tile zoom from carto urls
    tileSample: [...document.querySelectorAll(".leaflet-tile")]
      .slice(0, 3)
      .map((t) => t.src)
      .map((s) => {
        const m = s.match(/\/(\d+)\/\d+\/\d+/);
        return m ? m[1] : s.slice(-50);
      }),
  };
});

console.log("VIEW", JSON.stringify(info, null, 2));

// Test pan drag far west — should snap back (maxBounds)
const box = await page.locator(".leaflet-container").boundingBox();
if (box) {
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  // drag strongly to the right (map pans left / west)
  await page.mouse.move(cx + 600, cy, { steps: 15 });
  await page.mouse.up();
  await page.waitForTimeout(800);
  await page.screenshot({
    path: "D:/Apps/szyazhynkami/map-after-pan.png",
    clip: box,
  });
}

await page.screenshot({
  path: "D:/Apps/szyazhynkami/map-borders-check.png",
  clip: box,
});

// reset overview
await page.getByRole("button", { name: "Вся Беларусь" }).click();
await page.waitForTimeout(1200);
await page.screenshot({
  path: "D:/Apps/szyazhynkami/map-final.png",
  clip: box,
});

await browser.close();
console.log("DONE");
