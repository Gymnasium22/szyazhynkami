/**
 * Таямніцы Беларусі — презентация для конкурса
 * Без технического жаргона и английских терминов; фото-фоны + переходы (inject-transitions)
 */
import pptxgen from "pptxgenjs";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const assets = path.join(__dirname, "assets");
const out = path.join(__dirname, "Tayamnitsy_Belarusi_prezentaciya.pptx");

const A = {
  lake: path.join(assets, "1.jpg"),
  path: path.join(assets, "2.jpg"),
  forest: path.join(assets, "3.jpg"),
  scrimL: path.join(assets, "scrim-left.png"),
  scrimR: path.join(assets, "scrim-right.png"),
  scrimB: path.join(assets, "scrim-bottom.png"),
  scrimF: path.join(assets, "scrim-full.png"),
  glow: path.join(assets, "glow-amber.png"),
};

const mapImg = [
  path.join(root, "map-desktop-viewport.png"),
  path.join(root, "map-final.png"),
].find((p) => fs.existsSync(p));

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "ГУО Гимназия №22 г. Минска";
pres.title = "Таямніцы Беларусі";
pres.subject = "Сцяжынкамі Бацькаўшчыны";

const ink = "0B1210";
const deep = "12201C";
const amber = "E8B86D";
const bone = "F7F4EC";
const mute = "A8B5AE";
const fog = "C8D5CE";
const pine = "2F5D4A";

const display = "Georgia";
const body = "Calibri";
const W = 10;
const H = 5.625;

function bgPhoto(s, imgPath) {
  if (imgPath && fs.existsSync(imgPath)) {
    s.addImage({
      path: imgPath,
      x: 0,
      y: 0,
      w: W,
      h: H,
      sizing: { type: "cover", w: W, h: H },
    });
  } else {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0,
      y: 0,
      w: W,
      h: H,
      fill: { color: ink },
    });
  }
}

function overlay(s, which = "full") {
  const map = {
    full: A.scrimF,
    left: A.scrimL,
    right: A.scrimR,
    bottom: A.scrimB,
    glow: A.glow,
  };
  const p = map[which];
  if (p && fs.existsSync(p)) {
    s.addImage({ path: p, x: 0, y: 0, w: W, h: H });
  } else {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0,
      y: 0,
      w: W,
      h: H,
      fill: { color: ink, transparency: 40 },
    });
  }
}

function glassPanel(s, x, y, w, h, fill = deep, transparency = 25) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x,
    y,
    w,
    h,
    fill: { color: fill, transparency },
    rectRadius: 0.08,
    shadow: {
      type: "outer",
      color: "000000",
      blur: 18,
      offset: 4,
      angle: 140,
      opacity: 0.35,
    },
  });
}

function pageMark(s, n) {
  s.addText(String(n).padStart(2, "0"), {
    x: 8.9,
    y: 5.15,
    w: 0.85,
    h: 0.32,
    fontSize: 13,
    fontFace: display,
    color: mute,
    align: "right",
    margin: 0,
  });
}

// ——— 1. Титул ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.path);
  overlay(s, "full");
  overlay(s, "bottom");
  overlay(s, "glow");
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 0.14,
    h: H,
    fill: { color: amber },
  });
  s.addText("АКЦИЯ «СЦЯЖЫНКАМІ БАЦЬКАЎШЧЫНЫ»", {
    x: 0.7,
    y: 1.05,
    w: 8.5,
    h: 0.35,
    fontSize: 13,
    fontFace: body,
    color: amber,
    charSpacing: 3,
    margin: 0,
  });
  s.addText("ТАЯМНІЦЫ", {
    x: 0.65,
    y: 1.55,
    w: 9,
    h: 0.95,
    fontSize: 60,
    fontFace: display,
    bold: true,
    color: bone,
    margin: 0,
  });
  s.addText("БЕЛАРУСІ", {
    x: 0.65,
    y: 2.45,
    w: 9,
    h: 0.85,
    fontSize: 54,
    fontFace: display,
    bold: true,
    color: amber,
    margin: 0,
  });
  s.addText(
    "Интерактивная виртуальная экскурсия\nпо заповедной природе Беларуси",
    {
      x: 0.7,
      y: 3.45,
      w: 8,
      h: 0.7,
      fontSize: 17,
      fontFace: body,
      color: fog,
      margin: 0,
    }
  );
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.7,
    y: 4.35,
    w: 1.6,
    h: 0.045,
    fill: { color: amber },
  });
  s.addText("Гимназия № 22 · город Минск · 2026", {
    x: 0.7,
    y: 4.55,
    w: 7,
    h: 0.35,
    fontSize: 13,
    fontFace: body,
    color: mute,
    margin: 0,
  });
  pageMark(s, 1);
}

