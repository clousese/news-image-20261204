// make.fun news-image-20261204 entry program, v2 (Node 22, stdlib only).
//
// The entry is a one-page newspaper front page for Friday 4 December 2026,
// drawn from the full day's news: the Papua riots, González coming home to
// Venezuela, Kyiv's Day of Mourning, and Huang telling the Senate that
// Nvidia chips are being smuggled into China. This program copies the
// finished front page (entry.png) into the output directory byte for byte,
// so the file it writes is always identical.
//
// Usage:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   -> writes out/entry.png, identical to entry.png beside it

import * as fs from 'node:fs';
import * as path from 'node:path';

function main(): void {
  const sourcePath = new URL('entry.png', import.meta.url);
  const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  fs.mkdirSync(destDir, { recursive: true });
  const destPath = path.join(destDir, 'entry.png');
  fs.copyFileSync(sourcePath, destPath);

  const copied = fs.readFileSync(destPath);
  const original = fs.readFileSync(sourcePath);
  if (!copied.equals(original)) {
    console.error('copied entry.png does not match the source file');
    process.exit(1);
  }

  const size = original.length;
  const isPng = size >= 24
    && original[0] === 0x89 && original[1] === 0x50
    && original[2] === 0x4e && original[3] === 0x47;
  const wide = isPng ? original.readUInt32BE(16) : 0;
  const tall = isPng ? original.readUInt32BE(20) : 0;
  if (!isPng) console.error('entry.png is not a PNG file');
  if (size > 1048576) console.error(`entry.png is ${size} bytes, over the 1048576 limit`);
  if (wide > 1024 || tall > 1024) console.error(`entry.png is ${wide}x${tall}, over the 1024x1024 limit`);
}

main();
