// Pixel canvas: a plain RGB buffer with drawing primitives and text.
// Colours are [r, g, b] arrays.
import { FONT, charAdvance, textWidth } from "./font.mjs";

export function makeCanvas(w, h, bg) {
  const buf = new Uint8Array(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    buf[i * 3] = bg[0]; buf[i * 3 + 1] = bg[1]; buf[i * 3 + 2] = bg[2];
  }
  return { w, h, buf };
}

export function px(cv, x, y, c) {
  if (x < 0 || y < 0 || x >= cv.w || y >= cv.h) return;
  const i = (y * cv.w + x) * 3;
  cv.buf[i] = c[0]; cv.buf[i + 1] = c[1]; cv.buf[i + 2] = c[2];
}

export function fillRect(cv, x, y, w, h, c) {
  const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
  const x1 = Math.min(cv.w, Math.round(x + w)), y1 = Math.min(cv.h, Math.round(y + h));
  for (let yy = y0; yy < y1; yy++) {
    let i = (yy * cv.w + x0) * 3;
    for (let xx = x0; xx < x1; xx++) {
      cv.buf[i] = c[0]; cv.buf[i + 1] = c[1]; cv.buf[i + 2] = c[2];
      i += 3;
    }
  }
}

export function hline(cv, x, y, w, c, t = 1) {
  fillRect(cv, x, y, w, t, c);
}

export function vline(cv, x, y, h, c, t = 1) {
  fillRect(cv, x, y, t, h, c);
}

// Bresenham line.
export function line(cv, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (;;) {
    px(cv, x0, y0, c);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}

// Thicker line: draw parallel lines offset perpendicular.
export function thickLine(cv, x0, y0, x1, y1, c, t = 2) {
  const dx = x1 - x0, dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const ox = (-dy / len) * (t / 2), oy = (dx / len) * (t / 2);
  for (let k = 0; k < t; k++) {
    const f = k - (t - 1) / 2;
    line(cv, x0 + ox * f * 2 / t, y0 + oy * f * 2 / t, x1 + ox * f * 2 / t, y1 + oy * f * 2 / t, c);
  }
}

export function fillCircle(cv, cx, cy, r, c) {
  for (let y = -r; y <= r; y++) {
    const half = Math.floor(Math.sqrt(r * r - y * y));
    for (let x = -half; x <= half; x++) px(cv, cx + x, cy + y, c);
  }
}

export function circle(cv, cx, cy, r, c) {
  let x = r, y = 0, err = 0;
  while (x >= y) {
    px(cv, cx + x, cy + y, c); px(cv, cx + y, cy + x, c);
    px(cv, cx - y, cy + x, c); px(cv, cx - x, cy + y, c);
    px(cv, cx - x, cy - y, c); px(cv, cx - y, cy - x, c);
    px(cv, cx + y, cy - x, c); px(cv, cx + x, cy - y, c);
    y++;
    err += 1 + 2 * y;
    if (2 * (err - x) + 1 > 0) { x--; err += 1 - 2 * x; }
  }
}

// Fill a polygon (array of [x, y]) with a scanline fill.
export function fillPoly(cv, pts, c) {
  let minY = Infinity, maxY = -Infinity;
  for (const p of pts) { minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); }
  for (let y = Math.ceil(minY); y <= Math.floor(maxY); y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) {
        const t = (y - a[1]) / (b[1] - a[1]);
        xs.push(a[0] + t * (b[0] - a[0]));
      }
    }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      for (let x = Math.ceil(xs[k]); x <= Math.floor(xs[k + 1]); x++) px(cv, x, y, c);
    }
  }
}

export function polyOutline(cv, pts, c) {
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    line(cv, a[0], a[1], b[0], b[1], c);
  }
}

// Normalise characters the 5x7 font does not carry into ASCII equivalents,
// so no glyph silently vanishes from the page.
const NORMALISE = {
  "’": "'", "‘": "'", "“": '"', "”": '"', "–": "-", "—": "-",
  "•": "|", "·": ".", "×": "x", "−": "-", "…": "...",
  "é": "e", "è": "e", "ê": "e", "á": "a", "à": "a", "â": "a",
  "í": "i", "ó": "o", "ô": "o", "ú": "u", "ü": "u", "ñ": "n",
  "ç": "c", "ş": "s", "ğ": "g", "ı": "i", "ł": "l", "ø": "o",
  "É": "E", "Ä": "A", "Ö": "O", "Ü": "U",
};
export function normalise(str) {
  let out = "";
  for (const ch of str) out += NORMALISE[ch] ?? ch;
  return out;
}

// --- Text ---

export function drawChar(cv, x, y, scale, c, ch) {
  const g = FONT[NORMALISE[ch] ?? ch];
  if (!g) return;
  for (let r = 0; r < 7; r++) {
    const row = g[r];
    for (let col = 0; col < 5; col++) {
      if ((row >> (4 - col)) & 1) {
        fillRect(cv, x + col * scale, y + r * scale, scale, scale, c);
      }
    }
  }
}

export function drawText(cv, x, y, scale, c, str) {
  let cx = x;
  for (const ch of str) {
    drawChar(cv, cx, y, scale, c, ch);
    cx += charAdvance(scale);
  }
  return cx;
}

export function drawTextCentered(cv, cx, y, scale, c, str) {
  drawText(cv, cx - Math.floor(textWidth(str, scale) / 2), y, scale, c, str);
}

export { textWidth, charAdvance };