// ——— 2. Эпиграф ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.lake);
  overlay(s, "left");
  overlay(s, "bottom");
  glassPanel(s, 0.45, 1.15, 6.5, 3.3, ink, 35);
  s.addText("НОМИНАЦИЯ · «ТАЯМНІЦЫ БЕЛАРУСІ»", {
    x: 0.75,
    y: 1.4,
    w: 5.9,
    h: 0.3,
    fontSize: 12,
    fontFace: body,
    color: amber,
    charSpacing: 2,
    margin: 0,
  });
  s.addText("«Любіць Радзіму —\nзначыць берагчы\nяе прыроду.»", {
    x: 0.75,
    y: 1.9,
    w: 5.9,
    h: 1.7,
    fontSize: 30,
    fontFace: display,
    italic: true,
    color: bone,
    margin: 0,
  });
  s.addText("Не доклад о природе — путь, по которому можно пройти.", {
    x: 0.75,
    y: 3.85,
    w: 5.9,
    h: 0.35,
    fontSize: 14,
    fontFace: body,
    color: fog,
    margin: 0,
  });
  pageMark(s, 2);
}

// ——— 3. Было / стало ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.forest);
  overlay(s, "full");
  glassPanel(s, 0.4, 0.85, 4.3, 4.0, ink, 30);
  glassPanel(s, 5.3, 0.85, 4.3, 4.0, deep, 15);
  s.addShape(pres.shapes.RECTANGLE, {
    x: 4.85,
    y: 0.85,
    w: 0.12,
    h: 4.0,
    fill: { color: amber },
  });
  s.addText("БЕЗ ТРОПЫ", {
    x: 0.7,
    y: 1.15,
    w: 3.8,
    h: 0.3,
    fontSize: 12,
    color: amber,
    charSpacing: 3,
    fontFace: body,
    margin: 0,
  });
  s.addText("Природа\nв учебнике", {
    x: 0.7,
    y: 1.6,
    w: 3.8,
    h: 1.2,
    fontSize: 28,
    fontFace: display,
    bold: true,
    color: bone,
    margin: 0,
  });
  s.addText(
    "Факты есть.\nОщущения пути — нет.\nБеларусь кажется\nдалёкой и чужой.",
    {
      x: 0.7,
      y: 3.0,
      w: 3.7,
      h: 1.5,
      fontSize: 15,
      fontFace: body,
      color: fog,
      margin: 0,
    }
  );
  s.addText("С ТРОПОЙ", {
    x: 5.6,
    y: 1.15,
    w: 3.8,
    h: 0.3,
    fontSize: 12,
    color: amber,
    charSpacing: 3,
    fontFace: body,
    margin: 0,
  });
  s.addText("Природа\nкак маршрут", {
    x: 5.6,
    y: 1.6,
    w: 3.8,
    h: 1.2,
    fontSize: 28,
    fontFace: display,
    bold: true,
    color: bone,
    margin: 0,
  });
  s.addText(
    "Карта. Шаги. Тайны.\nСвой прогресс.\nВикторина и диплом.\nТы — путешественник.",
    {
      x: 5.6,
      y: 3.0,
      w: 3.7,
      h: 1.5,
      fontSize: 15,
      fontFace: body,
      color: fog,
      margin: 0,
    }
  );
  pageMark(s, 3);
}

