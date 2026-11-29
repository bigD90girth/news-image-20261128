// Twelve small drawn scenes, one per top story. Each draws inside its box
// (x, y, w, h) with flat bold shapes — no borrowed images.
import {
  fillRect, fillCircle, circle, line, thickLine, fillPoly, polyOutline,
} from "./canvas.mjs";

const SKY = [207, 224, 232];
const SKY_DARK = [38, 52, 66];
const GROUND = [188, 172, 140];
const WHITE = [255, 255, 255];
const INK = [26, 26, 26];
const TEAL = [14, 107, 107];
const VERM = [194, 59, 34];
const YELLOW = [232, 180, 40];
const GREEN = [74, 140, 80];
const BLUE = [52, 110, 164];

function skyGround(cv, x, y, w, h, sky, ground, horizon = 0.62) {
  fillRect(cv, x, y, w, Math.round(h * horizon), sky);
  fillRect(cv, x, y + Math.round(h * horizon), w, h - Math.round(h * horizon), ground);
}

function burst(cv, cx, cy, r, c1, c2) {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(cv, cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, i % 2 ? c1 : c2);
    line(cv, cx, cy, cx + Math.cos(a + 0.4) * r * 0.6, cy + Math.sin(a + 0.4) * r * 0.6, c2);
  }
  fillCircle(cv, cx, cy, Math.max(2, Math.round(r * 0.25)), c1);
}

function person(cv, x, y, s, c, shirt) {
  fillCircle(cv, x, y, Math.round(3 * s), c);
  fillRect(cv, x - Math.round(2 * s), y + Math.round(3 * s), Math.round(4 * s), Math.round(7 * s), shirt);
}

