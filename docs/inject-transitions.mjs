/**
 * Вшивает в PPTX переходы между слайдами (fade / wipe / push / dissolve).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import JSZip from "jszip";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pptxPath = path.join(__dirname, "Tayamnitsy_Belarusi_prezentaciya.pptx");

const kinds = [
  `<p:transition spd="med"><p:fade/></p:transition>`,
  `<p:transition spd="med"><p:fade thruBlk="1"/></p:transition>`,
  `<p:transition spd="med"><p:wipe dir="l"/></p:transition>`,
  `<p:transition spd="slow"><p:dissolve/></p:transition>`,
  `<p:transition spd="med"><p:push dir="l"/></p:transition>`,
  `<p:transition spd="fast"><p:fade thruBlk="1"/></p:transition>`,
];

const buf = fs.readFileSync(pptxPath);
const zip = await JSZip.loadAsync(buf);

const slideNames = Object.keys(zip.files)
  .filter((n) => /^ppt\/slides\/slide\d+\.xml$/i.test(n))
  .sort((a, b) => {
    const na = parseInt(a.match(/slide(\d+)/i)[1], 10);
    const nb = parseInt(b.match(/slide(\d+)/i)[1], 10);
    return na - nb;
  });

let i = 0;
for (const name of slideNames) {
  let xml = await zip.file(name).async("string");
  xml = xml.replace(/<p:transition[\s\S]*?<\/p:transition>/g, "");
  const tr = kinds[i % kinds.length];
  if (!xml.includes("</p:cSld>")) {
    console.warn("skip", name);
    continue;
  }
  xml = xml.replace("</p:cSld>", `</p:cSld>${tr}`);
  zip.file(name, xml);
  const kind = tr.match(/<p:(\w+)/)[1];
  console.log(name, "→", kind);
  i++;
}

const out = await zip.generateAsync({
  type: "nodebuffer",
  compression: "DEFLATE",
  compressionOptions: { level: 6 },
});
fs.writeFileSync(pptxPath, out);
console.log("Transitions injected:", pptxPath, `(${slideNames.length} slides)`);