// ——— 4. Цель ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.path);
  overlay(s, "full");
  overlay(s, "glow");
  s.addText("ЗАЧЕМ МЫ ЭТО СОЗДАЛИ", {
    x: 0.6,
    y: 0.7,
    w: 8,
    h: 0.35,
    fontSize: 13,
    fontFace: body,
    color: amber,
    charSpacing: 3,
    margin: 0,
  });
  glassPanel(s, 0.5, 1.2, 9, 2.6, ink, 40);
  s.addText(
    "Чтобы школьник прошёл Беларусь\nкак живой маршрут — и полюбил\nеё по впечатлению, не по оценке.",
    {
      x: 0.85,
      y: 1.5,
      w: 8.4,
      h: 2.0,
      fontSize: 28,
      fontFace: display,
      color: bone,
      margin: 0,
    }
  );
  const chips = ["заповедники", "карта", "игра", "забота"];
  chips.forEach((t, i) => {
    const x = 0.6 + i * 2.35;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x,
      y: 4.3,
      w: 2.15,
      h: 0.55,
      fill: { color: amber },
      rectRadius: 0.06,
    });
    s.addText(t, {
      x,
      y: 4.4,
      w: 2.15,
      h: 0.4,
      fontSize: 14,
      fontFace: body,
      bold: true,
      color: ink,
      align: "center",
      margin: 0,
    });
  });
  pageMark(s, 4);
}

// ——— 5. Анатомия ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.forest);
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 3.5,
    h: H,
    fill: { color: ink, transparency: 12 },
  });
  overlay(s, "right");
  s.addText("05", {
    x: 0.4,
    y: 0.4,
    w: 2.8,
    h: 0.5,
    fontSize: 36,
    fontFace: display,
    color: amber,
    margin: 0,
  });
  s.addText("Что внутри\nэкскурсии", {
    x: 0.4,
    y: 1.1,
    w: 2.9,
    h: 1.4,
    fontSize: 28,
    fontFace: display,
    bold: true,
    color: bone,
    margin: 0,
  });
  s.addText("шесть слоёв\nодного пути", {
    x: 0.4,
    y: 4.4,
    w: 2.9,
    h: 0.7,
    fontSize: 14,
    fontFace: body,
    color: mute,
    margin: 0,
  });
  const layers = [
    { k: "КАРТА", v: "Беларусь: отметки мест, спутник, поиск" },
    { k: "ТАЙНА", v: "история, факты, значение для страны" },
    { k: "МАРШРУТ", v: "Поозерье, Полесье, символы страны" },
    { k: "ШАГ", v: "экскурсия с отметкой прогресса" },
    { k: "ПРОВЕРКА", v: "викторина после путешествия" },
    { k: "ДИПЛОМ", v: "награда знатока тайн Беларуси" },
  ];
  layers.forEach((L, i) => {
    const y = 0.45 + i * 0.8;
    glassPanel(s, 3.8, y, 5.7, 0.7, ink, 35);
    s.addText(L.k, {
      x: 4.05,
      y: y + 0.15,
      w: 1.9,
      h: 0.4,
      fontSize: 12,
      bold: true,
      fontFace: body,
      color: amber,
      margin: 0,
    });
    s.addText(L.v, {
      x: 6.0,
      y: y + 0.15,
      w: 3.3,
      h: 0.4,
      fontSize: 14,
      fontFace: body,
      color: bone,
      margin: 0,
    });
  });
  pageMark(s, 5);
}