export const SCENES = {
  // Hero. Quake: skyline with a cracked, leaning tower, dust, seismograph.
  quake(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, [200, 196, 180], GROUND, 0.66);
    // Sun half-hidden by dust.
    fillCircle(cv, x + Math.round(w * 0.84), y + Math.round(h * 0.18), Math.round(h * 0.11), [232, 200, 130]);
    // Skyline.
    const buildings = [
      [0.02, 0.34, 0.1, 0.34], [0.14, 0.44, 0.1, 0.24], [0.26, 0.3, 0.12, 0.38],
      [0.4, 0.5, 0.12, 0.18], [0.54, 0.38, 0.12, 0.3], [0.68, 0.46, 0.1, 0.22],
      [0.8, 0.36, 0.1, 0.32], [0.92, 0.42, 0.07, 0.26],
    ];
    for (const [bx, by, bw, bh] of buildings) {
      fillRect(cv, x + Math.round(w * bx), y + Math.round(h * by), Math.round(w * bw), Math.round(h * bh), [90, 84, 78]);
    }
    // Leaning cracked tower.
    fillPoly(cv, [
      [x + Math.round(w * 0.4), y + Math.round(h * 0.66)],
      [x + Math.round(w * 0.44), y + Math.round(h * 0.14)],
      [x + Math.round(w * 0.56), y + Math.round(h * 0.18)],
      [x + Math.round(w * 0.54), y + Math.round(h * 0.66)],
    ], [60, 58, 64]);
    line(cv, x + Math.round(w * 0.46), y + Math.round(h * 0.2), x + Math.round(w * 0.5), y + Math.round(h * 0.42), VERM);
    line(cv, x + Math.round(w * 0.5), y + Math.round(h * 0.42), x + Math.round(w * 0.47), y + Math.round(h * 0.6), VERM);
    // Falling debris.
    fillRect(cv, x + Math.round(w * 0.6), y + Math.round(h * 0.3), 5, 5, INK);
    fillRect(cv, x + Math.round(w * 0.66), y + Math.round(h * 0.42), 4, 4, INK);
    fillRect(cv, x + Math.round(w * 0.58), y + Math.round(h * 0.52), 4, 4, INK);
    // Dust clouds at the base.
    fillCircle(cv, x + Math.round(w * 0.2), y + Math.round(h * 0.7), Math.round(h * 0.09), [210, 200, 180]);
    fillCircle(cv, x + Math.round(w * 0.34), y + Math.round(h * 0.74), Math.round(h * 0.07), [210, 200, 180]);
    fillCircle(cv, x + Math.round(w * 0.72), y + Math.round(h * 0.72), Math.round(h * 0.08), [210, 200, 180]);
    // Seismograph strip along the bottom.
    fillRect(cv, x, y + Math.round(h * 0.82), w, Math.round(h * 0.18), WHITE);
    line(cv, x, y + Math.round(h * 0.91), x + w, y + Math.round(h * 0.91), [200, 200, 200]);
    let sx = x;
    const baseY = y + Math.round(h * 0.91);
    const spikes = [0, 0, 2, -3, 8, -14, 22, -18, 10, -6, 3, 0, 0, 1, -2, 5, -8, 4, 0, 0];
    for (let i = 0; i < spikes.length; i++) {
      const nx = x + Math.round(((i + 1) / spikes.length) * w);
      line(cv, sx, baseY - spikes[i], nx, baseY - spikes[Math.min(i + 1, spikes.length - 1)], VERM);
      sx = nx;
    }
  },

  // 1. Piura floods: street under waist-deep water, house, wading person.
  flood(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, [168, 190, 205], [46, 120, 130], 0.45);
    fillRect(cv, x + Math.round(w * 0.08), y + Math.round(h * 0.18), Math.round(w * 0.34), Math.round(h * 0.3), [232, 220, 200]);
    fillPoly(cv, [
      [x + Math.round(w * 0.05), y + Math.round(h * 0.2)],
      [x + Math.round(w * 0.25), y + Math.round(h * 0.06)],
      [x + Math.round(w * 0.45), y + Math.round(h * 0.2)],
    ], VERM);
    fillRect(cv, x + Math.round(w * 0.2), y + Math.round(h * 0.3), Math.round(w * 0.1), Math.round(h * 0.18), INK);
    // Water with wave lines.
    fillRect(cv, x, y + Math.round(h * 0.48), w, h - Math.round(h * 0.48), [46, 120, 130]);
    for (let i = 0; i < 4; i++) {
      const wy = y + Math.round(h * (0.55 + i * 0.11));
      line(cv, x + 4 + i * 6, wy, x + w - 6 - i * 4, wy, [180, 220, 225]);
    }
    person(cv, x + Math.round(w * 0.68), y + Math.round(h * 0.52), 1.4, INK, VERM);
    line(cv, x + Math.round(w * 0.6), y + Math.round(h * 0.9), x + Math.round(w * 0.85), y + Math.round(h * 0.62), [232, 220, 200]);
  },

  // 2. Hormuz tanker: ship at sea, mine, explosion.
  tanker(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, SKY, [52, 110, 164], 0.5);
    fillRect(cv, x, y + Math.round(h * 0.55), w, h - Math.round(h * 0.55), [52, 110, 164]);
    fillRect(cv, x + Math.round(w * 0.12), y + Math.round(h * 0.42), Math.round(w * 0.62), Math.round(h * 0.16), [40, 40, 44]);
    fillRect(cv, x + Math.round(w * 0.18), y + Math.round(h * 0.3), Math.round(w * 0.12), Math.round(h * 0.12), VERM);
    fillRect(cv, x + Math.round(w * 0.32), y + Math.round(h * 0.3), Math.round(w * 0.12), Math.round(h * 0.12), TEAL);
    fillRect(cv, x + Math.round(w * 0.46), y + Math.round(h * 0.3), Math.round(w * 0.12), Math.round(h * 0.12), YELLOW);
    line(cv, x + Math.round(w * 0.62), y + Math.round(h * 0.42), x + Math.round(w * 0.62), y + Math.round(h * 0.2), INK);
    fillCircle(cv, x + Math.round(w * 0.82), y + Math.round(h * 0.66), Math.round(h * 0.09), INK);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      line(cv, x + Math.round(w * 0.82), y + Math.round(h * 0.66),
        x + Math.round(w * 0.82) + Math.cos(a) * h * 0.14, y + Math.round(h * 0.66) + Math.sin(a) * h * 0.14, INK);
    }
    burst(cv, x + Math.round(w * 0.78), y + Math.round(h * 0.3), Math.round(h * 0.2), YELLOW, VERM);
  },

  // 3. Taiwan ballot: ballot box, hand dropping a ballot, check mark.
  ballot(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, SKY, GROUND, 0.7);
    fillRect(cv, x + Math.round(w * 0.2), y + Math.round(h * 0.45), Math.round(w * 0.6), Math.round(h * 0.4), TEAL);
    fillRect(cv, x + Math.round(w * 0.16), y + Math.round(h * 0.38), Math.round(w * 0.68), Math.round(h * 0.08), INK);
    fillRect(cv, x + Math.round(w * 0.42), y + Math.round(h * 0.4), Math.round(w * 0.16), Math.round(h * 0.03), WHITE);
    fillRect(cv, x + Math.round(w * 0.44), y + Math.round(h * 0.12), Math.round(w * 0.14), Math.round(h * 0.28), WHITE);
    line(cv, x + Math.round(w * 0.44), y + Math.round(h * 0.12), x + Math.round(w * 0.58), y + Math.round(h * 0.12), INK);
    thickLine(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.62), x + Math.round(w * 0.38), y + Math.round(h * 0.72), VERM, 3);
    thickLine(cv, x + Math.round(w * 0.38), y + Math.round(h * 0.72), x + Math.round(w * 0.55), y + Math.round(h * 0.55), VERM, 3);
    thickLine(cv, x + Math.round(w * 0.62), y + Math.round(h * 0.62), x + Math.round(w * 0.7), y + Math.round(h * 0.72), VERM, 3);
    thickLine(cv, x + Math.round(w * 0.7), y + Math.round(h * 0.72), x + Math.round(w * 0.82), y + Math.round(h * 0.55), VERM, 3);
  },

  // 4. Victoria parliament: domed building, columns, sun.
  parliament(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, SKY, GROUND, 0.68);
    fillCircle(cv, x + Math.round(w * 0.82), y + Math.round(h * 0.16), Math.round(h * 0.1), YELLOW);
    fillRect(cv, x + Math.round(w * 0.2), y + Math.round(h * 0.4), Math.round(w * 0.6), Math.round(h * 0.3), [232, 220, 200]);
    fillPoly(cv, [
      [x + Math.round(w * 0.38), y + Math.round(h * 0.4)],
      [x + Math.round(w * 0.5), y + Math.round(h * 0.22)],
      [x + Math.round(w * 0.62), y + Math.round(h * 0.4)],
    ], TEAL);
    for (let i = 0; i < 4; i++) {
      fillRect(cv, x + Math.round(w * (0.26 + i * 0.13)), y + Math.round(h * 0.45), Math.round(w * 0.05), Math.round(h * 0.25), INK);
    }
    fillRect(cv, x + Math.round(w * 0.14), y + Math.round(h * 0.7), Math.round(w * 0.72), Math.round(h * 0.06), INK);
    fillRect(cv, x + Math.round(w * 0.46), y + Math.round(h * 0.56), Math.round(w * 0.08), Math.round(h * 0.14), INK);
  },

  // 5. Ukraine drone: night sky, drone, interception burst, city lights.
  drone(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, SKY_DARK, [60, 60, 64], 0.72);
    fillCircle(cv, x + Math.round(w * 0.85), y + Math.round(h * 0.14), Math.round(h * 0.07), [232, 220, 190]);
    for (let i = 0; i < 5; i++) {
      const bx = x + Math.round(w * (0.08 + i * 0.18));
      fillRect(cv, bx, y + Math.round(h * (0.72 + (i % 2) * 0.08)), Math.round(w * 0.12), Math.round(h * 0.28), INK);
      fillRect(cv, bx + 2, y + Math.round(h * (0.76 + (i % 2) * 0.08)), 2, 2, YELLOW);
    }
    // Drone: body + 4 rotors.
    const dx = x + Math.round(w * 0.42), dy = y + Math.round(h * 0.3);
    fillRect(cv, dx - 8, dy - 3, 16, 6, WHITE);
    line(cv, dx - 14, dy - 8, dx + 14, dy + 8, WHITE);
    line(cv, dx - 14, dy + 8, dx + 14, dy - 8, WHITE);
    fillCircle(cv, dx - 16, dy - 10, 4, WHITE);
    fillCircle(cv, dx + 16, dy + 10, 4, WHITE);
    fillCircle(cv, dx - 16, dy + 10, 4, WHITE);
    fillCircle(cv, dx + 16, dy - 10, 4, WHITE);
    burst(cv, x + Math.round(w * 0.74), y + Math.round(h * 0.42), Math.round(h * 0.2), YELLOW, VERM);
  },

  // 6. Macy's parade: giant balloon over a street, crowd below.
  balloon(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, SKY, GROUND, 0.72);
    fillCircle(cv, x + Math.round(w * 0.5), y + Math.round(h * 0.3), Math.round(h * 0.26), VERM);
    fillCircle(cv, x + Math.round(w * 0.5), y + Math.round(h * 0.3), Math.round(h * 0.26), VERM);
    fillCircle(cv, x + Math.round(w * 0.42), y + Math.round(h * 0.24), Math.round(h * 0.07), WHITE);
    fillCircle(cv, x + Math.round(w * 0.58), y + Math.round(h * 0.24), Math.round(h * 0.07), WHITE);
    fillRect(cv, x + Math.round(w * 0.46), y + Math.round(h * 0.38), Math.round(w * 0.08), Math.round(h * 0.05), INK);
    line(cv, x + Math.round(w * 0.42), y + Math.round(h * 0.56), x + Math.round(w * 0.38), y + Math.round(h * 0.72), INK);
    line(cv, x + Math.round(w * 0.58), y + Math.round(h * 0.56), x + Math.round(w * 0.62), y + Math.round(h * 0.72), INK);
    for (let i = 0; i < 8; i++) {
      person(cv, x + Math.round(w * (0.08 + i * 0.11)), y + Math.round(h * 0.78), 1.1, INK, i % 2 ? TEAL : VERM);
    }
  },

  // 7. Qatar GP: race car on track, checkered flag.
  f1(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, SKY, [90, 90, 92], 0.55);
    fillRect(cv, x, y + Math.round(h * 0.55), w, Math.round(h * 0.2), [60, 60, 62]);
    line(cv, x, y + Math.round(h * 0.62), x + w, y + Math.round(h * 0.62), WHITE);
    line(cv, x, y + Math.round(h * 0.68), x + w, y + Math.round(h * 0.68), YELLOW);
    // Car body.
    const cy = y + Math.round(h * 0.5);
    fillPoly(cv, [
      [x + Math.round(w * 0.18), cy + 6], [x + Math.round(w * 0.3), cy - 8],
      [x + Math.round(w * 0.55), cy - 10], [x + Math.round(w * 0.78), cy - 2],
      [x + Math.round(w * 0.82), cy + 6],
    ], VERM);
    fillRect(cv, x + Math.round(w * 0.32), cy - 14, Math.round(w * 0.2), 8, INK);
    fillCircle(cv, x + Math.round(w * 0.3), cy + 8, 7, INK);
    fillCircle(cv, x + Math.round(w * 0.68), cy + 8, 7, INK);
    fillCircle(cv, x + Math.round(w * 0.3), cy + 8, 3, [200, 200, 200]);
    fillCircle(cv, x + Math.round(w * 0.68), cy + 8, 3, [200, 200, 200]);
    // Checkered flag.
    line(cv, x + Math.round(w * 0.86), y + Math.round(h * 0.12), x + Math.round(w * 0.86), y + Math.round(h * 0.55), INK);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        if ((r + c) % 2 === 0) fillRect(cv, x + Math.round(w * 0.86) + c * 5, y + Math.round(h * 0.12) + r * 5, 5, 5, INK);
        else fillRect(cv, x + Math.round(w * 0.86) + c * 5, y + Math.round(h * 0.12) + r * 5, 5, 5, WHITE);
      }
    }
  },

  // 8. Davis Cup: tennis court, net, player, ball.
  tennis(cv, x, y, w, h) {
    fillRect(cv, x, y, w, h, [52, 110, 164]);
    fillRect(cv, x + Math.round(w * 0.08), y + Math.round(h * 0.12), Math.round(w * 0.84), Math.round(h * 0.76), [74, 140, 80]);
    fillRect(cv, x + Math.round(w * 0.08), y + Math.round(h * 0.12), Math.round(w * 0.84), Math.round(h * 0.1), [52, 110, 164]);
    line(cv, x + Math.round(w * 0.08), y + Math.round(h * 0.5), x + Math.round(w * 0.92), y + Math.round(h * 0.5), WHITE);
    line(cv, x + Math.round(w * 0.5), y + Math.round(h * 0.12), x + Math.round(w * 0.5), y + Math.round(h * 0.88), WHITE);
    // Net.
    fillRect(cv, x + Math.round(w * 0.08), y + Math.round(h * 0.46), Math.round(w * 0.84), 3, INK);
    person(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.6), 1.6, INK, VERM);
    line(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.66), x + Math.round(w * 0.44), y + Math.round(h * 0.52), INK);
    fillCircle(cv, x + Math.round(w * 0.48), y + Math.round(h * 0.5), 4, YELLOW);
    fillCircle(cv, x + Math.round(w * 0.78), y + Math.round(h * 0.24), 5, YELLOW);
  },

  // 9. Brentford 4-0: football pitch, goal, ball in the net.
  football(cv, x, y, w, h) {
    fillRect(cv, x, y, w, h, [74, 140, 80]);
    for (let i = 0; i < 5; i++) {
      fillRect(cv, x, y + Math.round((h / 5) * i), w, Math.round(h / 10), [84, 150, 90]);
    }
    line(cv, x + Math.round(w * 0.5), y, x + Math.round(w * 0.5), y + h, WHITE);
    circle(cv, x + Math.round(w * 0.5), y + Math.round(h * 0.5), Math.round(h * 0.18), WHITE);
    // Goal + net.
    fillRect(cv, x + Math.round(w * 0.72), y + Math.round(h * 0.2), Math.round(w * 0.2), Math.round(h * 0.34), WHITE);
    fillRect(cv, x + Math.round(w * 0.74), y + Math.round(h * 0.23), Math.round(w * 0.16), Math.round(h * 0.28), [210, 225, 230]);
    for (let i = 0; i < 3; i++) {
      line(cv, x + Math.round(w * 0.74), y + Math.round(h * (0.3 + i * 0.08)), x + Math.round(w * 0.9), y + Math.round(h * (0.3 + i * 0.08)), [160, 180, 185]);
    }
    fillCircle(cv, x + Math.round(w * 0.82), y + Math.round(h * 0.4), 6, INK);
    person(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.62), 1.6, INK, VERM);
  },

  // 10. SpaceX scrub: rocket on the pad, tower, scrub cloud.
  rocket(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, [168, 190, 205], GROUND, 0.78);
    // Launch tower.
    fillRect(cv, x + Math.round(w * 0.62), y + Math.round(h * 0.1), Math.round(w * 0.06), Math.round(h * 0.68), INK);
    for (let i = 0; i < 4; i++) {
      line(cv, x + Math.round(w * 0.62), y + Math.round(h * (0.2 + i * 0.15)), x + Math.round(w * 0.68), y + Math.round(h * (0.28 + i * 0.15)), INK);
    }
    // Rocket.
    const rx = x + Math.round(w * 0.42);
    fillRect(cv, rx, y + Math.round(h * 0.14), Math.round(w * 0.12), Math.round(h * 0.58), WHITE);
    fillPoly(cv, [
      [rx, y + Math.round(h * 0.14)],
      [rx + Math.round(w * 0.06), y + Math.round(h * 0.04)],
      [rx + Math.round(w * 0.12), y + Math.round(h * 0.14)],
    ], VERM);
    fillPoly(cv, [
      [rx, y + Math.round(h * 0.72)],
      [rx - Math.round(w * 0.05), y + Math.round(h * 0.82)],
      [rx, y + Math.round(h * 0.78)],
    ], VERM);
    fillPoly(cv, [
      [rx + Math.round(w * 0.12), y + Math.round(h * 0.72)],
      [rx + Math.round(w * 0.17), y + Math.round(h * 0.82)],
      [rx + Math.round(w * 0.12), y + Math.round(h * 0.78)],
    ], VERM);
    fillRect(cv, rx + Math.round(w * 0.03), y + Math.round(h * 0.34), Math.round(w * 0.06), Math.round(h * 0.12), TEAL);
    // Scrub cloud at the base.
    fillCircle(cv, rx + Math.round(w * 0.06), y + Math.round(h * 0.86), Math.round(h * 0.09), [220, 220, 215]);
    fillCircle(cv, rx - Math.round(w * 0.02), y + Math.round(h * 0.88), Math.round(h * 0.07), [220, 220, 215]);
    fillCircle(cv, rx + Math.round(w * 0.14), y + Math.round(h * 0.88), Math.round(h * 0.07), [220, 220, 215]);
  },

  // 11. Storm Argos: black clouds, rain, lightning over a flooded road.
  storm(cv, x, y, w, h) {
    fillRect(cv, x, y, w, h, [90, 100, 112]);
    fillCircle(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.2), Math.round(h * 0.16), [60, 66, 74]);
    fillCircle(cv, x + Math.round(w * 0.55), y + Math.round(h * 0.16), Math.round(h * 0.19), [60, 66, 74]);
    fillCircle(cv, x + Math.round(w * 0.78), y + Math.round(h * 0.22), Math.round(h * 0.14), [60, 66, 74]);
    fillRect(cv, x, y + Math.round(h * 0.3), w, Math.round(h * 0.08), [60, 66, 74]);
    // Lightning.
    fillPoly(cv, [
      [x + Math.round(w * 0.48), y + Math.round(h * 0.3)],
      [x + Math.round(w * 0.42), y + Math.round(h * 0.52)],
      [x + Math.round(w * 0.5), y + Math.round(h * 0.52)],
      [x + Math.round(w * 0.44), y + Math.round(h * 0.72)],
      [x + Math.round(w * 0.56), y + Math.round(h * 0.42)],
      [x + Math.round(w * 0.48), y + Math.round(h * 0.42)],
    ], YELLOW);
    // Rain streaks.
    for (let i = 0; i < 10; i++) {
      const rx = x + 6 + i * Math.round(w / 10);
      line(cv, rx, y + Math.round(h * 0.45), rx - 4, y + Math.round(h * 0.6), [180, 200, 215]);
    }
    fillRect(cv, x, y + Math.round(h * 0.72), w, h - Math.round(h * 0.72), [52, 110, 164]);
    for (let i = 0; i < 3; i++) {
      const wy = y + Math.round(h * (0.78 + i * 0.07));
      line(cv, x + 4 + i * 8, wy, x + w - 6 - i * 6, wy, [180, 220, 225]);
    }
  },

  // 12. Myanmar strike: damaged building, smoke, rubble.
  strike(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, [190, 180, 165], [120, 110, 100], 0.7);
    // Damaged building, leaning.
    fillPoly(cv, [
      [x + Math.round(w * 0.2), y + Math.round(h * 0.75)],
      [x + Math.round(w * 0.26), y + Math.round(h * 0.25)],
      [x + Math.round(w * 0.58), y + Math.round(h * 0.3)],
      [x + Math.round(w * 0.62), y + Math.round(h * 0.75)],
    ], [150, 140, 125]);
    fillRect(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.38), Math.round(w * 0.08), Math.round(h * 0.1), INK);
    fillRect(cv, x + Math.round(w * 0.44), y + Math.round(h * 0.42), Math.round(w * 0.08), Math.round(h * 0.1), INK);
    line(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.3), x + Math.round(w * 0.45), y + Math.round(h * 0.55), INK);
    // Smoke plume.
    fillCircle(cv, x + Math.round(w * 0.62), y + Math.round(h * 0.22), Math.round(h * 0.1), [120, 120, 118]);
    fillCircle(cv, x + Math.round(w * 0.72), y + Math.round(h * 0.14), Math.round(h * 0.12), [140, 140, 138]);
    fillCircle(cv, x + Math.round(w * 0.82), y + Math.round(h * 0.08), Math.round(h * 0.09), [160, 160, 158]);
    // Rubble.
    fillPoly(cv, [
      [x + Math.round(w * 0.62), y + Math.round(h * 0.75)],
      [x + Math.round(w * 0.75), y + Math.round(h * 0.85)],
      [x + Math.round(w * 0.9), y + Math.round(h * 0.75)],
    ], [90, 84, 76]);
    fillRect(cv, x + Math.round(w * 0.7), y + Math.round(h * 0.82), Math.round(w * 0.08), Math.round(h * 0.05), INK);
  },

  // 13. Tirana protest: crowd with a placard, ministry burning, smoke.
  protest(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, [190, 198, 205], [120, 118, 112], 0.6);
    // Ministry block with columns.
    fillRect(cv, x + Math.round(w * 0.55), y + Math.round(h * 0.22), Math.round(w * 0.36), Math.round(h * 0.42), [232, 220, 200]);
    for (let i = 0; i < 3; i++) {
      fillRect(cv, x + Math.round(w * (0.6 + i * 0.1)), y + Math.round(h * 0.3), Math.round(w * 0.04), Math.round(h * 0.34), INK);
    }
    // Flames on the roof.
    fillPoly(cv, [
      [x + Math.round(w * 0.6), y + Math.round(h * 0.24)],
      [x + Math.round(w * 0.66), y + Math.round(h * 0.06)],
      [x + Math.round(w * 0.72), y + Math.round(h * 0.24)],
    ], VERM);
    fillPoly(cv, [
      [x + Math.round(w * 0.74), y + Math.round(h * 0.24)],
      [x + Math.round(w * 0.8), y + Math.round(h * 0.1)],
      [x + Math.round(w * 0.86), y + Math.round(h * 0.24)],
    ], YELLOW);
    // Smoke.
    fillCircle(cv, x + Math.round(w * 0.68), y + Math.round(h * 0.12), Math.round(h * 0.08), [110, 110, 108]);
    fillCircle(cv, x + Math.round(w * 0.8), y + Math.round(h * 0.06), Math.round(h * 0.07), [130, 130, 128]);
    // Crowd with one placard.
    for (let i = 0; i < 6; i++) {
      person(cv, x + Math.round(w * (0.1 + i * 0.09)), y + Math.round(h * 0.72), 1.2, INK, i % 2 ? TEAL : VERM);
    }
    fillRect(cv, x + Math.round(w * 0.3), y + Math.round(h * 0.42), Math.round(w * 0.16), Math.round(h * 0.12), WHITE);
    line(cv, x + Math.round(w * 0.38), y + Math.round(h * 0.54), x + Math.round(w * 0.38), y + Math.round(h * 0.72), INK);
  },

  // 14. Falklands oil rig: platform at sea, derrick, flare.
  oilrig(cv, x, y, w, h) {
    skyGround(cv, x, y, w, h, SKY, [52, 110, 164], 0.55);
    fillRect(cv, x, y + Math.round(h * 0.55), w, h - Math.round(h * 0.55), [52, 110, 164]);
    for (let i = 0; i < 3; i++) {
      const wy = y + Math.round(h * (0.62 + i * 0.1));
      line(cv, x + 4 + i * 6, wy, x + w - 6 - i * 4, wy, [180, 220, 225]);
    }
    // Legs.
    fillRect(cv, x + Math.round(w * 0.24), y + Math.round(h * 0.42), Math.round(w * 0.05), Math.round(h * 0.4), INK);
    fillRect(cv, x + Math.round(w * 0.66), y + Math.round(h * 0.42), Math.round(w * 0.05), Math.round(h * 0.4), INK);
    // Deck.
    fillRect(cv, x + Math.round(w * 0.16), y + Math.round(h * 0.38), Math.round(w * 0.62), Math.round(h * 0.08), [60, 60, 64]);
    // Derrick.
    fillPoly(cv, [
      [x + Math.round(w * 0.4), y + Math.round(h * 0.38)],
      [x + Math.round(w * 0.5), y + Math.round(h * 0.08)],
      [x + Math.round(w * 0.6), y + Math.round(h * 0.38)],
    ], INK);
    // Flare.
    burst(cv, x + Math.round(w * 0.5), y + Math.round(h * 0.08), Math.round(h * 0.12), YELLOW, VERM);
    // Cabin.
    fillRect(cv, x + Math.round(w * 0.62), y + Math.round(h * 0.26), Math.round(w * 0.12), Math.round(h * 0.12), WHITE);
  },

  // 15. WLFI crash: dark board, plunging chart, falling coin.
  crypto(cv, x, y, w, h) {
    fillRect(cv, x, y, w, h, [30, 38, 54]);
    // Faint grid.
    for (let i = 1; i < 4; i++) {
      line(cv, x, y + Math.round((h / 4) * i), x + w, y + Math.round((h / 4) * i), [52, 62, 84]);
    }
    // Falling coin.
    fillCircle(cv, x + Math.round(w * 0.24), y + Math.round(h * 0.26), Math.round(h * 0.16), YELLOW);
    fillCircle(cv, x + Math.round(w * 0.24), y + Math.round(h * 0.26), Math.round(h * 0.1), [200, 160, 40]);
    line(cv, x + Math.round(w * 0.2), y + Math.round(h * 0.2), x + Math.round(w * 0.28), y + Math.round(h * 0.32), [200, 160, 40]);
    // Plunging chart.
    const pts = [
      [0.08, 0.3], [0.24, 0.34], [0.38, 0.5], [0.52, 0.46], [0.66, 0.66], [0.82, 0.86],
    ];
    for (let i = 0; i + 1 < pts.length; i++) {
      thickLine(cv, x + Math.round(w * pts[i][0]), y + Math.round(h * pts[i][1]),
        x + Math.round(w * pts[i + 1][0]), y + Math.round(h * pts[i + 1][1]), VERM, 3);
    }
    // Down arrow head.
    fillPoly(cv, [
      [x + Math.round(w * 0.82), y + Math.round(h * 0.86)],
      [x + Math.round(w * 0.74), y + Math.round(h * 0.74)],
      [x + Math.round(w * 0.9), y + Math.round(h * 0.74)],
    ], VERM);
  },

  // 16. Malinin on ice: skater mid-jump, rink, speed lines.
  skater(cv, x, y, w, h) {
    fillRect(cv, x, y, w, h, [205, 225, 235]);
    fillRect(cv, x, y + Math.round(h * 0.78), w, h - Math.round(h * 0.78), [170, 200, 215]);
    // Skate marks.
    line(cv, x + Math.round(w * 0.1), y + Math.round(h * 0.82), x + Math.round(w * 0.4), y + Math.round(h * 0.88), WHITE);
    line(cv, x + Math.round(w * 0.55), y + Math.round(h * 0.84), x + Math.round(w * 0.9), y + Math.round(h * 0.8), WHITE);
    // Speed lines.
    line(cv, x + Math.round(w * 0.12), y + Math.round(h * 0.3), x + Math.round(w * 0.26), y + Math.round(h * 0.3), [150, 185, 205]);
    line(cv, x + Math.round(w * 0.08), y + Math.round(h * 0.44), x + Math.round(w * 0.24), y + Math.round(h * 0.44), [150, 185, 205]);
    line(cv, x + Math.round(w * 0.14), y + Math.round(h * 0.58), x + Math.round(w * 0.28), y + Math.round(h * 0.58), [150, 185, 205]);
    // Skater: head, torso leaning, arms up, legs split mid-jump.
    const sx = x + Math.round(w * 0.5), sy = y + Math.round(h * 0.34);
    fillCircle(cv, sx, sy, 6, INK);
    thickLine(cv, sx, sy + 6, sx - 4, sy + 26, VERM, 4);
    thickLine(cv, sx - 2, sy + 10, sx - 18, sy - 4, INK, 3);
    thickLine(cv, sx + 2, sy + 10, sx + 16, sy - 6, INK, 3);
    thickLine(cv, sx - 4, sy + 26, sx - 14, sy + 44, INK, 3);
    thickLine(cv, sx - 4, sy + 26, sx + 16, sy + 40, INK, 3);
  },
};
