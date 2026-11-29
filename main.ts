// Entry point: draws the Saturday 28 November 2026 front page and writes
// it to /output/entry.png (or $MAKEFUN_OUTPUT_DIR outside the grader).
// Standard library only, no network, fully deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { renderPage } from "./src/page.mjs";
import { encodePNG } from "./src/png.mjs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const png = encodePNG(renderPage());
// The gate caps the file at 1 MiB; fail loudly here rather than shipping
// an oversized entry.
if (png.length > 1048576) {
  throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB cap`);
}
writeFileSync(`${outDir}/entry.png`, png);
console.log(`wrote ${outDir}/entry.png (${png.length} bytes)`);
