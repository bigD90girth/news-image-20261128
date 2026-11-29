// Simplified world map: continents as lon/lat polygons, drawn in a
// stylised equirectangular projection. Rough but recognisable.
import { fillPoly, polyOutline, fillCircle, drawText, line } from "./canvas.mjs";
import { textWidth } from "./font.mjs";

// [lon, lat] polygons, clockwise-ish.
const NORTH_AMERICA = [
  [-168, 66], [-140, 70], [-120, 71], [-95, 69], [-85, 66], [-76, 62],
  [-65, 60], [-55, 52], [-60, 46], [-70, 42], [-75, 35], [-80, 26],
  [-84, 30], [-90, 21], [-97, 16], [-105, 20], [-110, 24], [-117, 33],
  [-125, 40], [-124, 48], [-135, 58], [-155, 58], [-165, 60],
];
const GREENLAND = [
  [-58, 64], [-45, 60], [-40, 64], [-32, 68], [-22, 70], [-30, 76],
  [-50, 76], [-58, 72],
];
const SOUTH_AMERICA = [
  [-80, 9], [-72, 11], [-62, 10], [-52, 5], [-50, 0], [-44, -3],
  [-35, -8], [-40, -20], [-48, -28], [-58, -35], [-65, -41], [-70, -54],
  [-73, -50], [-72, -40], [-70, -30], [-77, -12], [-80, -5],
];
const AFRICA = [
  [-17, 15], [-10, 5], [-8, 4], [8, 4], [9, 0], [13, -5], [12, -17],
  [16, -28], [20, -35], [26, -34], [32, -26], [35, -18], [40, -10],
  [41, -2], [46, 5], [51, 11], [44, 13], [39, 18], [37, 22], [32, 31],
  [22, 33], [10, 37], [0, 36], [-6, 35], [-10, 31], [-15, 27], [-17, 21],
];
const EURASIA = [
  [-9, 37], [-9, 43], [-2, 48], [0, 50], [3, 53], [7, 57], [10, 59],
  [18, 56], [21, 59], [28, 60], [30, 62], [30, 70], [40, 68], [55, 69],
  [70, 73], [90, 75], [110, 77], [130, 72], [150, 70], [170, 66],
  [178, 65], [170, 60], [162, 56], [158, 52], [142, 50], [140, 40],
  [135, 34], [130, 33], [127, 35], [126, 40], [122, 38], [120, 32],
  [122, 28], [120, 22], [110, 20], [108, 12], [105, 9], [100, 7],
  [98, 12], [94, 17], [91, 22], [88, 22], [86, 20], [80, 15], [77, 8],
  [74, 20], [70, 22], [66, 25], [62, 25], [57, 27], [54, 27], [51, 28],
  [50, 30], [48, 30], [44, 29], [42, 31], [39, 31], [36, 36], [35, 36],
  [30, 36], [27, 37], [26, 40], [23, 36], [22, 37], [19, 42], [16, 44],
  [12, 44], [8, 44], [3, 43], [0, 39], [-2, 37], [-6, 36],
];
const AUSTRALIA = [
  [113, -22], [114, -30], [115, -35], [124, -33], [130, -32], [136, -35],
  [140, -38], [146, -39], [150, -37], [153, -27], [146, -19], [142, -11],
  [136, -12], [132, -11], [126, -14], [122, -17], [117, -20],
];
const UK = [[-5, 50], [-3, 53], [-5, 56], [-2, 58], [0, 53], [1, 51]];
const JAPAN = [[130, 31], [132, 33], [135, 34], [138, 35], [140, 38], [141, 42], [144, 44], [142, 45], [140, 40], [137, 37], [133, 35], [131, 33]];
const MADAGASCAR = [[44, -16], [47, -15], [50, -16], [48, -22], [45, -25], [43, -20]];
const NZ = [[167, -45], [170, -42], [174, -39], [177, -38], [175, -40], [172, -43], [168, -47]];

const CONTINENTS = [
  NORTH_AMERICA, GREENLAND, SOUTH_AMERICA, AFRICA, EURASIA,
  AUSTRALIA, UK, JAPAN, MADAGASCAR, NZ,
];

// Project lon/lat into the map rect. Lon -170..190, lat -58..78.
export function project(lon, lat, x, y, w, h) {
  const px = x + ((lon + 170) / 360) * w;
  const py = y + ((78 - lat) / 136) * h;
  return [px, py];
}

export function drawMap(cv, x, y, w, h, land, outline, markers, markerFill, ink) {
  // Graticule.
  const grid = [200, 200, 200];
  for (let lon = -150; lon <= 180; lon += 30) {
    const [gx] = project(lon, 0, x, y, w, h);
    line(cv, gx, y, gx, y + h, grid);
  }
  for (let lat = -60; lat <= 75; lat += 30) {
    const [, gy] = project(0, lat, x, y, w, h);
    line(cv, x, gy, x + w, gy, grid);
  }
  for (const poly of CONTINENTS) {
    const pts = poly.map(([lo, la]) => project(lo, la, x, y, w, h));
    fillPoly(cv, pts, land);
    polyOutline(cv, pts, outline);
  }
  // Markers: numbered vermilion dots.
  for (const [num, lon, lat] of markers) {
    const [mx, my] = project(lon, lat, x, y, w, h);
    fillCircle(cv, Math.round(mx), Math.round(my), 8, markerFill);
    fillCircle(cv, Math.round(mx), Math.round(my), 8, ink); // 1px ring
    fillCircle(cv, Math.round(mx), Math.round(my), 7, markerFill);
    const label = String(num);
    drawText(cv, Math.round(mx - textWidth(label, 2) / 2), Math.round(my) - 7, 2, [255, 255, 255], label);
  }
}
