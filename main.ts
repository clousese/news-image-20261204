// News image entry for make.fun news-image-20261204 (Node 22, stdlib only).
// v2 (2026-12-04 evening): front page rebuilt from the full day's news —
// Papua riots, González returns to Venezuela, Kyiv Day of Mourning,
// Huang on smuggled Nvidia chips — replacing the v1 overnight set.
// The program writes the newspaper front page beside it to /output/entry.png,
// copying the file byte for byte, so repeated runs produce identical output.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const entry = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');
copyFileSync(entry, outPath);

// Confirm the copy is exact: the run must reproduce entry.png byte for byte.
const written = readFileSync(outPath);
const source = readFileSync(entry);
if (!written.equals(source)) {
  console.error('output entry.png differs from entry.png');
  process.exit(1);
}

// Local guardrails (the server gate decides): PNG or JPEG, at most 1 MiB,
// at most 1024 by 1024 pixels. Warn on stderr when a limit is exceeded.
const bytes = readFileSync(entry);
const pngMagic = bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50
  && bytes[2] === 0x4e && bytes[3] === 0x47;
const width = pngMagic ? bytes.readUInt32BE(16) : 0;
const height = pngMagic ? bytes.readUInt32BE(20) : 0;
if (!pngMagic) console.error('entry.png is not a PNG');
if (bytes.length > 1048576) console.error(`entry.png is ${bytes.length} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
