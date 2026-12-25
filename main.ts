// SPDX-License-Identifier: MIT
// Santa Paws Pleads Innocent
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const bytes = readFileSync(source);

// Validate the PNG signature and the IHDR dimensions before copying.
const signature = [137, 80, 78, 71, 13, 10, 26, 10];
if (bytes.length < 24 || signature.some((b, i) => bytes[i] !== b)) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const size = statSync(source).size;
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}
if (size > 1024 * 1024) {
  throw new Error(`entry.png must be at most 1 MiB, got ${size} bytes`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
