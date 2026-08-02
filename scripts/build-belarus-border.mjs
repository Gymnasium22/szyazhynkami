import fs from "fs";

function perpDist(p, a, b) {
  const [x, y] = p;
  const [x1, y1] = a;
  const [x2, y2] = b;
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (dx === 0 && dy === 0) return Math.hypot(x - x1, y - y1);
  const t = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy);
  const tt = Math.max(0, Math.min(1, t));
  return Math.hypot(x - (x1 + tt * dx), y - (y1 + tt * dy));
}

function simplify(points, eps) {
  if (points.length < 3) return points.slice();
  let dmax = 0;
  let idx = 0;
  const end = points.length - 1;
  for (let i = 1; i < end; i++) {
    const d = perpDist(points[i], points[0], points[end]);
    if (d > dmax) {
      dmax = d;
      idx = i;
    }
  }
  if (dmax > eps) {
    const left = simplify(points.slice(0, idx + 1), eps);
    const right = simplify(points.slice(idx), eps);
    return left.slice(0, -1).concat(right);
  }
  return [points[0], points[end]];
}

const raw = JSON.parse(fs.readFileSync("src/data/belarus.geojson", "utf8"));
const ring = raw.features[0].geometry.coordinates[0];
let pts = ring.map((p) => [p[0], p[1]]);
if (
  pts[0][0] !== pts[pts.length - 1][0] ||
  pts[0][1] !== pts[pts.length - 1][1]
) {
  pts.push([...pts[0]]);
}

// ~0.01° ≈ 1 km — аккуратный контур, комфортно для Leaflet
const simplified = simplify(pts, 0.01);
const leaflet = simplified.map(([lng, lat]) => [
  Number(lat.toFixed(5)),
  Number(lng.toFixed(5)),
]);
if (
  leaflet[0][0] !== leaflet[leaflet.length - 1][0] ||
  leaflet[0][1] !== leaflet[leaflet.length - 1][1]
) {
  leaflet.push([...leaflet[0]]);
}

const body = `/**
 * Контур Беларуси (lat, lng) — упрощённый из GeoJSON границы страны.
 * Источник: world-geojson/belarus, Douglas–Peucker ~0.006°.
 * Точек: ${leaflet.length}
 */
export const BELARUS_BORDER_RING: [number, number][] = ${JSON.stringify(
  leaflet,
  null,
  2
)};

/** Внешний прямоугольник для маски «всё, кроме Беларуси» */
export const MASK_OUTER_RING: [number, number][] = [
  [48.0, 17.0],
  [48.0, 39.0],
  [59.0, 39.0],
  [59.0, 17.0],
];
`;

fs.writeFileSync("src/data/belarusBorder.ts", body);
console.log("points", leaflet.length);
const lats = leaflet.map((p) => p[0]);
const lngs = leaflet.map((p) => p[1]);
console.log(
  "bbox lat",
  Math.min(...lats),
  Math.max(...lats),
  "lng",
  Math.min(...lngs),
  Math.max(...lngs)
);