// ——— 6. Карта ———
{
  const s = pres.addSlide();
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: W,
    h: H,
    fill: { color: ink },
  });
  if (fs.existsSync(A.forest)) {
    s.addImage({
      path: A.forest,
      x: 7.2,
      y: 0,
      w: 2.8,
      h: H,
      sizing: { type: "cover", w: 2.8, h: H },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 7.2,
      y: 0,
      w: 2.8,
      h: H,
      fill: { color: ink, transparency: 45 },
    });
  }
  s.addText("ЭКРАН ЭКСКУРСИИ", {
    x: 0.4,
    y: 0.25,
    w: 6,
    h: 0.3,
    fontSize: 12,
    color: amber,
    charSpacing: 2,
    fontFace: body,
    margin: 0,
  });
  s.addText("Не макет — работающая карта", {
    x: 0.4,
    y: 0.55,
    w: 6.5,
    h: 0.4,
    fontSize: 22,
    fontFace: display,
    color: bone,
    margin: 0,
  });
  if (mapImg) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.35,
      y: 1.1,
      w: 6.7,
      h: 4.1,
      fill: { color: deep },
      rectRadius: 0.1,
      shadow: {
        type: "outer",
        color: "000000",
        blur: 20,
        offset: 6,
        opacity: 0.45,
      },
    });
    s.addImage({
      path: mapImg,
      x: 0.5,
      y: 1.25,
      w: 6.4,
      h: 3.8,
      sizing: { type: "cover", w: 6.4, h: 3.8 },
    });
  }
  const beacons = [
    { n: "12", l: "мест\nна карте" },
    { n: "4", l: "маршрута\nэкскурсии" },
    { n: "2", l: "языка\nинтерфейса" },
  ];
  beacons.forEach((b, i) => {
    const y = 1.15 + i * 1.35;
    glassPanel(s, 7.45, y, 2.2, 1.15, i === 1 ? "3D2A1A" : ink, 20);
    s.addText(b.n, {
      x: 7.55,
      y: y + 0.15,
      w: 2,
      h: 0.45,
      fontSize: 28,
      fontFace: display,
      bold: true,
      color: amber,
      margin: 0,
    });
    s.addText(b.l, {
      x: 7.55,
      y: y + 0.6,
      w: 2,
      h: 0.45,
      fontSize: 13,
      fontFace: body,
      color: fog,
      margin: 0,
    });
  });
  pageMark(s, 6);
}

// ——— 7. Четыре шага ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.lake);
  overlay(s, "full");
  overlay(s, "bottom");
  s.addText("КАК УСТРОЕНА ЭКСКУРСИЯ", {
    x: 0.5,
    y: 0.3,
    w: 8,
    h: 0.3,
    fontSize: 12,
    color: amber,
    charSpacing: 3,
    fontFace: body,
    margin: 0,
  });
  s.addText("Четыре шага по тропе", {
    x: 0.5,
    y: 0.65,
    w: 8,
    h: 0.45,
    fontSize: 28,
    fontFace: display,
    bold: true,
    color: bone,
    margin: 0,
  });
  const steps = [
    { n: "1", t: "Найти", d: "поиск, фильтр\nили отметка на карте" },
    { n: "2", t: "Узнать", d: "история, тайны,\nзначение для страны" },
    { n: "3", t: "Пройти", d: "пошаговый тур\nпо выбранному пути" },
    { n: "4", t: "Закрепить", d: "викторина\nи диплом знатока" },
  ];
  steps.forEach((st, i) => {
    const x = 0.4 + i * 2.4;
    const y = 1.5 + (i % 2) * 0.55;
    glassPanel(s, x, y, 2.2, 2.6, ink, 28);
    s.addShape(pres.shapes.OVAL, {
      x: x + 0.75,
      y: y + 0.3,
      w: 0.7,
      h: 0.7,
      fill: { color: amber },
    });
    s.addText(st.n, {
      x: x + 0.75,
      y: y + 0.42,
      w: 0.7,
      h: 0.45,
      fontSize: 18,
      bold: true,
      color: ink,
      align: "center",
      fontFace: display,
      margin: 0,
    });
    s.addText(st.t, {
      x: x + 0.15,
      y: y + 1.2,
      w: 1.9,
      h: 0.4,
      fontSize: 18,
      bold: true,
      color: bone,
      align: "center",
      fontFace: display,
      margin: 0,
    });
    s.addText(st.d, {
      x: x + 0.15,
      y: y + 1.7,
      w: 1.9,
      h: 0.7,
      fontSize: 13,
      color: fog,
      align: "center",
      fontFace: body,
      margin: 0,
    });
  });
  pageMark(s, 7);
}

