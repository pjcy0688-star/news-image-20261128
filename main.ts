// News-image entry (Node 22, standard library only): the front-page image in
// this repository is entry.png, and the program copies it to /output/entry.png.
// Deterministic: the same input bytes give the same output bytes on every run.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);
const dst = join(outDir, "entry.png");

if (!existsSync(src)) throw new Error("entry.png missing beside main.ts");
copyFileSync(src, dst);
const { size } = statSync(dst);
// Name the format from its first bytes (PNG magic, else JPEG SOI) and report
// the pixel size, so a local run shows the gate's picture limits are met.
const head = readFileSync(dst).subarray(0, 32);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const format = isPng ? "PNG" : head[0] === 0xff && head[1] === 0xd8 ? "JPEG" : "unknown";
const dims = isPng ? ` ${head.readUInt32BE(16)}x${head.readUInt32BE(20)}` : "";
console.error(`copied entry.png (${size} bytes, ${format}${dims}) to ${dst}`);
