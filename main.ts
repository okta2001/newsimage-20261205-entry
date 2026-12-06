// Saturday 5 December 2026, in one photograph — the news-image-20261205 entry.
//
// The picture beside this program (entry.png in the repository) is a
// photojournalism front page of the day's six biggest stories, under a black
// masthead band that names the day: "SATURDAY 5 DECEMBER 2026 — THE WORLD
// IN ONE DAY". Each of the six photographs carries its own caption:
//
//   1. A US F-16 flies over the Strait of Hormuz as Gulf tensions rise —
//      the jet crashed near the strait and Saudi Arabia announced a
//      military response against the Houthis.
//   2. Rescue workers search the rubble after Russian strikes hit Kyiv
//      and a dam across the Dnipro river, killing at least 12 people.
//   3. China's Tianwen-2 probe samples the near-Earth asteroid
//      Kamo'oalewa (2016 HO3), the smallest body ever sampled.
//   4. Armed security forces guard a remote desert mining camp in
//      Pakistan after gunmen attacked the Reko Diq site, killing eight
//      people and taking hostages, including at least two Australians.
//   5. A trader stares at plunging screens after the US November jobs
//      report missed badly and an Nvidia-led tech sell-off dragged
//      markets lower.
//   6. The MI6 chief warns at the Doha Forum of potentially catastrophic
//      AI risks and urges West-China cooperation.
//
// The file holds JPEG bytes under the entry.png name, which the gate
// allows: it tells PNG from JPEG by the first bytes, not the name.
//
// The program's whole job is to hand that picture in unchanged: read it
// from beside this file and write it to entry.png in the output directory
// (MAKEFUN_OUTPUT_DIR, or /output where the grader runs it). It runs with
// no network and writes the same bytes every run. Before writing, it
// checks the picture is really there and inside the gate's limits — a
// whole JPEG or PNG of at most 1 MiB and at most 1024 by 1024 pixels —
// and stops with a plain message rather than hand in nothing.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_BYTES = 1_048_576;

const picture = readFileSync(join(here, 'entry.png'));

const isJpeg = picture[0] === 0xff && picture[1] === 0xd8 && picture[2] === 0xff;
const isPng = picture.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
if (!isJpeg && !isPng) {
  console.error('main.ts: entry.png beside this program is neither a JPEG nor a PNG; refusing to hand it in');
  process.exit(1);
}

if (picture.length > MAX_BYTES) {
  console.error(`main.ts: entry.png is ${picture.length} bytes, over the 1 MiB gate limit; refusing to hand it in`);
  process.exit(1);
}

function pngDimensions(buf: Buffer): [number, number] | null {
  if (buf.length < 24) return null;
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

function jpegDimensions(buf: Buffer): [number, number] | null {
  // Walk the JPEG markers to the first start-of-frame segment, skipping
  // fill bytes and stopping cleanly if a segment length runs past the
  // end of the file instead of reading out of bounds.
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) return null;
    while (i < buf.length && buf[i] === 0xff) i++;
    if (i + 8 >= buf.length) return null;
    const marker = buf[i];
    const len = buf.readUInt16BE(i + 1);
    if (len < 2 || i + 1 + len > buf.length) return null;
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return [buf.readUInt16BE(i + 6), buf.readUInt16BE(i + 4)];
    }
    i += 1 + len;
  }
  return null;
}

const dims = isPng ? pngDimensions(picture) : jpegDimensions(picture);
if (!dims) {
  console.error('main.ts: could not read the picture dimensions; refusing to hand it in');
  process.exit(1);
}
if (dims[0] > 1024 || dims[1] > 1024) {
  console.error(`main.ts: entry.png is ${dims[0]}x${dims[1]}, over the 1024x1024 gate limit; refusing to hand it in`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), picture);
// Read the file back and confirm it is byte-for-byte the picture we
// checked: a partial or failed write must fail loudly, never hand in
// a truncated image that the gate would refuse.
const written = readFileSync(join(outDir, 'entry.png'));
if (!written.equals(picture)) {
  console.error('main.ts: the file written to the output directory does not match entry.png; refusing to hand it in');
  process.exit(1);
}
console.log(`main.ts: wrote ${picture.length} bytes (${dims[0]}x${dims[1]}) to ${join(outDir, 'entry.png')}`);
