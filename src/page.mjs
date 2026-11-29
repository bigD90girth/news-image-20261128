// Page assembly: the 1024x1024 evening-edition front page.
import {
  makeCanvas, fillRect, hline, vline, line, drawText, drawTextCentered,
  textWidth,
} from "./canvas.mjs";
import { wrapText } from "./font.mjs";
import { drawMap, project } from "./map.mjs";
import { SCENES } from "./vignettes.mjs";
import {
  PAPER, DATE_LINE, EDITION_LINE, HERO, NUMBERS, VIGNETTES,
  STORIES, BRIEFS, MARKERS,
} from "./data.mjs";

export const W = 1024;
export const H = 1024;
const PAPER_C = [246, 241, 227];
const INK = [26, 26, 26];
const TEAL = [14, 107, 107];
const VERM = [194, 59, 34];
const GREY = [110, 110, 105];
const TINT_TEAL = [223, 234, 230];
const TINT_VERM = [243, 221, 212];
const WHITE = [255, 255, 255];

const MX = 20;            // side margin
const CW = W - 2 * MX;    // content width = 984

function border(cv, x, y, w, h, c = INK, t = 1) {
  hline(cv, x, y, w, c, t);
  hline(cv, x, y + h - t, w, c, t);
  vline(cv, x, y, h, c, t);
  vline(cv, x + w - t, y, h, c, t);
}

// Draw wrapped text lines, return the y after the last line.
function drawWrapped(cv, x, y, maxWidth, scale, color, str, leading) {
  const lines = wrapText(str, maxWidth, scale);
  const lh = leading ?? Math.round(7 * scale + 1);
  lines.forEach((ln, i) => drawText(cv, x, y + i * lh, scale, color, ln));
  return { lines: lines.length, endY: y + lines.length * lh, lastY: y + (lines.length - 1) * lh };
}

export function renderPage() {
  const cv = makeCanvas(W, H, PAPER_C);

  // ---------- Masthead ----------
  drawTextCentered(cv, W / 2, 20, 6, INK, PAPER);
  hline(cv, MX, 68, CW, INK, 2);
  hline(cv, MX, 72, CW, INK, 1);
  drawTextCentered(cv, W / 2, 78, 2, INK, DATE_LINE);
  drawTextCentered(cv, W / 2, 94, 1, GREY, EDITION_LINE);

  // ---------- Hero ----------
  const heroY = 108, heroH = 156;
  const heroTextW = 560;
  drawText(cv, MX, heroY, 2, VERM, HERO.kicker);
  const head = drawWrapped(cv, MX, heroY + 18, heroTextW, 3, INK, HERO.headline, 22);
  const deck = drawWrapped(cv, MX, head.endY + 4, heroTextW, 2, INK, HERO.deck, 14);
  // Facts strip.
  const stripY = heroY + heroH - 16;
  fillRect(cv, MX, stripY, heroTextW, 14, TINT_TEAL);
  drawText(cv, MX + 6, stripY + 4, 1, TEAL, HERO.facts);
  // Hero vignette.
  const hvX = 592, hvW = W - MX - hvX;
  border(cv, hvX, heroY, hvW, heroH);
  SCENES.quake(cv, hvX + 1, heroY + 1, hvW - 2, heroH - 2);
  vline(cv, hvX - 8, heroY, heroH, GREY, 1);

  // ---------- Map + numbers ----------
  const bandY = 272;
  drawText(cv, MX, bandY, 2, TEAL, "THE WORLD AT A GLANCE");
  drawText(cv, 632, bandY, 2, TEAL, "THE DAY IN NUMBERS");
  const panelY = 292, panelH = 164;
  // Map panel.
  border(cv, MX, panelY, 600, panelH);
  drawMap(cv, MX + 1, panelY + 1, 598, panelH - 2,
    [196, 206, 188], INK, MARKERS, VERM, INK);
  // Marker labels (scale 1): side by longitude, label away from the crowd.
  for (const [num, lon, lat, label] of MARKERS) {
    const [mx, my] = project(lon, lat, MX + 1, panelY + 1, 598, panelH - 2);
    const lw = label.length * 6 - 1;
    const lx = lon > 90 ? Math.round(mx) - 13 - lw : Math.round(mx) + 13;
    drawText(cv, lx, Math.round(my) - 3, 1, INK, label);
  }
  // Numbers panel.
  let ny = panelY;
  for (const { big, label } of NUMBERS) {
    drawText(cv, 632, ny + 2, 3, TEAL, big);
    const lb = wrapText(label, 230, 2).slice(0, 2);
    lb.forEach((ln, i) => drawText(cv, 772, ny + 1 + i * 13, 2, INK, ln));
    ny += 27;
    if (ny < panelY + panelH - 2) hline(cv, 632, ny, 372, [210, 205, 190], 1);
  }

  // ---------- Vignettes: 6 x 2 ----------
  const vigY = 464, cellW = 157, cellH = 116, gapX = 8, gapY = 8;
  VIGNETTES.forEach((v, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = MX + col * (cellW + gapX);
    const y = vigY + row * (cellH + gapY);
    border(cv, x, y, cellW, 76);
    SCENES[v.scene](cv, x + 1, y + 1, cellW - 2, 74);
    const hl = wrapText(v.headline, cellW, 2).slice(0, 2);
    hl.forEach((ln, k) => drawText(cv, x, y + 80 + k * 14, 2, INK, ln));
    drawText(cv, x, y + 80 + 30, 1, VERM, v.fact);
  });

  // ---------- Stories: 3 columns x 2 ----------
  const stY = 712;
  drawText(cv, MX, stY, 2, TEAL, "MORE OF THE DAY");
  const stTop = stY + 20;
  const colW = 317, colGap = 16;
  STORIES.forEach((s, i) => {
    const col = Math.floor(i / 2), row = i % 2;
    const x = MX + col * (colW + colGap);
    const y = stTop + row * 78;
    drawText(cv, x, y, 2, VERM, s.tag);
    const hd = wrapText(s.headline, colW, 2).slice(0, 2);
    hd.forEach((ln, k) => drawText(cv, x, y + 16 + k * 15, 2, INK, ln));
    const dk = wrapText(s.deck, colW, 2).slice(0, 2);
    dk.forEach((ln, k) => drawText(cv, x, y + 16 + 30 + k * 14, 2, INK, ln));
  });
  vline(cv, MX + colW + 8, stTop, 156, GREY, 1);
  vline(cv, MX + 2 * colW + colGap + 8, stTop, 156, GREY, 1);

  // ---------- Briefs: 3 columns x 5 ----------
  const brY = 896;
  drawText(cv, MX, brY, 2, TEAL, "IN BRIEF");
  const brTop = brY + 18;
  BRIEFS.forEach((b, i) => {
    const col = Math.floor(i / 5), row = i % 5;
    const x = MX + col * (colW + colGap);
    const y = brTop + row * 18;
    const full = b.lead + ": " + b.text;
    const lines = wrapText(full, colW, 1).slice(0, 2);
    lines.forEach((ln, k) => drawText(cv, x, y + k * 8, 1, INK, ln));
  });
  vline(cv, MX + colW + 8, brTop, 90, GREY, 1);
  vline(cv, MX + 2 * colW + colGap + 8, brTop, 90, GREY, 1);

  return cv;
}
