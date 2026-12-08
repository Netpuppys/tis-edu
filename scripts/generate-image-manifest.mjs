// Writes src/lib/generated/image-sizes.json: { "/pages/.../file.png": [width, height] }
// for every image under public/pages and public/common.
//
// The shared <Image> component (src/components/common/Image.jsx) reads it so
// public-path images get their real width/height without static imports.
// Runs automatically before `npm run dev` and `npm run build`.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const SCAN = ["pages", "common"];
const OUT = path.join(ROOT, "src/lib/generated/image-sizes.json");
const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg|avif)$/i;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (IMAGE_EXT.test(entry.name)) out.push(full);
  }
  return out;
}

const files = SCAN.flatMap((d) => walk(path.join(PUBLIC_DIR, d))).sort();
const sizes = {};
for (const file of files) {
  const url = "/" + path.relative(PUBLIC_DIR, file).split(path.sep).join("/");
  try {
    const { width, height } = await sharp(file).metadata();
    if (width && height) sizes[url] = [width, height];
  } catch (err) {
    console.warn(`[image-manifest] skipped ${url}: ${err.message}`);
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const json = JSON.stringify(sizes, null, 0).replace(/\],"/g, '],\n"');
const prev = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
if (prev !== json + "\n") fs.writeFileSync(OUT, json + "\n");
console.log(`[image-manifest] ${Object.keys(sizes).length} images`);