// ——— 8. Места ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.forest);
  overlay(s, "full");
  overlay(s, "glow");
  s.addText("ГЕОГРАФИЯ ТАЙН", {
    x: 0.5,
    y: 0.3,
    w: 8,
    h: 0.3,
    fontSize: 12,
    color: amber,
    charSpacing: 3,
    fontFace: body,
    margin: 0,
  });
  s.addText("Места, которые становятся своими", {
    x: 0.5,
    y: 0.65,
    w: 9,
    h: 0.45,
    fontSize: 26,
    fontFace: display,
    color: bone,
    margin: 0,
  });
  const stars = [
    { t: "Березинский заповедник", x: 0.4, y: 1.4, big: true },
    { t: "Беловежская пуща", x: 3.5, y: 1.35, big: true },
    { t: "Нарочь", x: 6.7, y: 1.5, big: false },
    { t: "Браславские озёра", x: 7.9, y: 2.2, big: false },
    { t: "Ельня", x: 1.5, y: 2.45, big: false },
    { t: "Припятский парк", x: 3.8, y: 2.6, big: true },
    { t: "Свитязь", x: 6.6, y: 2.75, big: false },
    { t: "Ольманские болота", x: 0.5, y: 3.55, big: false },
    { t: "Налибокская пуща", x: 3.0, y: 3.7, big: false },
    { t: "Званец", x: 5.5, y: 3.55, big: false },
    { t: "Полесский заповедник", x: 7.0, y: 3.85, big: false },
    { t: "Выгонощанское", x: 4.5, y: 4.55, big: false },
  ];
  stars.forEach((st) => {
    glassPanel(s, st.x, st.y, st.big ? 2.85 : 2.35, 0.5, ink, st.big ? 20 : 40);
    s.addShape(pres.shapes.OVAL, {
      x: st.x + 0.12,
      y: st.y + 0.17,
      w: 0.14,
      h: 0.14,
      fill: { color: amber },
    });
    s.addText(st.t, {
      x: st.x + 0.35,
      y: st.y + 0.1,
      w: st.big ? 2.35 : 1.9,
      h: 0.35,
      fontSize: st.big ? 12 : 11,
      bold: st.big,
      color: bone,
      fontFace: body,
      margin: 0,
    });
  });
  pageMark(s, 8);
}

// ——— 9. Для кого ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.lake);
  overlay(s, "full");
  s.addText("ДЛЯ КОГО ЭТОТ ПРОЕКТ", {
    x: 0.45,
    y: 0.25,
    w: 8,
    h: 0.28,
    fontSize: 12,
    color: amber,
    charSpacing: 3,
    fontFace: body,
    margin: 0,
  });
  s.addText("Инструмент воспитания, а не просто сайт", {
    x: 0.45,
    y: 0.55,
    w: 9,
    h: 0.45,
    fontSize: 24,
    fontFace: display,
    bold: true,
    color: bone,
    margin: 0,
  });
  const boards = [
    {
      t: "Ученик",
      lines: "выбирает путь\nчитает тайны\nпроходит викторину\nполучает диплом",
    },
    {
      t: "Педагог",
      lines: "карта на экране\nзадания по местам\nклассный час\nживая география",
    },
    {
      t: "Семья",
      lines: "вечером вместе\n«где мы побывали?»\nразговор о Родине\nдиалог, не лекция",
    },
  ];
  boards.forEach((b, i) => {
    const x = 0.4 + i * 3.2;
    glassPanel(s, x, 1.3, 3.0, 3.6, ink, 25);
    s.addShape(pres.shapes.RECTANGLE, {
      x,
      y: 1.3,
      w: 3.0,
      h: 0.1,
      fill: { color: amber },
    });
    s.addText(b.t, {
      x: x + 0.25,
      y: 1.65,
      w: 2.5,
      h: 0.5,
      fontSize: 22,
      fontFace: display,
      bold: true,
      color: bone,
      margin: 0,
    });
    s.addText(b.lines, {
      x: x + 0.25,
      y: 2.4,
      w: 2.5,
      h: 2.2,
      fontSize: 15,
      fontFace: body,
      color: fog,
      margin: 0,
    });
  });
  pageMark(s, 9);
}

