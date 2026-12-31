import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function renderIconPNG(size, maskable = false) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  const bg = [27, 67, 50, 255]; // #1B4332 Forest Ink
  const fg = [250, 248, 244, 255]; // #FAF8F4 Alabaster
  const gold = [200, 169, 106, 255]; // #C8A96A Burnished Gold
  const ring = [229, 223, 210, 90];

  const cx = size / 2;
  const cy = size / 2;
  const scale = maskable ? 0.62 : 0.78;
  const rInner = size * 0.42;
  const borderW = Math.max(2, size * 0.015);
  const strokeW = Math.max(2.5, size * 0.036);

  const blend = (dst, src) => {
    const a = src[3] / 255;
    dst[0] = Math.round(dst[0] * (1 - a) + src[0] * a);
    dst[1] = Math.round(dst[1] * (1 - a) + src[1] * a);
    dst[2] = Math.round(dst[2] * (1 - a) + src[2] * a);
    dst[3] = 255;
  };

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      const px = [bg[0], bg[1], bg[2], bg[3]];
      const dx = x - cx;
      const dy = y - cy;

      // Subtle framed ring for non-maskable icons
      if (!maskable) {
        const dist = Math.hypot(dx, dy);
        if (Math.abs(dist - rInner) < borderW) {
          blend(px, ring);
        }
      }

      // Normalized coords inside motif safe zone
      const nx = (x - cx) / (size * scale * 0.5);
      const ny = (y - cy) / (size * scale * 0.5);

      // Central botanical leaf outline using symmetric curve width(t)
      const t = (ny + 0.78) / 1.38; // 0 (top tip) to 1 (base)
      if (t >= -0.04 && t <= 1.04) {
        const tc = Math.max(0, Math.min(1, t));
        const halfW = 0.56 * Math.sin(Math.pow(tc, 0.85) * Math.PI);
        const edgeDist = Math.abs(Math.abs(nx) - halfW) * (size * scale * 0.5);
        if (edgeDist < strokeW * 0.68 && t >= 0 && t <= 1) {
          blend(px, fg);
        }
      }

      // Central stem line
      if (ny >= -0.58 && ny <= 0.62 && Math.abs(nx) * (size * scale * 0.5) < strokeW * 0.45) {
        blend(px, fg);
      }

      // Delicate leaf veins
      const veins = [
        { y0: -0.1, dir: 1, len: 0.28 },
        { y0: 0.14, dir: -1, len: 0.29 },
        { y0: 0.36, dir: 1, len: 0.24 },
      ];
      for (const v of veins) {
        const proj = nx * v.dir;
        if (proj >= 0 && proj <= v.len) {
          const vy = v.y0 - proj * 0.72;
          if (Math.abs(ny - vy) * (size * scale * 0.5) < strokeW * 0.36) {
            blend(px, fg);
          }
        }
      }

      // Horizontal gold bar beneath leaf
      if (Math.abs(nx) <= 0.52 && Math.abs(ny - 0.78) * (size * scale * 0.5) < strokeW * 0.46) {
        blend(px, gold);
      }

      const off = rowStart + 1 + x * 4;
      raw[off] = px[0];
      raw[off + 1] = px[1];
      raw[off + 2] = px[2];
      raw[off + 3] = px[3];
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), renderIconPNG(192, false));
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), renderIconPNG(512, false));
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), renderIconPNG(512, true));
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), renderIconPNG(180, false));
console.log('Generated PWA PNG icons in public/.');
