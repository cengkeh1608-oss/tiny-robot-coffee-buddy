import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const bytes = readFileSync(src);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const jpegMagic = Buffer.from([0xff, 0xd8, 0xff]);
if (!bytes.subarray(0, 8).equals(pngMagic) && !bytes.subarray(0, 3).equals(jpegMagic)) {
  throw new Error("entry.png is neither a whole PNG nor a whole JPEG");
}
if (statSync(src).size > 1048576) {
  throw new Error("entry.png is over the 1 MiB gate");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