// ——— 10. Ценность (без технологий) ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.path);
  overlay(s, "full");
  overlay(s, "left");
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: W,
    h: 0.45,
    fill: { color: amber },
  });
  s.addText("ЧЕМУ УЧИТ ПРОЕКТ", {
    x: 0.4,
    y: 0.1,
    w: 9,
    h: 0.3,
    fontSize: 13,
    bold: true,
    color: ink,
    charSpacing: 2,
    fontFace: body,
    margin: 0,
  });
  glassPanel(s, 0.4, 0.85, 4.5, 4.2, ink, 30);
  s.addText("Воспитание\nчерез путь,\nа не через\nлозунг.", {
    x: 0.7,
    y: 1.3,
    w: 4,
    h: 2.6,
    fontSize: 28,
    fontFace: display,
    color: bone,
    margin: 0,
  });
  s.addText("Русский и белорусский языки\nв одном ресурсе", {
    x: 0.7,
    y: 4.1,
    w: 4,
    h: 0.6,
    fontSize: 14,
    fontFace: body,
    color: amber,
    margin: 0,
  });
  const rights = [
    { a: "Любовь к Родине", b: "через свой опыт познания" },
    { a: "Экология", b: "понять природу — значит беречь" },
    { a: "Самостоятельность", b: "ученик сам выбирает маршрут" },
    { a: "Школа и семья", b: "урок, классный час, дом" },
  ];
  rights.forEach((r, i) => {
    const y = 0.85 + i * 1.05;
    glassPanel(s, 5.2, y, 4.4, 0.9, ink, 35);
    s.addText(r.a, {
      x: 5.45,
      y: y + 0.15,
      w: 4,
      h: 0.3,
      fontSize: 16,
      bold: true,
      color: amber,
      fontFace: body,
      margin: 0,
    });
    s.addText(r.b, {
      x: 5.45,
      y: y + 0.48,
      w: 4,
      h: 0.3,
      fontSize: 14,
      color: fog,
      fontFace: body,
      margin: 0,
    });
  });
  pageMark(s, 10);
}

// ——— 11. Итоги ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.forest);
  overlay(s, "full");
  overlay(s, "bottom");
  s.addText("МЫ ПРИНОСИМ", {
    x: 0.55,
    y: 0.45,
    w: 8,
    h: 0.35,
    fontSize: 13,
    color: amber,
    charSpacing: 3,
    fontFace: body,
    margin: 0,
  });
  const lines = [
    "готовый маршрут по природе Беларуси",
    "игру знаний вместо скучного пересказа",
    "повод гордиться землёй — через свой опыт",
  ];
  lines.forEach((t, i) => {
    const y = 1.15 + i * 1.2;
    glassPanel(s, 0.5, y, 9, 1.0, ink, 30);
    s.addText(String(i + 1).padStart(2, "0"), {
      x: 0.75,
      y: y + 0.25,
      w: 1,
      h: 0.5,
      fontSize: 24,
      fontFace: display,
      color: amber,
      margin: 0,
    });
    s.addText(t, {
      x: 1.9,
      y: y + 0.28,
      w: 7.3,
      h: 0.5,
      fontSize: 20,
      fontFace: display,
      color: bone,
      margin: 0,
    });
  });
  pageMark(s, 11);
}

// ——— 12. Финал ———
{
  const s = pres.addSlide();
  bgPhoto(s, A.path);
  overlay(s, "full");
  overlay(s, "glow");
  overlay(s, "bottom");
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 0.14,
    h: H,
    fill: { color: amber },
  });
  s.addText("ТРОПА ОТКРЫТА", {
    x: 0.7,
    y: 1.4,
    w: 8,
    h: 0.4,
    fontSize: 14,
    fontFace: body,
    color: amber,
    charSpacing: 6,
    margin: 0,
  });
  s.addText("Спасибо за внимание.\nГотовы ответить\nна вопросы.", {
    x: 0.7,
    y: 1.95,
    w: 8.5,
    h: 1.9,
    fontSize: 34,
    fontFace: display,
    color: bone,
    margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.7,
    y: 4.15,
    w: 1.5,
    h: 0.04,
    fill: { color: amber },
  });
  s.addText(
    "Руководитель: Чистопашина-Стасевич Евгения Владимировна\nГосударственное учреждение образования «Гимназия № 22 г. Минска» · 2026",
    {
      x: 0.7,
      y: 4.35,
      w: 8.5,
      h: 0.75,
      fontSize: 13,
      fontFace: body,
      color: mute,
      margin: 0,
    }
  );
  pageMark(s, 12);
}

await pres.writeFile({ fileName: out });
console.log("Written:", out);
