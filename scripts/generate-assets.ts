import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// Pure-Node PNG & ICO encoder to generate genuine crisp raster brand favicons & OG image
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const crc = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crc, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width: number, height: number, rgba: Uint8Array): Buffer {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter none
    const srcOffset = y * stride;
    raw.set(rgba.subarray(srcOffset, srcOffset + stride), y * (stride + 1) + 1);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function distToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function inRoundedRect(x: number, y: number, w: number, h: number, r: number): boolean {
  const rx = Math.max(r - x, 0, x - (w - r));
  const ry = Math.max(r - y, 0, y - (h - r));
  return rx * rx + ry * ry <= r * r;
}

function renderIconRgba(size: number): Uint8Array {
  const rgba = new Uint8Array(size * size * 4);
  const scale = size / 64;

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = (px + 0.5) / scale;
      const y = (py + 0.5) / scale;
      const idx = (py * size + px) * 4;

      if (!inRoundedRect(x, y, 64, 64, 14)) {
        rgba[idx + 3] = 0;
        continue;
      }

      // Base royal cobalt #1D4ED8
      let r = 29;
      let g = 78;
      let b = 216;
      const a = 255;

      // Subtle inner frame
      const inOuter = inRoundedRect(x - 6, y - 6, 52, 52, 10);
      const inInner = inRoundedRect(x - 7.5, y - 7.5, 49, 49, 8.5);
      if (inOuter && !inInner) {
        r = Math.round(r * 0.72 + 147 * 0.28);
        g = Math.round(g * 0.72 + 197 * 0.28);
        b = Math.round(b * 0.72 + 253 * 0.28);
      }

      // Geometric accent squares
      const inAccent1 = x >= 17 && x <= 23 && y >= 42 && y <= 48;
      const inAccent2 = x >= 41 && x <= 47 && y >= 16 && y <= 22;
      if (inAccent1 || inAccent2) {
        r = 147;
        g = 197;
        b = 253;
      }

      // Crisp geometric Z path: (18,19)->(46,19)->(24,45)->(46,45)
      const d1 = distToSegment(x, y, 18, 19, 46, 19);
      const d2 = distToSegment(x, y, 46, 19, 24, 45);
      const d3 = distToSegment(x, y, 24, 45, 46, 45);
      const d = Math.min(d1, d2, d3);
      if (d <= 2.95) {
        r = 255;
        g = 255;
        b = 255;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return rgba;
}

function renderOgImageRgba(width: number, height: number): Uint8Array {
  const rgba = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      // Clean neutral #F8FAFC canvas with subtle architectural grid
      let r = 248;
      let g = 250;
      let b = 252;

      if (x % 48 === 0 || y % 48 === 0) {
        r = 235;
        g = 240;
        b = 246;
      }

      // Left cobalt structural bar
      if (x < 24) {
        r = 29;
        g = 78;
        b = 216;
      }

      // Subtle card surface
      if (x >= 96 && x <= width - 96 && y >= 96 && y <= height - 96) {
        r = 255;
        g = 255;
        b = 255;
        if (x === 96 || x === width - 96 || y === 96 || y === height - 96) {
          r = 226;
          g = 232;
          b = 240;
        }
      }

      // Embedded centered-left brand emblem (220x220 at x=160, y=205)
      const ex = x - 160;
      const ey = y - 205;
      if (ex >= 0 && ex < 220 && ey >= 0 && ey < 220) {
        const sx = (ex + 0.5) / (220 / 64);
        const sy = (ey + 0.5) / (220 / 64);
        if (inRoundedRect(sx, sy, 64, 64, 14)) {
          r = 29;
          g = 78;
          b = 216;
          const d = Math.min(
            distToSegment(sx, sy, 18, 19, 46, 19),
            distToSegment(sx, sy, 46, 19, 24, 45),
            distToSegment(sx, sy, 24, 45, 46, 45)
          );
          if (d <= 2.95) {
            r = 255;
            g = 255;
            b = 255;
          }
        }
      }

      // Geometric accent bars on right representing precision calculation tables
      if (x >= 450 && x <= 1020) {
        if (y >= 225 && y <= 253) {
          r = 15; g = 23; b = 42;
        } else if (y >= 280 && y <= 298 && x <= 900) {
          r = 100; g = 116; b = 139;
        } else if (y >= 332 && y <= 398) {
          if ((x >= 450 && x <= 620) || (x >= 645 && x <= 815) || (x >= 840 && x <= 1020)) {
            r = 241; g = 245; b = 249;
            if (y <= 340) {
              r = 29; g = 78; b = 216;
            }
          }
        }
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = 255;
    }
  }
  return rgba;
}

function encodeIco(pngBuffers: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = ICO
  header.writeUInt16LE(pngBuffers.length, 4);

  const entries: Buffer[] = [];
  let offset = 6 + pngBuffers.length * 16;

  for (const item of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry[0] = item.size >= 256 ? 0 : item.size;
    entry[1] = item.size >= 256 ? 0 : item.size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(item.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += item.data.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers.map((p) => p.data)]);
}

const outDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(outDir, { recursive: true });

const sizes = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
];

const generatedPngs: Record<number, Buffer> = {};
for (const s of sizes) {
  const rgba = renderIconRgba(s.size);
  const png = encodePng(s.size, s.size, rgba);
  generatedPngs[s.size] = png;
  fs.writeFileSync(path.join(outDir, s.name), png);
}

const ico48 = encodePng(48, 48, renderIconRgba(48));
const icoBuffer = encodeIco([
  { size: 16, data: generatedPngs[16] },
  { size: 32, data: generatedPngs[32] },
  { size: 48, data: ico48 },
]);
fs.writeFileSync(path.join(outDir, 'favicon.ico'), icoBuffer);

const ogPng = encodePng(1200, 630, renderOgImageRgba(1200, 630));
fs.writeFileSync(path.join(outDir, 'og-image.png'), ogPng);

console.log('Generated brand favicons (ICO, PNG 16/32/180/192/512) and og-image.png in /public');
