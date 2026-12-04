// Renders public/favicon.svg into the PNG icons used by the web manifest and iOS.
// Run: node scripts/generate-icons.mjs
import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";

const svg = await readFile(new URL("../public/favicon.svg", import.meta.url));
const outDir = new URL("../public/icons/", import.meta.url);
await mkdir(outDir, { recursive: true });

const BG = "#0b1220";

// Standard icons keep the rounded corners from the SVG.
for (const size of [192, 512]) {
  await sharp(svg, { density: 300 })
    .resize(size, size)
    .png()
    .toFile(new URL(`icon-${size}.png`, outDir).pathname);
}

// iOS and maskable icons must be full-bleed (no transparency); the OS applies its own mask.
// Shrink the artwork into the safe zone and fill the rest with the background color.
async function fullBleed(size, scale, name) {
  const inner = Math.round(size * scale);
  const art = await sharp(svg, { density: 300 }).resize(inner, inner).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: BG } })
    .composite([{ input: art, gravity: "center" }])
    .flatten({ background: BG })
    .png()
    .toFile(new URL(name, outDir).pathname);
}

await fullBleed(180, 1.0, "apple-touch-icon.png");
await fullBleed(512, 0.8, "maskable-512.png");

console.log("Icons written to public/icons/");
