/** Полупрозрачные «плёнки» для читаемости текста поверх фото */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "assets");
fs.mkdirSync(dir, { recursive: true });

const W = 1920;
const H = 1080;

async function gradient(name, stops) {
  // SVG linear gradient full frame
  const svg = `<?xml version="1.0"?>
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      ${stops}
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
</svg>`;
  const out = path.join(dir, name);
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log(out);
}

async function vgradient(name, stops) {
  const svg = `<?xml version="1.0"?>
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      ${stops}
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
</svg>`;
  const out = path.join(dir, name);
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log(out);
}

await gradient(
  "scrim-left.png",
  `<stop offset="0%" stop-color="#0B1210" stop-opacity="0.92"/>
   <stop offset="45%" stop-color="#0B1210" stop-opacity="0.72"/>
   <stop offset="100%" stop-color="#0B1210" stop-opacity="0.15"/>`
);

await gradient(
  "scrim-right.png",
  `<stop offset="0%" stop-color="#0B1210" stop-opacity="0.1"/>
   <stop offset="50%" stop-color="#0B1210" stop-opacity="0.55"/>
   <stop offset="100%" stop-color="#0B1210" stop-opacity="0.9"/>`
);

await vgradient(
  "scrim-bottom.png",
  `<stop offset="0%" stop-color="#0B1210" stop-opacity="0.15"/>
   <stop offset="40%" stop-color="#0B1210" stop-opacity="0.35"/>
   <stop offset="100%" stop-color="#0B1210" stop-opacity="0.88"/>`
);

await vgradient(
  "scrim-full.png",
  `<stop offset="0%" stop-color="#0B1210" stop-opacity="0.55"/>
   <stop offset="100%" stop-color="#0B1210" stop-opacity="0.7"/>`
);

// Тёплая «янтарная» вуаль
const amber = `<?xml version="1.0"?>
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="r" cx="75%" cy="30%" r="55%">
      <stop offset="0%" stop-color="#E8B86D" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0B1210" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#r)"/>
</svg>`;
await sharp(Buffer.from(amber)).png().toFile(path.join(dir, "glow-amber.png"));
console.log("glow-amber done");
