/**
 * Generates a premium 1200x630 Open Graph image (public/og-image.png) —
 * pure black + orange abstract artwork, no text (og:title carries text).
 * Uses only Node's built-in zlib. Run: `node scripts/generate-og-image.mjs`.
 */
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const W = 1200;
const H = 630;

const BG = [8, 8, 8];
const ORANGE = [255, 106, 36];
const ORANGE2 = [240, 74, 22];

// RGBA buffer
const px = new Uint8Array(W * H * 4);

function idx(x, y) {
  return (y * W + x) * 4;
}
function setPx(x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = idx(Math.round(x), Math.round(y));
  const aa = a / 255;
  px[i] = Math.round(px[i] * (1 - aa) + r * aa);
  px[i + 1] = Math.round(px[i + 1] * (1 - aa) + g * aa);
  px[i + 2] = Math.round(px[i + 2] * (1 - aa) + b * aa);
  px[i + 3] = 255;
}

// fill background
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = idx(x, y);
    px[i] = BG[0];
    px[i + 1] = BG[1];
    px[i + 2] = BG[2];
    px[i + 3] = 255;
  }
}

// radial glow helper
function glow(cx, cy, radius, color, strength) {
  const r2 = radius * radius;
  const x0 = Math.max(0, Math.floor(cx - radius));
  const x1 = Math.min(W - 1, Math.ceil(cx + radius));
  const y0 = Math.max(0, Math.floor(cy - radius));
  const y1 = Math.min(H - 1, Math.ceil(cy + radius));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const d2 = dx * dx + dy * dy;
      if (d2 > r2) continue;
      const t = 1 - Math.sqrt(d2) / radius;
      const a = Math.round(255 * strength * t * t);
      setPx(x, y, color[0], color[1], color[2], a);
    }
  }
}

// ambient glows
glow(W * 0.82, H * 0.18, 460, ORANGE, 0.5);
glow(W * 0.1, H * 0.95, 420, ORANGE2, 0.32);

// subtle diagonal texture lines
for (let k = -H; k < W + H; k += 26) {
  for (let t = 0; t < 1400; t++) {
    const x = k + t;
    const y = t;
    setPx(x, y, 255, 255, 255, 8);
  }
}

// orange ring (abstract orbit), centered right-of-center
const ringCx = W * 0.74;
const ringCy = H * 0.5;
const ringR = 150;
const ringW = 1.6;
for (let a = 0; a < Math.PI * 2; a += 0.002) {
  for (let r = ringR - ringW; r <= ringR + ringW; r += 0.7) {
    setPx(ringCx + Math.cos(a) * r, ringCy + Math.sin(a) * r, ORANGE[0], ORANGE[1], ORANGE[2], 120);
  }
}

// inner glowing orb
glow(ringCx, ringCy, 92, ORANGE, 0.55);
glow(ringCx - 14, ringCy - 16, 46, [255, 224, 196], 0.5);

// orange accent bar bottom-left
for (let y = H - 64; y < H - 56; y++) {
  for (let x = 80; x < 80 + 120; x++) {
    setPx(x, y, ORANGE[0], ORANGE[1], ORANGE[2], 255);
  }
}

// thin border frame
for (let x = 0; x < W; x++) {
  for (let t = 0; t < 1; t++) {
    setPx(x, t, 255, 255, 255, 22);
    setPx(x, H - 1 - t, 255, 255, 255, 22);
  }
}
for (let y = 0; y < H; y++) {
  setPx(0, y, 255, 255, 255, 22);
  setPx(W - 1, y, 255, 255, 255, 22);
}

// ---- PNG encoding ----
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([typeBuf, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

const raw = Buffer.alloc(H * (W * 4 + 1));
for (let y = 0; y < H; y++) {
  const rowStart = y * (W * 4 + 1);
  raw[rowStart] = 0; // filter: none
  for (let x = 0; x < W * 4; x++) raw[rowStart + 1 + x] = px[y * W * 4 + x];
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // color type RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public');
mkdirSync(outDir, { recursive: true });
const out = join(outDir, 'og-image.png');
writeFileSync(out, png);
console.log(`Wrote ${out} (${png.length} bytes, ${W}x${H})`);
