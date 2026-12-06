// One Egg, One Legendary Breakfast — entrypoint.
// Copies the finished breakfast photograph (entry.png, kept beside this
// file) into the competition output directory as /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), target);

console.log(`one-egg breakfast served: ${target}`);
