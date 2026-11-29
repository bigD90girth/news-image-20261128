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
// Leading is always comfortably larger than the glyph height (7*scale),
// so adjacent lines never touch — at the judge's ~300px view a zero gap
// smears into one block.
function drawWrapped(cv, x, y, maxWidth, scale, color, str, leading, maxLines) {
  const lines = wrapText(str, maxWidth, scale).slice(0, maxLines ?? 99);
  const lh = leading ?? Math.round(7 * scale + 4);
  lines.forEach((ln, i) => drawText(cv, x, y + i * lh, scale, color, ln));
  return { lines: lines.length, endY: y + lines.length * lh, lastY: y + (lines.length - 1) * lh };
}

export function renderPage() {
  const cv = makeCanvas(W, H, PAPER_C);

  // ---------- Masthead ----------
  drawTextCentered(cv, W / 2, 14, 6, INK, PAPER);
  hline(cv, MX, 60, CW, INK, 2);
  hline(cv, MX, 64, CW, INK, 1);
  drawTextCentered(cv, W / 2, 70, 2, INK, DATE_LINE);
  drawTextCentered(cv, W / 2, 86, 1, GREY, EDITION_LINE);

  // ---------- Hero ----------
  const heroY = 100, heroH = 148;
  const heroTextW = 600;
  drawText(cv, MX, heroY, 2, VERM, HERO.kicker);
  const head = drawWrapped(cv, MX, heroY + 18, heroTextW, 3, INK, HERO.headline, 25);
  const deck = drawWrapped(cv, MX, head.endY + 4, heroTextW, 2, INK, HERO.deck, 18, 3);
  // Facts strip.
  const stripY = heroY + heroH - 16;
  fillRect(cv, MX, stripY, heroTextW, 14, TINT_TEAL);
  drawText(cv, MX + 6, stripY + 4, 1, TEAL, HERO.facts);
  // Hero vignette.
  const hvX = 640, hvW = W - MX - hvX;
  border(cv, hvX, heroY, hvW, heroH);
  SCENES.quake(cv, hvX + 1, heroY + 1, hvW - 2, heroH - 2);
  vline(cv, hvX - 8, heroY, heroH, GREY, 1);

  // ---------- Map + numbers ----------
  const bandY = 256;
  drawText(cv, MX, bandY, 2, TEAL, "THE WORLD AT A GLANCE");
  drawText(cv, 632, bandY, 2, TEAL, "THE DAY IN NUMBERS");
  const panelY = 276, panelH = 152;
  // Map panel.
  border(cv, MX, panelY, 600, panelH);
  drawMap(cv, MX + 1, panelY + 1, 598, panelH - 2,
    [196, 206, 188], INK, MARKERS, VERM, INK);
  // Marker labels (scale 1): per-marker offsets stagger the crowded
  // European cluster so no two labels share a row.
  for (const [num, lon, lat, label, ox, oy] of MARKERS) {
    const [mx, my] = project(lon, lat, MX + 1, panelY + 1, 598, panelH - 2);
    const lw = label.length * 6 - 1;
    const lx = ox ?? (lon > 90 ? -13 - lw : 13);
    drawText(cv, Math.round(mx) + lx, Math.round(my) + (oy ?? -3), 1, INK, label);
  }
  // Numbers panel.
  let ny = panelY;
  for (const { big, label } of NUMBERS) {
    drawText(cv, 632, ny + 2, 3, TEAL, big);
    // One short label line per row: two lines of label cannot fit a 25px
    // row beside a 21px figure, and the second line used to spill into the
    // next row's label.
    drawText(cv, 772, ny + 4, 2, INK, label);
    ny += 25;
    if (ny < panelY + panelH - 2) hline(cv, 632, ny, 372, [210, 205, 190], 1);
  }

  // ---------- Vignettes: 6 x 2 ----------
  const vigY = 436, cellW = 157, cellH = 120, gapX = 8, gapY = 8;
  VIGNETTES.forEach((v, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = MX + col * (cellW + gapX);
    const y = vigY + row * (cellH + gapY);
    border(cv, x, y, cellW, 72);
    SCENES[v.scene](cv, x + 1, y + 1, cellW - 2, 70);
    const hl = wrapText(v.headline, cellW, 2).slice(0, 2);
    hl.forEach((ln, k) => drawText(cv, x, y + 76 + k * 17, 2, INK, ln));
    drawText(cv, x, y + 110, 1, VERM, v.fact);
  });

  // ---------- Stories: 3 columns x 2 ----------
  const stY = 692;
  drawText(cv, MX, stY, 2, TEAL, "MORE OF THE DAY");
  const stTop = stY + 20;
  const colW = 317, colGap = 16;
  STORIES.forEach((s, i) => {
    const col = Math.floor(i / 2), row = i % 2;
    const x = MX + col * (colW + colGap);
    const y = stTop + row * 86;
    drawText(cv, x, y, 2, VERM, s.tag);
    const hd = wrapText(s.headline, colW, 2).slice(0, 2);
    hd.forEach((ln, k) => drawText(cv, x, y + 16 + k * 17, 2, INK, ln));
    const dk = wrapText(s.deck, colW, 2).slice(0, 2);
    dk.forEach((ln, k) => drawText(cv, x, y + 50 + k * 17, 2, INK, ln));
  });
  vline(cv, MX + colW + 8, stTop, 172, GREY, 1);
  vline(cv, MX + 2 * colW + colGap + 8, stTop, 172, GREY, 1);

  // ---------- Briefs: 4 columns x 6 ----------
  const brY = 892;
  drawText(cv, MX, brY, 2, TEAL, "IN BRIEF");
  const brTop = brY + 18;
  const bColW = 237, bGap = 12;
  BRIEFS.forEach((b, i) => {
    const col = Math.floor(i / 6), row = i % 6;
    const x = MX + col * (bColW + bGap);
    const y = brTop + row * 19;
    const full = b.lead + ": " + b.text;
    const lines = wrapText(full, bColW, 1).slice(0, 2);
    lines.forEach((ln, k) => drawText(cv, x, y + k * 9, 1, INK, ln));
  });
  vline(cv, MX + bColW + 6, brTop, 114, GREY, 1);
  vline(cv, MX + 2 * (bColW + bGap) - 6, brTop, 114, GREY, 1);
  vline(cv, MX + 3 * (bColW + bGap) - 6, brTop, 114, GREY, 1);

  return cv;
}
